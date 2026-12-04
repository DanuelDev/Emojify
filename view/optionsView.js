// VIEW: cuida só da tela de opções (campos, botão e textos).
// Não sabe nada sobre emojis nem sobre as APIs do Chrome.

const campoPorcentagem = document.getElementById('porcentagem');
const campoAumento = document.getElementById('aumentoPorDia');
const botaoSalvar = document.getElementById('salvar');
const textoChanceHoje = document.getElementById('chanceHoje');
const mensagem = document.getElementById('mensagem');

// Coloca os valores salvos dentro dos campos
export function mostrarValores(porcentagem, aumentoPorDia) {
    campoPorcentagem.value = porcentagem;
    campoAumento.value = aumentoPorDia;
}

// Mostra a chance que está valendo hoje
export function mostrarChanceDeHoje(chance) {
    textoChanceHoje.textContent = `Chance de hoje: ${chance}%`;
}

// Devolvem o número digitado em cada campo.
// Se o campo estiver vazio ou inválido, devolvem NaN ("não é um número").
export function pegarPorcentagemDigitada() {
    return campoPorcentagem.valueAsNumber;
}

export function pegarAumentoDigitado() {
    return campoAumento.valueAsNumber;
}

// Avisa quando o usuário clicar em Salvar, chamando a função recebida
export function aoClicarEmSalvar(funcao) {
    botaoSalvar.addEventListener('click', funcao);
}

// Mostra um texto embaixo de tudo (ex.: "Salvo!")
export function mostrarMensagem(texto) {
    mensagem.textContent = texto;
}
