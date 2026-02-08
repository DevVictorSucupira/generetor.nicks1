/* --- BANCO DE DADOS E LÓGICA --- */

// Banco de Palavras
const wordBank = {
    pt: {
        epic: { prefixes: ['Lorde', 'Cavaleiro', 'Mestre', 'Guardião', 'Titã'], suffixes: ['Sombrio', 'Divino', 'Eterno', 'DoCaos', 'Supremo'] },
        dark: { prefixes: ['Sombra', 'Veneno', 'Corvo', 'Fantasma', 'Morte'], suffixes: ['Letal', 'Oculto', 'Vazio', 'Noturno', 'Sangrento'] },
        funny: { prefixes: ['Batata', 'Pato', 'Tio', 'Noob', 'Capitão'], suffixes: ['Assassino', 'Voador', 'DeMeia', 'Lagado', 'Confuso'] },
        futuristic: { prefixes: ['Cyber', 'Neon', 'Tech', 'Androide', 'Glitch'], suffixes: ['Bot', 'X', 'Prime', 'System', 'Net'] },
        simple: { words: ['Alfa', 'Beta', 'Delta', 'Eco', 'Fênix', 'Lobo', 'Urso', 'Falcão'] }
    },
    en: {
        epic: { prefixes: ['Lord', 'Knight', 'Master', 'Guardian', 'Titan'], suffixes: ['Slayer', 'God', 'Eternal', 'Chaos', 'Supreme'] },
        dark: { prefixes: ['Shadow', 'Venom', 'Raven', 'Ghost', 'Death'], suffixes: ['Reaper', 'Void', 'Night', 'Blood', 'Killer'] },
        funny: { prefixes: ['Potato', 'Duck', 'Uncle', 'Noob', 'Captain'], suffixes: ['Killer', 'Flyer', 'Socks', 'Lag', 'Confused'] },
        futuristic: { prefixes: ['Cyber', 'Neon', 'Tech', 'Droid', 'Glitch'], suffixes: ['Bot', 'X', 'Prime', 'Sys', 'Net'] },
        simple: { words: ['Alpha', 'Beta', 'Delta', 'Echo', 'Phoenix', 'Wolf', 'Bear', 'Falcon'] }
    }
};

const symbols = ["xX_", "_Xx", "ii_", "_ii", "[", "]", "-_-"];

// Função Principal de Geração
function generateNick() {
    const style = document.getElementById('style').value;
    const lang = document.getElementById('lang').value;
    const useNumbers = document.getElementById('use-numbers').checked;
    const useSymbols = document.getElementById('use-symbols').checked;

    let baseNick = "";
    const data = wordBank[lang][style];

    // Lógica de construção do nome
    if (style === 'simple') {
        baseNick = data.words[Math.floor(Math.random() * data.words.length)];
    } else {
        const prefix = data.prefixes[Math.floor(Math.random() * data.prefixes.length)];
        const suffix = data.suffixes[Math.floor(Math.random() * data.suffixes.length)];
        baseNick = prefix + suffix;
    }

    // Adicionar Números
    if (useNumbers) {
        const num = Math.floor(Math.random() * 99);
        baseNick += num;
    }

    // Adicionar Símbolos
    if (useSymbols) {
        baseNick = `xX_${baseNick}_Xx`;
    }

    // Efeito visual de "embaralhar"
    const output = document.getElementById('nick-output');
    let iterations = 0;
    const interval = setInterval(() => {
        // Gera caracteres aleatórios para o efeito visual
        output.value = output.value.split("")
            .map(() => "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random() * 36)])
            .join("");
        
        if (iterations >= 5) { // Para a animação após 5 iterações
            clearInterval(interval);
            output.value = baseNick;
        }
        iterations++;
    }, 30);
}

// Função de Copiar
function copyToClipboard() {
    const copyText = document.getElementById("nick-output");
    copyText.select();
    copyText.setSelectionRange(0, 99999); 
    navigator.clipboard.writeText(copyText.value);
    
    showToast();
}

// Notificação Toast
function showToast() {
    const toast = document.getElementById("toast");
    toast.className = "show";
    setTimeout(function(){ toast.className = toast.className.replace("show", ""); }, 3000);
}

// Inicializar ao carregar a página
window.onload = generateNick;