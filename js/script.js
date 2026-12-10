
// MENU DE NAVEGAÇÃO ARTEMIS

const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

if (menuButton && mainNav) {

    function abrirMenu() {
        menuButton.setAttribute('aria-expanded', 'true');
        menuButton.textContent = 'Fechar';
        menuButton.setAttribute('aria-label', 'Fechar menu');
        mainNav.classList.add('is-open');
    }

    function fecharMenu() {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = 'Menu';
        menuButton.setAttribute('aria-label', 'Abrir menu');
        mainNav.classList.remove('is-open');
    }

    menuButton.addEventListener('click', () => {
        const isOpen =
            menuButton.getAttribute('aria-expanded') === 'true';

        if (isOpen) {
            fecharMenu();
        } else {
            abrirMenu();
        }
    });

    // Fecha o menu ao selecionar uma página
    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', fecharMenu);
    });

    // Fecha o menu ao pressionar ESC
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            fecharMenu();
        }
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', event => {
        const clicouNoMenu = mainNav.contains(event.target);
        const clicouNoBotao = menuButton.contains(event.target);

        if (!clicouNoMenu && !clicouNoBotao) {
            fecharMenu();
        }
    });

    // Fecha o menu ao voltar para o desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1000) {
            fecharMenu();
        }
    });
}

// ANO AUTOMÁTICO NO RODAPÉ

const year = document.querySelector('#current-year');

if (year) {
    year.textContent = new Date().getFullYear();
}
