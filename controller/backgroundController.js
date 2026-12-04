// CONTROLLER (fundo): roda por trás, sem tela.
// Quando uma página termina de carregar e o switch está ligado, emojifica ela.

import { lerConfiguracao, emojificarAba } from '../model/emojifyModel.js';

// O Chrome chama esta função sempre que uma aba muda (carregando, título, etc.)
chrome.tabs.onUpdated.addListener(async (tabId, mudanca) => {
    // Só age quando a página terminou de carregar
    if (mudanca.status !== 'complete') return;

    // Switch desligado: não faz nada
    const config = await lerConfiguracao();
    if (!config.ligado) return;

    try {
        await emojificarAba(tabId);
    } catch (erro) {
        // Páginas protegidas (chrome://, Chrome Web Store) não podem ser alteradas.
        // É normal acontecer, então só ignora.
    }
});
