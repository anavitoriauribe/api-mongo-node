# AMMA — Livro de Receitas
## Mais que receitas, memórias em cada página.

## Sobre o Projeto
O AMMA é uma plataforma digital de receitas culinárias inspirada nos antigos livros de receitas das nossas avós.
O nome AMMA significa "avó" em islandês e representa o carinho, as lembranças e as tradições que muitas vezes estão presentes nas receitas de família.
A proposta é transformar a experiência de acessar receitas em algo diferente dos sites convencionais de culinária. Para isso, desenvolvemos uma identidade visual inspirada em livros antigos, com elementos vintage, cores aconchegantes e uma navegação que remete à experiência de folhear um livro físico.
A plataforma foi pensada para permitir que os usuários descubram receitas, cadastrem suas próprias criações, adicionem fotografias dos pratos preparados e organizem suas receitas favoritas.
O AMMA busca unir tecnologia e tradição, criando um espaço digital onde cada receita possa carregar uma história.

## 2. Objetivo do Projeto
Desenvolver um sistema web completo, utilizando front-end, API REST e banco de dados MongoDB, que permita o gerenciamento de receitas culinárias.
O sistema tem como objetivos:
Disponibilizar receitas organizadas por categorias.
Permitir o cadastro de novas receitas.
Possibilitar a edição e exclusão de receitas.
Permitir a organização de receitas favoritas.
Disponibilizar um perfil para o usuário.
Possibilitar a inclusão de fotografias das preparações.
Criar uma interface interativa inspirada em um livro de receitas antigo.

## 3. Problema e Solução
Muitas receitas ficam guardadas em cadernos, folhas soltas ou na memória das pessoas, dificultando sua organização e compartilhamento.
O AMMA surge como uma alternativa digital para reunir essas receitas em um único lugar, permitindo que os usuários tenham seu próprio espaço para cadastrar, organizar e consultar suas criações culinárias.
Além disso, sua proposta visual busca resgatar a sensação nostálgica dos antigos livros de receitas de família.

## 4. Funcionalidades do Sistema

### 4.1. Página Inicial
A página inicial apresenta a identidade do AMMA e funciona como ponto de acesso às principais áreas da plataforma.
Entre os elementos previstos estão:
Apresentação do projeto.
Receitas recomendadas.
Vitrine de receitas.
Acesso ao perfil do usuário.
Acesso à área de receitas pessoais.
Navegação entre as páginas.

### 4.2. Recomendações de Receitas
Área destinada à apresentação de receitas disponíveis na plataforma.
As receitas serão organizadas visualmente para facilitar a navegação e permitir que o usuário encontre diferentes opções culinárias.
Categorias iniciais:
Doces: bolos, tortas, pudins e sobremesas.
Salgados: massas, lanches, tortas e pratos principais.
Bebidas: sucos, vitaminas e outras bebidas.

### 4.3. Suas Receitas
Essa área funciona como o caderno pessoal de receitas do usuário.
Nela, será possível:
Cadastrar novas receitas.
Informar título, ingredientes e modo de preparo.
Selecionar uma categoria.
Adicionar fotografias das preparações.
Consultar receitas cadastradas.
Atualizar informações.
Excluir receitas.
Marcar receitas como favoritas.
Filtrar receitas entre todas e favoritas.

### 4.4. Perfil do Usuário
Área destinada às informações pessoais e aos conteúdos relacionados à conta.
A proposta é disponibilizar:
Informações da conta, como nome e e-mail.
Acesso às receitas pessoais.
Visualização das receitas favoritas.
Organização das preferências do usuário.

### 4.5. Favoritos
O sistema contará com uma área para reunir as receitas que o usuário deseja guardar.
Será possível adicionar e remover receitas dos favoritos e consultar posteriormente as receitas selecionadas.

### 4.6. Fotografias das Receitas
Uma das funcionalidades planejadas é permitir que os usuários adicionem fotografias dos pratos preparados.
A ideia é que cada receita possa ter um registro visual de como ficou após o preparo, tornando o livro mais pessoal e interativo.

## 5. Identidade Visual
A identidade visual do AMMA foi desenvolvida com inspiração nos antigos livros de receitas de família.
O objetivo é transmitir nostalgia, aconchego e familiaridade por meio de uma interface que remete aos cadernos antigos de culinária.
Paleta de Cores
Cor 
Código HEX 
Aplicação
Verde oliva 
#9E9820 
Elementos de destaque
Laranja 
#FC8A2D 
Botões e detalhes
Amarelo claro 
#FCE9AB 
Fundo das páginas
Vermelho 
#C42B34 
Destaques e elementos decorativos
Rosa 
#DF4C74 
Detalhes e identidade visual
Rosa claro 
#E8C8CF 
Fundos complementares
Amarelo dourado 
#F3C979 
Acabamentos e detalhes
Conceito de Interface
Estética vintage.
Elementos inspirados em livros antigos.
Tipografias com aparência editorial.
Fotografias de receitas.
Detalhes decorativos.
Organização visual semelhante a um caderno de receitas.
Navegação com simulação de páginas de um livro.

