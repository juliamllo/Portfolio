var app = document.getElementById("app");
var page = document.body.getAttribute("data-page");
var dossiersProjets = "Projets";

var donnees = {
  accueil: {
    nom: "Julia Mollo",
    metier: "Designer d'espace",
    accroche: "Architecture int&eacute;rieure et sc&eacute;nographie sur la C&ocirc;te d'Azur.",
    a_propos: "Dipl&ocirc;m&eacute;e en design d'espace, je travaille sur des projets d'architecture int&eacute;rieure et de sc&eacute;nographie, du concept aux plans d'ex&eacute;cution.",
    email: "julia.mllo03@gmail.com",
    telephone: "06 22 73 21 41",
    ville: "Monaco",
    instagram: "https://instagram.com/prenomnom",
    behance: "https://behance.net/prenomnom",
    logiciels: ["SketchUp", "D5 Render", "AutoCAD", "Photoshop"],
    projets: ["Louboutin", "Ambassador"]
  },
  projets: {
    Louboutin: {
      titre: "Louboutin",
      discipline: "Sc&eacute;nographie",
      annee: 2026,
      lieu: "Paris, Carreaux du Temple",
      description: "Organiser le d&eacute;fil&eacute; de mode Louboutin pour la nouvelle collection au Carreaux du Temple &agrave; Paris.",
      images: ["hero.jpeg", "plan.jpg", "2.jpeg", "3.jpeg", "coupe.jpg", "elec.jpg"]
    },
    Ambassador: {
      titre: "Ambassador",
      discipline: "Architecture d'int&eacute;rieur",
      annee: 2026,
      lieu: "Menton",
      description: "Am&eacute;nager un appartement de 70m2 pour un couple.",
      images: ["hero.jpeg", "salon.jpg", "realite_salon2.jpeg", "salle_a_manger.jpg", "realite_sejour.jpeg", "cuisine1.jpg", "cuisine2.jpg", "realite_samanger.jpeg", "salle_de_bain.jpg", "realite_sdb.jpeg", "realite_chambre.jpeg"]
    }
  }
};

function texte(valeur) {
  return valeur || "";
}

function image(src, alt) {
  return '<img class="project-image" src="' + src + '" alt="' + alt + '">';
}

function imageHero(src, alt) {
  return '<img class="hero-image" src="' + src + '" alt="' + alt + '">';
}

function joindreInfos(elements) {
  var propres = [];
  var i;

  for (i = 0; i < elements.length; i += 1) {
    if (elements[i]) propres.push(elements[i]);
  }

  return propres.join(" &middot; ");
}

function liensContact(data) {
  var items = [data.email, data.telephone, data.ville, data.instagram, data.behance];
  var html = [];
  var i;
  var item;

  for (i = 0; i < items.length; i += 1) {
    item = items[i];
    if (!item) continue;

    if (item.indexOf("http") === 0) {
      html.push('<a href="' + item + '">' + item + "</a>");
    } else {
      html.push(item);
    }
  }

  return html.join("<br>");
}

function dossierProjetCourant() {
  var chemin = decodeURIComponent(window.location.pathname).replace(/\\/g, "/");
  var morceaux = chemin.split("/");
  var i;

  for (i = morceaux.length - 1; i >= 0; i -= 1) {
    if (morceaux[i] && morceaux[i] !== "index.html") return morceaux[i];
  }

  return "";
}

