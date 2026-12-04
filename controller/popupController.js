// CONTROLLER: liga a View (tela do popup) ao Model (emojis).
// Quando o botão é clicado, roda a troca de texto na aba atual.

import { EMOJIS, modifyPageContent } from '../model/emojifyModel.js';
import { aoClicarNoBotao, mostrarMensagem } from '../view/popupView.js';

aoClicarNoBotao(async () => {
    try {
        // 1. Pega a aba que o usuário está vendo
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        // 2. Roda modifyPageContent dentro dessa página,
        //    enviando a lista de emojis pelo "args"
        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: modifyPageContent,
            args: [EMOJIS]
        });

        mostrarMensagem('Emojificado! 🎉');
    } catch (erro) {
        // Acontece em páginas protegidas, como chrome:// e a Chrome Web Store
        console.error(erro);
        mostrarMensagem('Não é possível emojificar esta página.');
    }
});
