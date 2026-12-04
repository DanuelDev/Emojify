// CONTROLLER: liga a View (tela de opções) ao Model (configuração salva).
// Mostra os valores atuais e salva os novos quando o usuário clicar em Salvar.

import { lerConfiguracao, salvarConfiguracao, calcularChanceDeHoje } from '../model/emojifyModel.js';
import {
    mostrarValores, mostrarChanceDeHoje, pegarPorcentagemDigitada,
    pegarAumentoDigitado, aoClicarEmSalvar, mostrarMensagem
} from '../view/optionsView.js';

// 1. Ao abrir a página, mostra o que já está salvo e a chance de hoje
const config = await lerConfiguracao();
mostrarValores(config.porcentagem, config.aumentoPorDia);
mostrarChanceDeHoje(calcularChanceDeHoje(config));

// 2. Ao clicar em Salvar, confere os valores e guarda
aoClicarEmSalvar(async () => {
    const porcentagem = pegarPorcentagemDigitada();
    const aumentoPorDia = pegarAumentoDigitado();

    if (!ehNumeroDe0a100(porcentagem) || !ehNumeroDe0a100(aumentoPorDia)) {
        mostrarMensagem('Digite números de 0 a 100 nos dois campos.');
        return;
    }

    await salvarConfiguracao(porcentagem, aumentoPorDia);

    // A contagem recomeçou hoje, então atualiza a chance mostrada
    mostrarChanceDeHoje(calcularChanceDeHoje(await lerConfiguracao()));
    mostrarMensagem('Salvo! ✅');
});

// Confere se o valor é um número entre 0 e 100
function ehNumeroDe0a100(numero) {
    return !isNaN(numero) && numero >= 0 && numero <= 100;
}
