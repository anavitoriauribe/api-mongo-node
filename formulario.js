// ✅ ADICIONADO (arquivo novo): envia o formulário para a API

const form = document.getElementById('form-receita');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', async (evento) => {
    // impede a página de recarregar ao enviar
    evento.preventDefault();

    // transforma o texto dos ingredientes (um por linha) em uma lista
    const listaIngredientes = document.getElementById('ingredientes').value
        .split('\n')
        .map((item) => item.trim())
        .filter((item) => item !== '');

    if (listaIngredientes.length === 0) {
        mensagem.textContent = 'Informe pelo menos um ingrediente.';
        return;
    }

    // monta o objeto com os mesmos campos que a API espera
    const receita = {
        titulo: document.getElementById('titulo').value,
        categoria: document.getElementById('categoria').value,
        ingredientes: listaIngredientes,
        modoPreparo: document.getElementById('modoPreparo').value
    };

    try {
        // manda para a API (POST), igual ao Thunder Client
        const resposta = await fetch('http://localhost:3000/receitas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(receita)
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            mensagem.textContent = 'Receita salva com sucesso!';
            form.reset(); // limpa o formulário
        } else {
            mensagem.textContent = dados.erro; // mensagem de erro da API
        }
    } catch (erro) {
        mensagem.textContent = 'Não foi possível conectar à API. O servidor está rodando?';
    }
});