function afficherAccueil() {
  var accueil = donnees.accueil;
  var projetsHtml = "";
  var i;
  var dossier;
  var projet;
  var principale;

  document.title = texte(accueil.nom);

  for (i = 0; i < accueil.projets.length; i += 1) {
    dossier = accueil.projets[i];
    projet = donnees.projets[dossier];

    if (!projet || !projet.images || !projet.images.length) continue;

    principale = projet.images[0];
    projetsHtml += ''
      + '<div class="project-column">'
      + '  <a class="project-card" href="' + dossiersProjets + '/' + dossier + '/index.html">'
      +      image(dossiersProjets + "/" + dossier + "/" + principale, texte(projet.titre))
      + '    <span class="project-number">0' + (i + 1) + '</span>'
      + '    <h3>' + texte(projet.titre) + '</h3>'
      + '    <p class="meta">' + joindreInfos([projet.discipline, projet.annee, projet.lieu]) + '</p>'
      + '  </a>'
      + '</div>';
  }

  app.innerHTML = ''
    + '<nav class="site-nav">'
    + '  <a class="brand" href="index.html">' + texte(accueil.nom) + '</a>'
    + '  <div class="nav-links">'
    + '    <a href="#projets">Projets</a>'
    + '    <a href="#contact">Contact</a>'
    + '  </div>'
    + '</nav>'
    + '<header class="home-hero">'
    + '  <div class="hero-copy">'
    + '    <p class="eyebrow">' + texte(accueil.metier) + '</p>'
    + '    <h1>' + texte(accueil.nom) + '</h1>'
    + '    <p class="hero-text">' + texte(accueil.accroche) + '</p>'
      + '  </div>'
    + '  <div class="hero-media">'
    +      imageHero(dossiersProjets + '/Ambassador/salon.jpg', 'Appartement Ambassador')
      + '  </div>'
    + '</header>'
    + '<section class="intro-section">'
    + '  <p class="section-label">&Agrave; propos</p>'
    + '  <div>'
    + '    <h2>Des espaces pens&eacute;s comme des lieux de vie.</h2>'
    + '    <p>' + texte(accueil.a_propos) + '</p>'
    + '    <p class="meta">' + accueil.logiciels.join(" &middot; ") + '</p>'
    + '  </div>'
    + '</section>'
    + '<section id="projets" class="projects-section">'
    + '  <div class="section-heading">'
    + '    <p class="section-label">Portfolio</p>'
    + '    <h2>Projets s&eacute;lectionn&eacute;s</h2>'
    + '  </div>'
    + '  <div class="project-grid">' + projetsHtml + '</div>'
    + '</section>'
    + '<footer id="contact" class="site-footer">'
    + '  <div>'
    + '    <p class="section-label">Contact</p>'
    + '    <h2>Parlons de votre prochain espace.</h2>'
    + '  </div>'
    + '  <div class="footer-contact">' + liensContact(accueil) + '</div>'
    + '</footer>';
}

function afficherProjet() {
  var dossier = dossierProjetCourant();
  var projet = donnees.projets[dossier];
  var imagesHtml = "";
  var i;
  var nom;

  if (!projet) {
    app.innerHTML = '<div class="bloc p-4">Projet introuvable.</div>';
    return;
  }

  document.title = texte(projet.titre);

  for (i = 0; i < projet.images.length; i += 1) {
    nom = projet.images[i];
    imagesHtml += ''
      + '<div class="gallery-item">'
      +   image(nom, texte(projet.titre))
      + '</div>';
  }

  app.innerHTML = ''
    + '<nav class="site-nav">'
    + '  <a class="brand" href="../../index.html">Julia Mollo</a>'
    + '  <div class="nav-links"><a href="../../index.html">Portfolio</a></div>'
    + '</nav>'
    + '<header class="project-hero">'
    + '  <div class="project-hero-copy">'
    + '    <p class="eyebrow">' + joindreInfos([projet.discipline, projet.annee, projet.lieu]) + '</p>'
    + '    <h1>' + texte(projet.titre) + '</h1>'
    + '    <p class="hero-text">' + texte(projet.description) + '</p>'
    + '  </div>'
    + '  <div class="project-hero-media">'
    +      imageHero(projet.images[0], texte(projet.titre))
    + '  </div>'
    + '</header>'
    + '<section class="projects-section">'
    + '  <div class="section-heading">'
    + '    <p class="section-label">Galerie</p>'
    + '    <h2>D&eacute;tails du projet</h2>'
    + '  </div>'
    + '  <div class="gallery-grid">' + imagesHtml + '</div>'
    + '</section>';
}

try {
  if (!app) throw new Error("Element #app introuvable");
  if (page === "project") {
    afficherProjet();
  } else {
    afficherAccueil();
  }
} catch (erreur) {
  if (app) {
    app.innerHTML = '<div class="bloc p-4">Erreur JavaScript : ' + texte(erreur.message) + '</div>';
  }
}