## 6. Tecnologias Utilizadas
Front-end
Tecnologia 
Utilização
HTML5 
Estruturação das páginas
CSS3 
Estilização e identidade visual
JavaScript 
Interatividade e funcionalidades
Fetch API 
Comunicação com o back-end
Back-end
Tecnologia 
Utilização
Node.js 
Ambiente de execução JavaScript
Express 
Criação do servidor e das rotas da API
MongoDB Driver 
Comunicação com o banco de dados
Banco de Dados
MongoDB: banco de dados NoSQL utilizado para armazenar as informações das receitas.
Ferramentas
Visual Studio Code.
Git e GitHub.
Thunder Client.
MongoDB.
Google Stitch — planejamento e prototipação da interface.
Render — possibilidade de hospedagem da aplicação.

## 7. Arquitetura do Sistema
O AMMA utiliza uma arquitetura baseada em API REST, dividindo a aplicação em três partes principais:
Front-end
Responsável pela interface visual e interação com o usuário. Foi desenvolvido com HTML, CSS e JavaScript.

### 2. Back-end
Responsável por receber as requisições HTTP, processar as informações e realizar as operações no banco de dados. Foi desenvolvido utilizando Node.js e Express.

### 3. Banco de Dados
Responsável pelo armazenamento das informações. Utilizamos o MongoDB, que organiza os dados em documentos dentro de coleções.
Comunicação entre as partes
O funcionamento segue este fluxo:
O usuário realiza uma ação pela interface.
O JavaScript envia uma requisição utilizando Fetch.
A API recebe e processa a requisição.
O back-end realiza a operação necessária no MongoDB.
A API retorna uma resposta em formato JSON.
O front-end apresenta o resultado ao usuário.
Banco de Dados MongoDB
O banco de dados utilizado pelo projeto é o MongoDB, um banco de dados NoSQL orientado a documentos.
O banco utilizado na implementação atual possui o nome amma e a coleção receitas.
Estrutura atual da coleção receitas
Os documentos de receitas utilizam os seguintes campos:
Campo 
Tipo 
Descrição
_id 
ObjectId 
Identificador da receita
titulo 
String 
Nome da receita
categoria 
String 
Categoria da receita
ingredientes 
Array 
Lista de ingredientes
modoPreparo 
String 
Instruções de preparo
favorita 
Boolean 
Indica se a receita está favoritada
O MongoDB gera automaticamente o identificador _id quando um documento é cadastrado.
Estrutura futura
Conforme a evolução do projeto, poderão ser adicionadas novas coleções para organizar:
Usuários.
Categorias personalizadas.
Favoritos associados aos usuários.
Informações adicionais das receitas.
Referências para fotografias.
Essa estrutura será definida conforme a implementação das novas funcionalidades.

## 9. Operações CRUD
O AMMA utiliza as operações CRUD para realizar o gerenciamento das receitas.
Operação 
Método HTTP 
Descrição
Create 
POST 
Cadastrar uma receita
Read 
GET 
Consultar receitas
Update 
PUT 
Atualizar informações
Delete 
DELETE 
Excluir uma receita

## 10. Rotas da API
A API disponibiliza cinco rotas principais para gerenciamento das receitas.
Endereço base:
http://localhost:3000
Método 
Rota 
Funcionalidade
POST 
/receitas 
Cadastrar receita
GET 
/receitas 
Listar todas as receitas
GET 
/receitas/:id 
Buscar receita por ID
PUT 
/receitas/:id 
Atualizar receita
DELETE 
/receitas/:id 
Excluir receita

### 10.1. POST — Cadastrar receita
Rota: POST /receitas
Responsável por cadastrar uma nova receita na coleção do MongoDB.
Exemplo de corpo da requisição:
{
  "titulo": "Bolo de Chocolate",
  "categoria": "Doces",
  "ingredientes": [
    "2 xícaras de farinha",
    "1 xícara de açúcar",
    "1 xícara de chocolate"
  ],
  "modoPreparo": "Misture os ingredientes e leve ao forno."
}
A API verifica se os campos obrigatórios foram preenchidos e se a categoria corresponde a uma das opções permitidas.
O método insertOne() realiza a inserção do documento.
Resposta esperada: HTTP 201 (Created).

