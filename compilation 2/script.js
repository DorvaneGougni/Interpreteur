// ------menu ambu......-------
let menu = document.querySelector(".menu");
let menubar = document.querySelector(".menubar");
menu.onclick = function () {
    menu.classList.toggle("active");
    menubar.classList.toggle("active");
}
function diparaitreMenu() {
    menubar.classList.remove('active');
    menu.classList.remove('active');
}
document.addEventListener('click', (event) => {
    if (!menubar.contains(event.target) && !menu.contains(event.target)) {
        diparaitreMenu();
    }
});
// _____________executeur___________

let iframe = document.querySelector('iframe');
let html = document.querySelector('#html');
let css = document.querySelector('#css');
let js = document.querySelector('#js');
let htmlval, cssval, jsval;
// let htmlc = CodeMirror.fromTextArea(html, {
//     lineNumbers: true,
//     mode: "htmlmixed",
//     theme: "shadowfox",
//     autoCloseBrackets: true,
//     matchBrackets: true,
//     autoCloseTags: true,

//     extraKeys: {
//         "Ctrl-/": "toggleComment"
//     }
// });
// let csss = CodeMirror.fromTextArea(css, {
//     mode: "css",
//     lineNumbers: true,
//     theme: "shadowfox",
//     autoCloseBrackets: true,
//     matchBrackets: true,
//     extraKeys: {
//         "Ctrl-/": "toggleComment"
//     }
// });
// let jss = CodeMirror.fromTextArea(js, {
//     mode: "javascript",
//     lineNumbers: true,
//     theme: "shadowfox",
//     autoCloseBrackets: true,
//     matchBrackets: true,
//     extraKeys: {
//         "Ctrl-/": "toggleComment"
//     }
// });
fract = function () {
    htmlval = html.value;
    cssval = '<style>' + css.value + '</style>';
    jsval = '<script>' + js.value + '<\/script>';
    iframe.srcdoc = htmlval + cssval + jsval;
}
html.addEventListener('input', fract);
css.addEventListener('input', fract);
js.addEventListener('input', fract);
// ----------*********---------
let sauvegarde = document.querySelector('.sauvegarde');
let formulaire = document.querySelector('.formulaire');
let sorti = document.querySelector('.sorti');
let sorti2 = document.querySelector('.sorti2');

sauvegarde.onclick = function () {
    formulaire.style.transform = 'scale(1)';
    formulaire.style.opacity = '1';
    formulaire.style.transition = '2s';
    sort2();
}
function sort() {
    formulaire.style.transform = 'scale(0)';
    formulaire.style.opacity = '0';
    formulaire.style.transition = '2s';
}
sorti.addEventListener('click', () => {
    sort();
})
//----------***********---------
let accueil = document.querySelector('.accueil');
let proje = document.querySelector('.projet');
let ajout = document.querySelector('.ajouter');
let pageAccueil = document.querySelector('.pageAccueil');
let pageProjet = document.querySelector('.pageProjet');
let pageAjout = document.querySelector('.pageAjout');
function sort2() {
    pageProjet.style.transform = 'scale(0)';
    pageProjet.style.opacity = '0';
    pageProjet.style.transition = '2s';
}
sorti2.addEventListener('click', () => {
    sort2();
});
proje.addEventListener('click', () => {
    pageProjet.style.transform = 'scale(1)';
    pageProjet.style.opacity = '1';
    pageProjet.style.transition = '2s';
    diparaitreMenu();
    sort();
});
accueil.addEventListener('click', () => {
    diparaitreMenu()
});
// ajout.addEventListener('click',()=>{
//     pageAccueil.style.display = 'none';
//     pageProjet.style.display = 'none';
//     pageAjout.style.display = 'flex';
// });


// ----------***************--------------
function crateQ (){
        const nom = document.querySelector('#nom').value;
    const nomprojet = document.querySelector('#nomprojet').value;
    const nouveauProjet = {
        id: Date.now(),
        nom: nom,
        nomprojet: nomprojet,
        htmlcode: html.value,
        csscode: css.value,
        jscode: js.value,
        // date: setDate(),
    }
    let listeProjet = JSON.parse(localStorage.getItem('mesProjets')) || [];
    listeProjet.push(nouveauProjet);
    localStorage.setItem('mesProjets', JSON.stringify(listeProjet));
}
let envoie = document.querySelector('.envoie');
let contenerProjet = document.querySelector('.ordonner');
formulaire.addEventListener('submit', (event) => {
    event.preventDefault();
    crateQ ()
    formulaire.submit();
    sort();
    formulaire.reset();
});

// function afficheProjet(){
    let listeProjet = JSON.parse(localStorage.getItem('mesProjets')) || [];
    listeProjet.forEach((projet) => {
        let carte = document.createElement('li');
        carte.className = 'lecture';
        carte.innerHTML = ` <h3>nom du projet: ${projet.nomprojet} </h3>
         <p>date:</p> 
          <p><b>nom de la personne:</b>${projet.nom}</p>
          <button class="ouvrirCode" onclick="ouvrirCode(${projet.id})">Ouvrir le code</button>
          <button class="supprimerCode" onclick="supprimerCode(${projet.id})">Supprimer</button>`;
          contenerProjet.appendChild(carte);
        // gargeList();
    });
// }
function ouvrirCode(id){
    let listeProjet = JSON.parse(localStorage.getItem('mesProjets')) || [];
    let checheprojet = listeProjet.find(p => p.id === id);
    if(checheprojet){
        diparaitreMenu();
        sort();
        sort2();
        html.value = checheprojet.htmlcode;
        css.value = checheprojet.csscode;
        js.value = checheprojet.jscode;
    }
}
function supprimerCode (id){
    let elem = JSON.parse(localStorage.getItem('mesProjets'));
    elem = elem.filter(elem => elem.id !== id)
    localStorage.setItem('mesProjets',JSON.stringify(elem));
}
