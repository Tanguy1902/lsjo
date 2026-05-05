// Étape 1 : On récupère nos éléments HTML grâce à leur id
var boutonBurger = document.getElementById('burger-btn');
var icone = document.getElementById('burger-icon');
var menu = document.getElementById('nav-menu');
var overlay = document.getElementById('nav-overlay');

// Étape 2 : Quand on clique sur le burger, on ouvre ou ferme le menu
boutonBurger.addEventListener('click', function () {
    menu.classList.toggle('active');
    overlay.classList.toggle('active');

    // On change l'icône : ☰ (bars) ↔ ✕ (xmark)
    if (menu.classList.contains('active')) {
        icone.classList.remove('fa-bars');
        icone.classList.add('fa-xmark');
    } else {
        icone.classList.remove('fa-xmark');
        icone.classList.add('fa-bars');
    }
});

// Étape 3 : Quand on clique sur le fond sombre, on ferme le menu
overlay.addEventListener('click', function () {
    menu.classList.remove('active');
    overlay.classList.remove('active');
    icone.classList.remove('fa-xmark');
    icone.classList.add('fa-bars');
});