### 10.2. GET — Listar receitas
Rota: GET /receitas
Responsável por retornar todas as receitas cadastradas.
São utilizados os métodos find() e toArray() para consultar os documentos e retornar os resultados em formato de lista.

### 10.3. GET — Buscar receita por ID
Rota: GET /receitas/:id
Permite consultar uma receita específica utilizando seu identificador do MongoDB.
A API utiliza ObjectId e findOne() para localizar o documento.
Também realiza validações para identificar IDs inválidos ou receitas inexistentes.

### 10.4. PUT — Atualizar receita
Rota: PUT /receitas/:id
Responsável por atualizar as informações de uma receita já cadastrada.
Podem ser atualizados os campos:
Título.
Categoria.
Ingredientes.
Modo de preparo.
Estado de favorito.
O método updateOne() realiza a atualização utilizando $set.

### 10.5. DELETE — Excluir receita
Rota: DELETE /receitas/:id
Responsável por excluir uma receita utilizando seu identificador.
O método deleteOne() realiza a exclusão do documento correspondente.
A API também verifica se o ID é válido e se a receita realmente existe.


## 11. Estrutura do Projeto
A estrutura do repositório está organizada da seguinte maneira:
projeto-amma/
│
├── amma.html
├── index.js
├── formulario.js
├── style.css
├── package.json
├── package-lock.json
└── README.md
Cada arquivo possui uma responsabilidade dentro da aplicação:
Arquivo 
Responsabilidade
amma.html 
Estrutura da interface principal
index.js 
Servidor e rotas da API
formulario.js 
Funcionalidades relacionadas ao formulário
style.css 
Estilização da interface
package.json 
Configurações e dependências do projeto
package-lock.json 
Registro das versões das dependências
README.md 
Documentação do projeto

## 12. Como Executar o Projeto
Pré-requisitos
Antes de executar o projeto, é necessário ter instalado:
Node.js.
npm.
MongoDB.
Visual Studio Code.
Clonar o repositório
git clone URL_DO_REPOSITORIO
2. Acessar a pasta do projeto
cd projeto-amma
3. Instalar as dependências
npm install
4. Configurar o banco de dados
Verifique se o MongoDB está em execução e configure a conexão utilizada pela aplicação.
Caso o projeto utilize variáveis de ambiente, configure o arquivo .env conforme as necessidades do código.
5. Iniciar o servidor
node index.js
Após iniciar o servidor, a API poderá ser acessada pelo endereço:
http://localhost:3000
6. Abrir o front-end
Abra o arquivo amma.html no navegador ou utilize a extensão Live Server do Visual Studio Code.

## 13. Testes da API
As rotas da API podem ser testadas utilizando o Thunder Client ou Postman.
Os principais testes envolvem:
Cadastro de receitas.
Listagem de receitas.
Busca de receitas por ID.
Atualização de receitas.
Exclusão de receitas.
Validação de campos obrigatórios.
Verificação de IDs inválidos.
Consulta de registros inexistentes.
Comunicação entre a API e o MongoDB.
Esses testes permitem verificar se as operações estão funcionando corretamente e se os dados estão sendo armazenados e consultados no banco de dados.


## 14. Publicação e Versionamento
O projeto será versionado utilizando Git e disponibilizado no GitHub.
O repositório conterá os arquivos necessários para compreender e executar o sistema.
O arquivo .env, por conter informações sensíveis, não deverá ser enviado ao GitHub.
O projeto também poderá ser publicado utilizando serviços de hospedagem, como o Render, para disponibilizar a API online.

## 15. Considerações Finais
O AMMA é um projeto que busca unir desenvolvimento de sistemas, criatividade e tradição.
Através de uma plataforma digital, queremos proporcionar aos usuários uma experiência diferente para descobrir, cadastrar e compartilhar receitas.
A proposta vai além de criar um simples site de culinária: queremos construir um livro digital onde cada receita tenha seu espaço, cada fotografia registre uma experiência e cada página represente uma nova descoberta.
AMMA — Mais que receitas, memórias em cada página.


## 16. Informações Acadêmicas
Projeto: AMMA — Livro de Receitas
Unidade Curricular: Banco de Dados
Curso: Técnico em Desenvolvimento de Sistemas
Docente: Prof. Platini
Tipo de projeto: Projeto Integrador — Situação de Aprendizagem
Arquitetura: API REST com Node.js, Express e MongoDB
Equipe: Ana Vitoria, Camile, Débora