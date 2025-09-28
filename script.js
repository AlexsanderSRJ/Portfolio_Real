// ===================================================================
// EFEITO DE SCROLL NA NAVBAR (Compatível com Light/Dark Mode)
// ===================================================================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    // Adiciona a classe 'scrolled' na navbar quando o scroll vertical for maior que 50 pixels
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===================================================================
// LÓGICA PARA ATIVAR O MODO CLARO / ESCURO COM IMAGENS
// ===================================================================
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon'); // NOVO: Seleciona a tag da imagem
const body = document.body;

// IMPORTANTE: Coloque os caminhos corretos para suas imagens aqui
const sunIconPath = 'sol.png'; 
const moonIconPath = 'lua.png';

const loadTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeIcon.src = moonIconPath; // Define o ícone da lua se o tema for claro
    } else {
        body.classList.remove('light-mode');
        themeIcon.src = sunIconPath; // Define o ícone do sol se o tema for escuro
    }
};

const handleThemeToggle = () => {
    body.classList.toggle('light-mode');

    if (body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
        themeIcon.src = moonIconPath; // Muda a imagem para a lua
    } else {
        localStorage.setItem('theme', 'dark');
        themeIcon.src = sunIconPath; // Muda a imagem para o sol
    }
};

themeToggle.addEventListener('click', handleThemeToggle);
document.addEventListener('DOMContentLoaded', loadTheme);

// ===================================================================
// FUNÇÃO PARA FORMULÁRIO DO WHATSAPP
// ===================================================================
function enviarWhats(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const mensagem = document.getElementById('mensagem').value;
    const telefone = '5521998832155';

    // Adicionado um espaço depois da vírgula para melhor formatação
    const texto = `Olá! Me chamo ${nome}, ${mensagem}`;
    const msgformatada = encodeURIComponent(texto);

    const url = `https://wa.me/${telefone}?text=${msgformatada}`;

    window.open(url, '_blank');
}

// Conecta a função ao formulário
const formularioContato = document.getElementById('formulario');
formularioContato.addEventListener('submit', enviarWhats);

// ===================================================================
// FUNÇÃO PARA MENU HAMBURGUER
// ===================================================================


// Aguarda o HTML ser completamente carregado antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    // Seleciona o botão hambúrguer e a lista de links
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    // Verifica se os elementos existem antes de adicionar o evento
    if (hamburgerMenu && navLinks) {
        // Adiciona um "ouvinte" de evento de clique ao botão
        hamburgerMenu.addEventListener('click', () => {
            // A cada clique, ele adiciona ou remove a classe 'active' da lista de links
            navLinks.classList.toggle('active');
        });
    }

    // --- Melhoria Opcional (Recomendado) ---
    // Fecha o menu quando um dos links é clicado.
    
    // Seleciona todos os links dentro da navegação
    const allNavLinks = document.querySelectorAll('.nav-links a');

    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Se o menu estiver aberto, remove a classe 'active' para fechá-lo
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

});