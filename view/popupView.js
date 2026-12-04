// VIEW: cuida só da tela do popup (switch e mensagem).
// Não sabe nada sobre emojis nem sobre as APIs do Chrome.

const switchLigado = document.getElementById('switchLigado');
const mensagem = document.getElementById('mensagem');

// Deixa o switch ligado (true) ou desligado (false)
export function mostrarSwitch(ligado) {
    switchLigado.checked = ligado;
}

// Avisa quando o usuário mexer no switch.
// A função recebida ganha true (ligou) ou false (desligou).
export function aoMudarSwitch(funcao) {
    switchLigado.addEventListener('change', () => {
        funcao(switchLigado.checked);
    });
}

// Mostra um texto embaixo do switch
export function mostrarMensagem(texto) {
    mensagem.textContent = texto;
}
