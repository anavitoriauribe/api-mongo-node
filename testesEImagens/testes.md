# testes de api

post ![alt text](image.png), ![alt text](image-3.png)
put ![alt text](image-1.png)
delete ![alt text](image-4.png)
get por ID ![alt text](image-5.png)

## testes para erro:
![alt text](image-6.png) -> observe que, no body foi adicionado um campo não existente dentro do que exigimos na API, então, por mais que tenha dado como sucesso, no MongoDB esse campo teste não apareceu, ou seja, nossos critérios para post e put estão funcionando.

![alt text](image-7.png) -> observe que, não há o campo "titulo" no body, então retornou a mensagem de erro que queriamos.

![alt text](image-10.png)-> observe que, não há o campo "ingredientes" no body, então retornou a mensagem de erro que queriamos.

![alt text](image-11.png) -> observe que, não há o campo "modoPreparo" no body, então retornou a mensagem de erro que queriamos.

![alt text](image-9.png)-> observe que, não há o campo "categoria" no body, mas ele não foi colocado como campo obrigatório, então retornou como null.

![alt text](image-12.png) -> agora, colocamos todos os campos como obrigatórios, assim, sem o campo "categoria" no body, retorna a mensagem de erro que queríamos.

![alt text](image-13.png)-> tambem adicionamos categorias especificas permitidas, como Salgados, Doces e Bebidas, enão quando no campo "categoria" esta alguma categoria fora dessas, retorna a mensagem de erro que queriamos. ![alt text](image-14.png) agora com uma  ategoria váçida, ele aceitou.

![alt text](image-15.png), ![alt text](image-16.png) -> observe que, na primeira requisição delete por id, funcionou corretamente como o deletedCount retornando "1", e na segunda vez requisitado com o mesmo id, em deletedCount retornou com "0", o que era esperado, já que aquela recita já havia sido apagada.

![alt text](image-17.png) -> no GET por id, foi feito um teste com id invalido, note que o new ObjectId('abc') não aceita isso e lança o erro "BSONError: input must be a 24 character hex string". Como a rota não trata o erro, a API devolve 500 Internal Server Error com uma página de erro. E isso é ruim por dois motivos: O 500 quer dizer “o servidor quebrou”, mas o erro foi de quem fez o pedido. O certo seria 400 (pedido inválido).

![alt text](image-18.png) -> depois de tratado, se for inserido um ID inválido retornará o erro 400 e mensagem de erro.

![alt text](image-19.png)-> depois de tratado, se for inserido um ID válido, mas que não exista em recitas, retornará o erro 404 e mensagem de erro.

![alt text](image-26.png) -> no DELETE por id, foi feito um teste com id válido, porém a requisição retornava status 200 com "deletedCount: 0", ou seja, a API respondia como se tivesse dado certo, mesmo sem apagar nada.
![alt text](image-24.png) -> depois de ser tratado, se for iserido um id válido, mas que não exista no banco, retornará o erro 404 e mensagem de erro.
![alt text](image-27.png) -> depois de ser tratado, se for inserido um id inválido, retornará o ero 400 e a mensagem de erro.

![alt text](image-29.png) -> no PUT por id, foi feito um teste com id válido, porém que nao existe no banco, e a requisição retornava status 200 com "matchedCount: 0", ou seja, a API respondia como se tivesse dado certo, mesmo sem atualizar nada.

![alt text](image-28.png) -> depois de ser tratado, se for inserido um id inválido retornará o erro 400 e mensagem de erro.

![alt text](image-30.png)-> depois de ser tratado, se for inserido um id válido, mas que não exista no banco, retornará o erro 404 e mensagem de erro.                    

![alt text](image-31.png) -> antes, se a pessoa colocasse uma categoria inexistente no banco, ainda sim ela poderia atualizar o produto, depois de ser tratado, quando é enviado uma categoria que não exista, retorna status 400 e mensagem de erro. 