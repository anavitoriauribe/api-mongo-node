// importando as bibliotecas
const express = require ('express');
const {MongoClient,ObjectId} = require ('mongodb');
const cors = require ('cors');

// utilizando as bibliotecas
const app = express();
app.use(cors());
app.use(express.json());

// conexão com o banco de dados
const client = new MongoClient(process.env.MONGO_URI);

// categorias permitidas
const categoriasPermitidas = ['Salgados', 'Doces', 'Bebidas'];
// conexão com a coleção
const receitas = client.db('amma').collection('receitas');

// criar os metodos HTTP
app.post('/receitas',async(req,res)=>{
    // pega no body só os campos que eu quero
    const { titulo, categoria, ingredientes, modoPreparo } = req.body;

    // confere se os obrigatórios vieram
    if (!titulo || !categoria || !ingredientes || !modoPreparo ){
        return res.status(400).json({erro: 'todos os campos são obrigatórios'});
    }
    
    if ( !categoriasPermitidas.includes (categoria)){
        return res.status (400).json ({erro: 'Insira uma categoria válida. Tente Salgados, Doces ou Bebidas.'})
    }
    // monta o objeto só com o que interessa
    const nova = { titulo, categoria, ingredientes, modoPreparo, favorita: false};

    // guarda esse objeto, não o body
    const resultado = await receitas.insertOne(nova)
    res.status(201).json(resultado);
});

app.get('/receitas',async(req,res)=>{
    const lista = await receitas.find().toArray();
    res.json(lista);
});

app.get('/receitas/:id',async(req,res)=>{
    
    // se for inserido um ID inválido ele retorna o erro 400 e mensagem
    if (! ObjectId.isValid(req.params.id)){
        return res.status (400).json({erro: 'Insira um ID válido'})
    }
   
    // se for inserido um ID válido, porem nao existe, ele retorna o erro 404 e mensagem 
    const receita_especifica = await receitas.findOne({_id:new ObjectId(req.params.id)});

    if (!receita_especifica){
        return res.status(404).json({erro: 'Esse ID não foi encontrado'})
    }

    res.json(receita_especifica);

});

app.put('/receitas/:id',async(req,res)=>{
   const { titulo, categoria, ingredientes, modoPreparo, favorita } = req.body;

    const campos = {};
    if (titulo !== undefined) campos.titulo = titulo;
    if (categoria !== undefined) campos.categoria = categoria;
    if (ingredientes !== undefined) campos.ingredientes = ingredientes;
    if (modoPreparo !== undefined) campos.modoPreparo = modoPreparo;
    if (favorita !== undefined) campos.favorita = favorita;

    if (! ObjectId.isValid(req.params.id)){
        return res.status (400).json({erro: 'Insira um ID válido'})
    }

    if (categoria !== undefined && !categoriasPermitidas.includes(categoria)) {
    return res.status(400).json({ erro: 'Insira uma categoria válida. Tente Salgados, Doces ou Bebidas.' });
}
    const receita_atualizada = await receitas.updateOne({_id:new ObjectId(req.params.id)}, {$set:campos});
    
    
    if (receita_atualizada.matchedCount === 0){
        return res.status(404).json({erro: 'Esse ID não foi encontrado'})
    }
    res.json(receita_atualizada);
});

app.delete('/receitas/:id',async(req,res)=>{
     if (! ObjectId.isValid(req.params.id)){
        return res.status (400).json({erro: 'Insira um ID válido'})
    }
    const receita_deletada = await receitas.deleteOne({_id:new ObjectId(req.params.id)});
    
     if (receita_deletada.deletedCount === 0){
        return res.status(404).json({erro: 'Esse ID não foi encontrado'})
    }
    res.json(receita_deletada);
});

// Inicializando o servidor 
client.connect()
    .then(()=>{
        console.log('Conexão realizada com sucesso');
        app.listen(3000,()=>console.log('API RODANDO NA PORTA 3000'));
    })
    .catch((erro)=>console.log('Erro ao conectar',erro));
    