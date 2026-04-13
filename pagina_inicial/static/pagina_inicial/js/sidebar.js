/**
 * sidebar.js — Lógica do sidebar da pagina_inicial
 * O estado é gerenciado pelo Alpine.js (sidebarApp) no base_dashboard.html
 * Este arquivo contém utilitários adicionais para o sidebar.
 */

document.addEventListener('DOMContentLoaded', function () {
    // Marca o link da navegação atual como ativo
    const currentPath = window.location.pathname;
    document.querySelectorAll('.sidebar-link').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
});
