document.addEventListener("DOMContentLoaded", () => {
    // 1. MAPEAMENTO DE PÁGINAS E NAVEGAÇÃO
    const pages = {
        home: document.querySelector(".home-screen"),
        search: document.querySelector(".search-page"),
        playlist: document.querySelector(".playlist-page"),
        download: document.querySelector(".download-page")
    };

    const navBtns = {
        home: document.querySelector(".home-btn"),
        search: document.querySelector(".search-btn"),
        playlist: document.querySelector(".playlist-btn"),
        download: document.querySelector(".download-btn")
    };

    function showPage(pageName) {
        // Esconde todas
        Object.values(pages).forEach(p => (p) .style.display = "none");
        Object.values(navBtns).forEach(b => (b) .lassList.remove("active"));
        
        // Mostra a escolhida
        if(pages[pageName]) pages[pageName].style.display = "block";
        if(navBtns[pageName]) navBtns[pageName].classList.add("active");
    }

    // Adiciona cliques nos botões do menu inferior
    if(navBtns.home) navBtns.home.onclick = () => showPage('home');
    if(navBtns.search) navBtns.search.onclick = () => showPage('search');
    if(navBtns.playlist) navBtns.playlist.onclick = () => showPage('playlist');
    if(navBtns.download) navBtns.download.onclick = () => showPage('download');

    // 2. BANCO DE DADOS DOS ARTISTAS
    const listaArtistas = {
        "Marília Mendonça": { genero: "Sertanejo", musica: "Leão" },
        "Felipe Amorim": { genero: "Pop", musica: "Toca o Trompete" },
        "Ana Castela": { genero: "Sertanejo", musica: "Pipoco" },
        "natanzinho-lima": { genero: "Arrocha", musica: "5 da manhã" },
        "JungKook": { genero: "Pop", musica: "Seven" },
        "Mc Jacaré": { genero: "Funk", musica: "Comprei um Lança" },
        "Meno K": { genero: "Funk", musica: "Camisa do Grêmio" },
        "Mc tuto": { genero: "Funk", musica: "MTG" },
        "Henry Freitas": { genero: "Forró", musica: "Tem Café" },
        "Manim Vaqueiro": { genero: "Forró", musica: "Diz a Verdade" },
        "Zé Vaqueiro": { genero: "Forró", musica: "Letícia" },
        "Luan Pereira": { genero: "Sertanejo", musica: "Dentro da Hilux" },
        "Neiff": { genero: "Funk", musica: "Mina Bandida" } // O lindo do Neiff!
    };

    // 3. FUNÇÃO PARA OS BOTÕES DE GÊNERO (Pop, Funk, etc)
    const botoesGenero = document.querySelectorAll(".genres button, .categorias button");
    
    botoesGenero.forEach(btn => {
        btn.onclick = () => {
            const generoAlvo = btn.innerText.trim();
            const cards = document.querySelectorAll(".artist-card");

            cards.forEach(card => {
                const nomeNoCard = card.querySelector("h3").innerText.trim();
                const dados = listaArtistas[nomeNoCard];

                if (dados && dados.genero === generoAlvo) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        };
    });

    // 4. FUNÇÃO AO CLICAR NO CANTOR
    const cardsArtistas = document.querySelectorAll(".artist-card");
    
    cardsArtistas.forEach(card => {
        card.onclick = () => {
            const nome = card.querySelector("h3").innerText.trim();
            const info = listaArtistas[nome];
            
            if(info) {
                alert("Reproduzindo: " + info.musica + " - " + nome);
            } else {
                alert("Tocando músicas de " + nome);
            }
        };
    });
});