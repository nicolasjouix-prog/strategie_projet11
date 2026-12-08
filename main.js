// Ce fichier lit donnees.json puis remplit la page.
// Chaque partie de la page a sa propre fonction.

// Petite fonction utile : écrit un texte dans l'élément qui a cet id.
function ecrire(id, texte) {
  document.getElementById(id).textContent = texte;
}

// ----- En-tête : logo, nom et lien portfolio -----
function afficherEntete(donnees) {
  ecrire("nom", donnees.nom);
  document.getElementById("logo").src = donnees.logo;
  document.getElementById("lien-portfolio").href = donnees.liens.portfolio;
}

// ----- Présentation du projet et chiffres clés -----
function afficherProjet(donnees) {
  const projet = donnees.projet;
  ecrire("surtitre", projet.surtitre);
  ecrire("titre", projet.titre);
  ecrire("accroche", projet.accroche);
  ecrire("meta", donnees.role + " · " + projet.periode);

  let html = "";
  for (const chiffre of projet.chiffres) {
    html += `<li><strong>${chiffre.valeur}</strong><span>${chiffre.libelle}</span></li>`;
  }
  document.getElementById("chiffres").innerHTML = html;
}

// ----- Contexte de la mission -----
function afficherContexte(contexte) {
  ecrire("contexte-titre", contexte.titre);
  ecrire("contexte-texte", contexte.texte);

  let html = "";
  for (const contrainte of contexte.contraintes) {
    html += `<li>${contrainte}</li>`;
  }
  document.getElementById("contraintes").innerHTML = html;
}

// ----- Réalisations (3 blocs) -----
function afficherRealisations(realisations, documents) {
  let html = "";
  realisations.forEach(function (realisation, index) {
    // On retrouve le document lié pour récupérer l'adresse de son aperçu
    const doc = documents.find(function (d) {
      return d.id === realisation.document;
    });

    let points = "";
    for (const point of realisation.points) {
      points += `<li>${point}</li>`;
    }

    html += `
      <article class="work">
        <div class="n">0${index + 1}</div>
        <div>
          <h3>${realisation.titre}</h3>
          <p>${realisation.resume}</p>
          <ul>${points}</ul>
          <a class="more" href="${doc.apercu}">Voir le document →</a>
        </div>
      </article>`;
  });
  document.getElementById("liste-realisations").innerHTML = html;
}

// ----- Livrables : boutons Consulter / Télécharger -----
function afficherDocuments(documents, adresseZip) {
  let html = "";
  for (const doc of documents) {
    // Un PDF s'ouvre dans un nouvel onglet
    let cible = "";
    if (doc.apercu.endsWith(".pdf")) {
      cible = 'target="_blank"';
    }
    html += `
      <li class="doc">
        <div>
          <h3>${doc.titre} <span class="tag">${doc.format}</span></h3>
          <p>${doc.description}</p>
        </div>
        <div class="actions">
          <a class="btn" href="${doc.apercu}" ${cible}>Consulter</a>
          <a class="btn btn--ghost" href="${doc.fichier}" download>Télécharger</a>
        </div>
      </li>`;
  }
  document.getElementById("liste-documents").innerHTML = html;
  document.getElementById("lien-zip").href = adresseZip;
}

// ----- Compétences et outils (même présentation : une liste de mots) -----
function remplirListe(id, mots) {
  let html = "";
  for (const mot of mots) {
    html += `<li>${mot}</li>`;
  }
  document.getElementById(id).innerHTML = html;
}

// ----- Pied de page : nom, icônes et note -----
function creerIcone(adresse, image, nom) {
  return `<a href="${adresse}" title="${nom}" aria-label="${nom}"><img class="icon" src="${image}" alt="" /></a>`;
}

function afficherPied(donnees) {
  ecrire("pied-nom", donnees.nom + " · " + donnees.role);
  ecrire("note", donnees.projet.note);

  const liens = donnees.liens;
  document.getElementById("liens").innerHTML =
    creerIcone(liens.github, "images/github.svg", "GitHub") +
    creerIcone(liens.linkedin, "images/linkedin.svg", "LinkedIn") +
    creerIcone("mailto:" + liens.email, "images/mail.svg", "E-mail");
}

// ----- Démarrage : on charge les données puis on appelle chaque fonction -----
async function demarrer() {
  const reponse = await fetch("donnees.json");
  const donnees = await reponse.json();

  afficherEntete(donnees);
  afficherProjet(donnees);
  afficherContexte(donnees.projet.contexte);
  afficherRealisations(donnees.realisations, donnees.documents);
  afficherDocuments(donnees.documents, donnees.tousLesDocuments);
  remplirListe("competences", donnees.competences);
  remplirListe("liste-outils", donnees.outils);
  afficherPied(donnees);
}

demarrer();
