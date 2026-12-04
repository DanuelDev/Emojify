// MODEL: os dados (lista de emojis) e a regra principal
// (trocar o texto da página por emojis). Não mexe na tela do popup.

// --- Dados ---

// Emojis que podem aparecer no lugar das palavras
export const EMOJIS = [
    "😃", "😄", "😁", "😆", "😅", "🤣", "😂", "🙂", "🙃", "🫠", "😉", "😊", "😇", "🥰", "😍", "🤩", "😘", "😗", "☺️", "😚", "😙", "🥲", "😋", "😛", "😜", "🤪", "😝", "🤑", "🤗", "🤭", "🫢", "🫣", "🤫", "🤔", "🫡", "🤐", "🤨", "😐", "😑", "😶", "🫥", "😶‍🌫️", "😏", "😒", "🙄", "😬", "😮‍💨", "🤥", "🫨", "🙂‍↔️", "🙂‍↕️", "😌", "😔", "😪", "🤤", "😴", "🫩", "😷", "🤒", "🤕", "🤢", "🤮", "🤧", "🥵", "🥶", "🥴", "😵", "😵‍💫", "🤯", "🤠", "🥳", "🥸", "😎", "🤓", "🧐", "😕", "🫤", "😟", "🙁", "☹️", "😮", "😯", "😲", "😳", "🥺", "🥹", "😦", "😧", "😨", "😰", "😥", "😢", "😭", "😱", "😖", "😣", "😞", "😓", "😩", "😫", "🥱", "😤", "😡", "😠", "🤬", "😈", "👿", "💀", "☠️", "💩", "🤡", "👹", "👺", "👻", "👽", "👾", "🤖", "😺", "😸", "😹", "😻", "😼", "😽", "🙀", "😿", "😾", "🙈", "🙉", "🙊", "💋", "💯", "💢", "💥", "💫", "💦", "💨", "🕳️", "💤", "👋", "🤚", "🖐️", "✋", "🖖", "🫱", "🫲", "🫳", "🫴", "🫷", "🫸", "👌", "🤌", "🤏", "✌️", "🤞", "🫰", "🤟", "🤘", "🤙", "👈", "👉", "👆", "🖕", "👇", "☝️", "🫵", "👍", "👎", "✊", "👊", "🤛", "🤜", "👏", "🙌", "🫶", "👐", "🤲", "🤝", "🙏", "✍️", "💅", "🤳", "💪", "🦾", "🦿", "🦵", "🦶", "👂", "🦻", "👃", "🧠", "🫀", "🫁", "🦷", "🦴", "👀", "👁️", "👅", "👄", "🫦", "👶", "🧒", "👦", "👧", "🧑", "👱", "👨", "🧔", "👨‍🦰", "👨‍🦱", "👨‍🦳", "👨‍🦲", "👩", "👩‍🦰", "🧑‍🦰", "👩‍🦱", "🧑‍🦱", "👩‍🦳", "🧑‍🦳", "👩‍🦲", "🧑‍🦲", "👱‍♀️", "👱‍♂️", "🧓", "👴", "👵", "🙍", "🙍‍♂️", "🙍‍♀️", "🙎", "🙎‍♂️", "🙎‍♀️", "🙅", "🙅‍♂️", "🙅‍♀️", "🙆", "🙆‍♂️", "🙆‍♀️", "💁", "💁‍♂️", "💁‍♀️", "🙋", "🙋‍♂️", "🙋‍♀️", "🧏", "🧏‍♂️", "🧏‍♀️", "🙇", "🙇‍♂️", "🙇‍♀️", "🤦", "🤦‍♂️", "🤦‍♀️", "🤷", "🤷‍♂️", "🤷‍♀️", "🫅", "🤴", "👸", "👳", "👲", "🧕", "🤵", "👰", "🤰", "🤱", "👩‍🍼", "👨‍🍼", "🧑‍🍼", "💃", "🕺", "🛀", "🛌", "🧑‍🤝‍🧑", "👭", "👫", "👬", "💏", "👩‍❤️‍💋‍👨", "👨‍❤️‍💋‍👨", "👩‍❤️‍💋‍👩", "💑", "👩‍❤️‍👨", "👨‍❤️‍👨", "👩‍❤️‍👩", "💌", "💘", "💝", "💖", "💗", "💓", "💞", "💕", "💟", "❣️", "💔", "❤️‍🔥", "❤️‍🩹", "❤️", "🩷", "🧡", "💛", "💚", "💙", "🩵", "💜", "🤎", "🖤", "🩶", "🤍"
];

