// CONTROLLER: liga a View (tela do popup) ao Model (configuração e emojis).
// Mostra se o switch está ligado e guarda a escolha quando o usuário mexe nele.

import { lerConfiguracao, salvarLigado, emojificarAba } from '../model/emojifyModel.js';
import { mostrarSwitch, aoMudarSwitch, mostrarMensagem } from '../view/popupView.js';

// 1. Ao abrir o popup, mostra o switch como está salvo
const config = await lerConfiguracao();
mostrarSwitch(config.ligado);

// 2. Quando o usuário mexer no switch
aoMudarSwitch(async (ligado) => {
    // Guarda a escolha. O fundo (backgroundController) usa isso nas próximas páginas.
    await salvarLigado(ligado);

    if (!ligado) {
        mostrarMensagem('Desligado. Recarregue a página para voltar ao normal.');
        return;
    }

    try {
        // Ligou: emojifica a aba que o usuário está vendo, na hora
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        const chance = await emojificarAba(tab.id);
        mostrarMensagem(`Ligado! Chance de hoje: ${chance}% 🎉`);
    } catch (erro) {
        // Acontece em páginas protegidas, como chrome:// e a Chrome Web Store
        console.error(erro);
        mostrarMensagem('Ligado! (esta página não pode ser emojificada)');
    }
});
