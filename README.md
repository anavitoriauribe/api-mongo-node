# 🛒 API de Cadastro de Produtos

Este projeto consiste em uma API REST desenvolvida com Node.js, Express e MongoDB, com o objetivo de realizar operações CRUD (Create, Read, Update e Delete) em uma coleção de produtos.

A API permite cadastrar, listar, consultar, atualizar e excluir produtos armazenados em um banco de dados MongoDB.

## 🚀 Tecnologias utilizadas
Node.js: ambiente de execução JavaScript.
Express: framework utilizado para criar o servidor e as rotas HTTP.
MongoDB: banco de dados NoSQL utilizado para armazenar os produtos.
MongoDB Driver: biblioteca responsável pela comunicação entre a aplicação e o banco de dados.

### 📁 Estrutura do projeto

```text
projeto/
│
├── index.js             # Código principal da API
├── anotacoes.md         # Anotações de desenvolvimento
├── README.md            # Documentação do projeto
├── .env                 # Variáveis de ambiente
├── .gitignore           # Arquivos ignorados pelo Git
├── package.json         # Configurações e dependências
├── package-lock.json    # Registro das dependências
│
├── node_modules/        # Bibliotecas instaladas
│
├── image.png            # Imagem do teste POST
├── image-1.png          # Imagem do teste PUT
├── image-2.png          # Imagem do teste DELETE
└── image-3.png          # Imagem do teste GET
```

## ⚙️ Instalação e configuração

### 1. Inicializar o projeto

No terminal, execute:

```bash
npm init -y
```

Esse comando cria o arquivo package.json, responsável por armazenar as configurações do projeto.

### 2. Instalar as dependências
```bash
npm install express mongodb
```

Esse comando instala as bibliotecas necessárias para o funcionamento da API.

### 3. Configurar a conexão com o MongoDB

O projeto utiliza uma variável de ambiente chamada MONGO_URI para armazenar a string de conexão com o banco de dados.

Configure essa variável antes de iniciar a aplicação:

```bash
MONGO_URI="sua_string_de_conexao"
```

No código, a conexão é realizada por meio de:

```javascript
const client = new MongoClient(process.env.MONGO_URI);
```

O banco de dados utilizado é loja e a coleção é produtos.

### 4. Executar o projeto
```bash
node index.js
```

Após a conexão bem-sucedida com o MongoDB, o servidor será iniciado na porta 3000.

Mensagem esperada no terminal:

```text
Conexão realizada com sucesso
API RODANDO NA PORTA 3000
```
## 📌 Endpoints da API

A API disponibiliza cinco rotas para manipulação dos produtos.

Método HTTP	Rota	Funcionalidade
POST	/produtos	Cadastrar um produto
GET	/produtos	Listar todos os produtos
GET	/produtos/:id	Buscar um produto específico
PUT	/produtos/:id	Atualizar um produto
DELETE	/produtos/:id	Excluir um produto

### 1. POST – Cadastrar produto

Rota: POST /produtos

Responsável por cadastrar um novo produto no banco de dados.

O corpo da requisição deve conter os dados do produto em formato JSON.

Exemplo:

```json
{
  "nome": "Celular",
  "preço": 4000,
  "categoria":"eletrônicos"
}
```

O método insertOne() é utilizado para inserir o novo documento na coleção.

Resposta: código HTTP 201 (Created).

### 2. GET – Listar produtos

Rota: GET /produtos

Retorna todos os produtos cadastrados na coleção.

O método find() busca os documentos e toArray() transforma os resultados em um array.

Resposta: lista de produtos em formato JSON.

### 3. GET – Buscar produto por ID

Rota: GET /produtos/:id

Permite consultar um produto específico utilizando seu identificador (_id) do MongoDB.

Exemplo:

```text
GET http://localhost:3000/produtos/ID_DO_PRODUTO
```

O método findOne() realiza a busca pelo identificador, utilizando ObjectId para converter o ID recebido pela URL.

### 4. PUT – Atualizar produto

Rota: PUT /produtos/:id

Responsável por atualizar as informações de um produto já cadastrado.

Exemplo de corpo da requisição:

```json
{
  "preco": 3500,
  "categoria":"eletrônicos"
}
```

O método updateOne() localiza o produto pelo ID e utiliza $set para atualizar os campos enviados.

### 5. DELETE – Excluir produto

Rota: DELETE /produtos/:id

Responsável por excluir um produto da coleção utilizando seu identificador.

O método deleteOne() realiza a exclusão do documento correspondente ao ID informado.

## 🧪 Testando a API

Os métodos HTTP podem ser testados utilizando ferramentas como Postman ou Insomnia.

Utilize o endereço base:

```text
http://localhost:3000
```

Exemplos de requisições:

GET http://localhost:3000/produtos

POST http://localhost:3000/produtos

PUT http://localhost:3000/produtos/ID_DO_PRODUTO

DELETE http://localhost:3000/produtos/ID_DO_PRODUTO

### Exemplos visuais dos testes

GET – Listagem de produtos

![alt text](image-3.png)

POST – Cadastro de produto

![alt text](image.png)

PUT – Atualização de produto

![alt text](image-1.png)

DELETE – Exclusão de produto

![alt text](image-2.png)

## 📚 Conceitos aplicados

Durante o desenvolvimento deste projeto, foram praticados os seguintes conceitos:

Criação de servidores utilizando Express.
Criação de rotas e métodos HTTP.
Manipulação de requisições e respostas com req e res.
Utilização de funções assíncronas com async/await.
Conexão de uma aplicação Node.js com MongoDB.
Operações CRUD em banco de dados.
Utilização de identificadores ObjectId.
Recebimento e envio de dados no formato JSON.

## 🎯 Objetivo do projeto

O projeto foi desenvolvido com o objetivo de praticar a criação de uma API REST utilizando Node.js, Express e MongoDB, compreendendo na prática como funciona a comunicação entre uma aplicação backend e um banco de dados.

Desenvolvido para fins de estudo e aprendizado.
