// VIEW: cuida só da tela do popup (botão e mensagem).
// Não sabe nada sobre emojis nem sobre as APIs do Chrome.

const botao = document.getElementById('myButton');
const mensagem = document.getElementById('mensagem');

// Avisa quando o usuário clicar no botão, chamando a função recebida
export function aoClicarNoBotao(funcao) {
    botao.addEventListener('click', funcao);
}

// Mostra um texto embaixo do botão
export function mostrarMensagem(texto) {
    mensagem.textContent = texto;
}
