// 1. DADOS (Variáveis)
const dadosHerois = [
    { nome: "Auren Fênix", xp: 8500 },
    { nome: "Pyra Code", xp: 1500 },
    { nome: "Ignis UX", xp: 3000 },
    { nome: "Ash Builder", xp: 6500 },
    { nome: "Nova Phoenix", xp: 9500 },
    { nome: "Ember Secure", xp: 10500 },
    { nome: "Flare Webber", xp: 7200 },
    { nome: "Luma Design", xp: 2000 },
    { nome: "Reborn Dev", xp: 5000 },
    { nome: "Phoenix Prime", xp: 12000 }
];

// 2. SELETORES (Interagindo com o HTML)
const cards = document.querySelectorAll('.lista-herois li');
const painel = document.getElementById('painel-mensagem');

// 3. FUNÇÃO (Lógica de Decisão)
function calcularNivel(xp) {
    let nivel = "";

    if (xp < 1000) {
        nivel = "Ferro";
    } else if (xp >= 1001 && xp <= 2000) {
        nivel = "Bronze";
    } else if (xp >= 2001 && xp <= 5000) {
        nivel = "Prata";
    } else if (xp >= 5001 && xp <= 7000) {
        nivel = "Ouro";
    } else if (xp >= 7001 && xp <= 8000) {
        nivel = "Platina";
    } else if (xp >= 8001 && xp <= 9000) {
        nivel = "Ascendente";
    } else if (xp >= 9001 && xp <= 10000) {
        nivel = "Imortal";
    } else {
        nivel = "Radiante";
    }
    
    return nivel;
}

// 4. LAÇO DE REPETIÇÃO 
for (let i = 0; i < cards.length; i++) {
    cards[i].addEventListener('click', function() {
        
        // Pega os dados
        const heroiAtual = dadosHerois[i];
        const nivelDoHeroi = calcularNivel(heroiAtual.xp);

        // AÇÃO 1: Atualiza o Console 
        console.log(`O Herói ${heroiAtual.nome} tem ${heroiAtual.xp} XP e está no nível ${nivelDoHeroi}!`);

        // AÇÃO 2: Atualiza o Painel (se ele existir no HTML)
        if (painel) {
            const mensagem = `O Herói <strong>${heroiAtual.nome}</strong> tem <strong>${heroiAtual.xp}</strong> de XP e está no nível <span style="color: yellow;">${nivelDoHeroi}</span>!`;
            painel.innerHTML = mensagem;
        } else {
            console.error("ERRO: Não encontrei o elemento com id 'painel-mensagem' no HTML!");
        }
    });
}