// --- Configuração (porcentagem e aumento por dia) ---

// Valores usados enquanto o usuário não salvar outros na página de opções
export const PORCENTAGEM_PADRAO = 1;
export const AUMENTO_POR_DIA_PADRAO = 1;

const UM_DIA_EM_MS = 24 * 60 * 60 * 1000;

// Lê a configuração salva no Chrome (ou os valores padrão).
// Devolve: { ligado, porcentagem, aumentoPorDia, dataInicio }
export async function lerConfiguracao() {
    const config = await chrome.storage.sync.get({
        ligado: false,
        porcentagem: PORCENTAGEM_PADRAO,
        aumentoPorDia: AUMENTO_POR_DIA_PADRAO,
        dataInicio: null
    });

    // Primeiro uso: a contagem de dias começa hoje
    if (config.dataInicio === null) {
        config.dataInicio = hojeMeiaNoite();
        await chrome.storage.sync.set({ dataInicio: config.dataInicio });
    }

    return config;
}

// Salva a configuração no Chrome e recomeça a contagem de dias a partir de hoje
export async function salvarConfiguracao(porcentagem, aumentoPorDia) {
    await chrome.storage.sync.set({
        porcentagem: porcentagem,
        aumentoPorDia: aumentoPorDia,
        dataInicio: hojeMeiaNoite()
    });
}

// Salva se o switch do popup está ligado (true) ou desligado (false)
export async function salvarLigado(ligado) {
    await chrome.storage.sync.set({ ligado: ligado });
}

// Calcula a chance de hoje: porcentagem inicial + (dias passados × aumento por dia).
// Ex.: começou com 2% e aumento de 1% → hoje 2%, amanhã 3%, depois 4%...
// Nunca passa de 100%.
export function calcularChanceDeHoje(config) {
    // Math.round corrige dias com 23h ou 25h (horário de verão)
    const diasPassados = Math.round((hojeMeiaNoite() - config.dataInicio) / UM_DIA_EM_MS);
    const chance = config.porcentagem + diasPassados * config.aumentoPorDia;
    return Math.min(chance, 100);
}

// Devolve a data de hoje à meia-noite (em milissegundos).
// Zerar a hora faz a chance subir na virada do dia, e não 24h depois de salvar.
function hojeMeiaNoite() {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    return hoje.getTime();
}

// --- Regra principal ---

// Emojifica uma aba: calcula a chance de hoje e roda modifyPageContent nela.
// Usada pelo popup (aba atual) e pelo fundo (páginas que terminam de carregar).
// Devolve a chance usada, para mostrar na tela.
export async function emojificarAba(tabId) {
    const chance = calcularChanceDeHoje(await lerConfiguracao());

    // Roda modifyPageContent dentro da página, enviando emojis e chance pelo "args"
    await chrome.scripting.executeScript({
        target: { tabId: tabId },
        func: modifyPageContent,
        args: [EMOJIS, chance]
    });

    return chance;
}

// Troca algumas palavras da página por um emoji aleatório.
// "porcentagem" é a chance de hoje: 2 = a cada 100 palavras, cerca de 2 viram emoji.
// Atenção: esta função roda DENTRO DA PÁGINA, não na extensão.
// O Chrome copia só o código dela, então ela não enxerga nada de fora
// (nem a constante EMOJIS acima). Por isso tudo chega pelos parâmetros.
export function modifyPageContent(emojis, porcentagem) {
    // Percorre só os pedaços de texto da página.
    // Assim links, imagens e ícones continuam no lugar.
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

    while (walker.nextNode()) {
        const texto = walker.currentNode;

        // Não mexe no código da página (scripts e estilos)
        if (texto.parentElement.matches('script, style, noscript')) continue;

        // Passa por cada palavra (tudo que fica entre espaços)
        texto.nodeValue = texto.nodeValue.replace(/\S+/gu, (palavra) => {
            // Sorteia um número de 0 a 100. Se cair abaixo da porcentagem,
            // a palavra vira emoji. Ex.: com 2%, isso acontece 2 vezes em 100.
            if (Math.random() * 100 < porcentagem) {
                return emojis[Math.floor(Math.random() * emojis.length)];
            }

            // Senão, a palavra fica como estava
            return palavra;
        });
    }
}