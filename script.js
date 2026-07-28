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
let htmlc = CodeMirror.fromTextArea(html, {
    lineNumbers: true,
    mode: "htmlmixed",
    theme: "shadowfox",
    autoCloseBrackets: true,
    matchBrackets: true,
    autoCloseTags: true,

    extraKeys: {
        "Ctrl-/": "toggleComment"
    }
});
let csss = CodeMirror.fromTextArea(css, {
    mode: "css",
    lineNumbers: true,
    theme: "shadowfox",
    autoCloseBrackets: true,
    matchBrackets: true,
    extraKeys: {
        "Ctrl-/": "toggleComment"
    }
});
let jss = CodeMirror.fromTextArea(js, {
    mode: "javascript",
    lineNumbers: true,
    theme: "shadowfox",
    autoCloseBrackets: true,
    matchBrackets: true,
    extraKeys: {
        "Ctrl-/": "toggleComment"
    }
});
function executeur() {
    htmlval = htmlc.getValue();
    cssval = '<style>' + csss.getValue() + '</style>';
    jsval = '<script>' + jss.getValue() + '</script>';
    iframe.srcdoc = htmlval + cssval + jsval;
}
htmlc.on('change', () => { executeur() });
csss.on('change', () => { executeur() });
jss.on('change', () => { executeur() });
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
    formulaire.reset();
}
sorti2.addEventListener('click', () => {
    sort2();
    // formulaire.reset();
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
let envoie = document.querySelector('.envoie');
let contenerProjet = document.querySelector('.ordonner');
function creationProjet() {
    const nom = document.querySelector('#nom').value;
    const nomprojet = document.querySelector('#nomprojet').value;
    let mtn = new Date();
    let date = new Date();
    const nouveauProjet = {
        id: Date.now(),
        nom: nom,
        nomprojet: nomprojet,
        htmlcode: htmlc.getValue(),
        csscode: csss.getValue(),
        jscode: jss.getValue(),
        date: date.getDate()+"/"+(mtn.getMonth()+1)+"/"+date.getFullYear(),
    }
    let listeProjet = JSON.parse(localStorage.getItem('mesProjetss')) || [];
    listeProjet.push(nouveauProjet);
    localStorage.setItem('mesProjetss', JSON.stringify(listeProjet));
}
// --------********************
formulaire.addEventListener('submit', (event) => {
    event.preventDefault();
    if (htmlc.getValue() == '' && csss.getValue() == '' && jss.getValue() == '') {
        messageErreur();
    } else {
        creationProjet();
        // formulaire.submit();
        sort();
        formulaire.reset();
    }
    afficheProjet();

});
// ----------****************-----------
function afficheProjet() {
    let listeProjet = JSON.parse(localStorage.getItem('mesProjetss')) || [];
    contenerProjet.innerHTML = '';
    listeProjet.forEach((projet) => {
        let carte = document.createElement('li');
        carte.className = 'lecture';
        carte.innerHTML = ` <h3>nom du projet: ${projet.nomprojet} </h3>
         <p>date: ${projet.date}</p> 
          <p><b>nom de la personne:</b>${projet.nom}</p>
          <button class="ouvrirCode" onclick="ouvrirCode(${projet.id})">Ouvrir le code</button>
          <button class="supprimerCode" onclick="supprimerCode(${projet.id})">Supprimer</button>`;
        contenerProjet.appendChild(carte);
    });
    
}
// -------------*************---------
function ouvrirCode(id) {
    let listeProjet = JSON.parse(localStorage.getItem('mesProjetss')) || [];
    let checheprojet = listeProjet.find(p => p.id === id);
    if (checheprojet) {
        diparaitreMenu();
        sort();
        sort2();
        htmlc.setValue(checheprojet.htmlcode);
        csss.setValue(checheprojet.csscode);
        jss.setValue(checheprojet.jscode);
        executeur();
    }
}
// -----------***********------------
function supprimerCode(id) {
    let elem = JSON.parse(localStorage.getItem('mesProjetss'));
    elem = elem.filter(elem => elem.id !== id)
    localStorage.setItem('mesProjetss', JSON.stringify(elem));
    afficheProjet();

}
// -------*********-----------
function messageErreur() {
    let erreur = document.createElement('p');
    erreur.className = 'erreur';
    erreur.textContent = 'erreur vous dever ecrire au moins un code dans le navigateur';
    erreur.style.transition = '1s';
    erreur.style.opacity = '1';
    erreur.style.top = '0';
    setTimeout(() => { 
        erreur.style.top = '-100px';
    }, 5000);
}
let h11 = document.querySelector('.h1');
// window.addEventListener('load', () => {
//     if (localStorage.length === '0') {
//         h11.textContent = 'Aucun Projet pour le moment';
//     } else {
//         afficheProjet();
//     }
// });
afficheProjet();
