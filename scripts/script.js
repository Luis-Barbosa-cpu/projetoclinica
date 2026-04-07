// Seleciona o cabeçalho
const header = document.getElementById('header');

// Fica "ouvindo" a rolagem da página
window.addEventListener('scroll', () => {
    // Se rolou mais de 50 pixels para baixo, adiciona a classe 'scrolled'
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        // Se voltou para o topo, remove a classe
        header.classList.remove('scrolled');
    }
});

// Apenas para você confirmar que o JS está rodando certinho! (Aperte F12 no navegador e veja o Console)
console.log("JavaScript carregado com sucesso! Bem-vindo à Clínica L&L.");