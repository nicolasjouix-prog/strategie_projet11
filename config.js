/* ==========================================================================
   CONFIGURATION DU SITE
   C'est le seul fichier à modifier pour personnaliser le contenu.
   - Les textes sont affichés tels quels (pas de HTML).
   - Un champ laissé vide ("") est simplement masqué.
   ========================================================================== */
window.SITE_CONFIG = {
  /* ---- Toi ---- */
  nom: "Nicolas JOUIX",
  logo: "images/logo.png",
  role: "Testeur logiciel · QA",
  liens: {
    portfolio: "https://nicolasjouix-prog.github.io/projet_12_portfolio/",
    github: "https://github.com/nicolasjouix-prog",
    linkedin: "https://www.linkedin.com/in/nicolas-jouix-635951310",
    email: "nicolasjouix@hotmail.fr",
  },

  /* ---- Apparence ---- */
  theme: {
    accent: "#24527a", // couleur d'accent (mode clair)
    accentDark: "#8fb9e3", // couleur d'accent (mode sombre)
  },

  /* ---- Le projet ---- */
  projet: {
    titre:
      "Concevoir la stratégie de test d'une application de gestion financière",
    surtitre: "Projet de formation · Test logiciel",
    accroche:
      "Mise en situation : consultant en test dans l'équipe agile de PayForge, " +
      "j'ai préparé la recette d'une application de gestion financière pour particuliers, " +
      "de l'analyse des spécifications au cahier de recette.",
    periode: "De Mai à Décembre 2026",
    note:
      "Cas d'étude réalisé dans le cadre d'une formation. " +
      "PayForge, TOMSEN et les personnes citées sont fictifs.",

    /* Chiffres clés (4 recommandés) */
    chiffres: [
      {
        valeur: "10",
        libelle: "exigences analysées et classées par criticité",
      },
      { valeur: "43", libelle: "questions posées à l'équipe projet" },
      { valeur: "34", libelle: "scénarios de test, plus 5 de non-régression" },
      { valeur: "42", libelle: "cas de test rédigés, organisés par sprint" },
    ],

    /* Contexte de la mission */
    contexte: {
      titre: "La mission",
      texte:
        "L'équipe développe TOMSEN, une application qui permet à des particuliers de suivre " +
        "leurs comptes bancaires, leurs transactions et leurs dépenses. Ma mission : définir " +
        "la stratégie de test à mettre en œuvre avant la mise en production, livrée dans " +
        "quatre mois et répartie en six sprints.",
      contraintes: [
        "100 % de réussite attendu sur les fonctionnalités critiques, 85 % sur les majeures et mineures.",
        "Aucun historique de tests : tout le patrimoine de tests est à construire.",
        "Une campagne de non-régression en fin d'exécution, car une autre équipe ajoute une fonctionnalité à l'application.",
        "Des tests qui dépendent de services externes (banque, sécurité) et d'appareils variés.",
      ],
    },
  },

  /* ---- Ce que j'ai réalisé ---- */
  realisations: [
    {
      titre: "Revue d'exigences",
      resume:
        "Analyse des spécifications fonctionnelles pour repérer les manques, les incohérences " +
        "et les ambiguïtés avant le début des développements.",
      points: [
        "43 questions référencées à l'exigence concernée, priorisées par criticité (7 critiques, 28 majeures, 8 mineures).",
        "Anomalies relevées : champ prénom défini comme numérique, format de date incohérent, appel de service en http au lieu de https, identifiants transmis dans l'URL, stockage en base non précisé.",
        "Liste des 10 exigences à tester, avec leur typologie et leur criticité, base de la priorisation des tests.",
      ],
      document: "revue",
    },
    {
      titre: "Stratégie de test",
      resume:
        "Document de cadrage qui décrit quoi tester, comment, avec quels moyens et à quel moment.",
      points: [
        "34 scénarios de test (nom, objectif, exigence, actions) et 5 scénarios de non-régression sur les fonctionnalités critiques.",
        "Choix des méthodes de test justifié exigence par exigence : fonctionnel manuel, exploratoire, automatisation ciblée pour la non-régression.",
        "Ressources identifiées : outils, données de test, environnement et appareils.",
        "Planning des phases de test sur les six sprints (diagramme de Gantt) et préconisations sur les risques : planning, équipe tierce, services externes.",
      ],
      document: "strategie",
    },
    {
      titre: "Cahier de recette",
      resume:
        "Le catalogue des tests à exécuter, prêt à être joué par un testeur.",
      points: [
        "42 cas de test avec étapes détaillées et résultats attendus.",
        "Traçabilité complète : chacune des 10 exigences est couverte, chaque cas de test est rattaché à une exigence.",
        "Cas de test assemblés en scénarios, rangés par sprint, avec leur criticité.",
      ],
      document: "cahier",
    },
  ],

  /* ---- Documents (fichiers à placer dans le dossier documents/) ---- */
  documents: [
    {
      id: "revue",
      titre: "Revue d'exigences",
      description:
        "Questions posées à l'équipe projet et liste des exigences à tester avec leur criticité.",
      format: "XLSX",
      apercu: "apercu/revue.html",
      fichier: "documents/revue-dexigence-p11.xlsx",
    },
    {
      id: "strategie",
      titre: "Stratégie de test",
      description:
        "Scénarios, non-régression, méthodes, ressources, planning et préconisations.",
      format: "DOCX · PDF",
      apercu: "documents/strategie-de-test-p11.pdf",
      fichier: "documents/strategie-de-test-p11.docx",
    },
    {
      id: "cahier",
      titre: "Cahier de recette",
      description:
        "Exigences, cas de test détaillés et scénarios organisés par sprint.",
      format: "XLSX",
      apercu: "apercu/cahier.html",
      fichier: "documents/cahier-de-recette-p11.xlsx",
    },
  ],
  tousLesDocuments: "documents/livrables-tomsen.zip", // "" pour masquer le bouton

  /* ---- Méthodes et outils ---- */
  competences: [
    "Analyse d'exigences",
    "Conception de scénarios de test",
    "Rédaction de cas de test",
    "Tests fonctionnels",
    "Tests exploratoires",
    "Non-régression",
    "Planification de campagne de tests",
    "Gestion de la criticité et des risques",
  ],
  outils: [
    "Excel",
    "Word",
    "Cypress",
    "Client API",
    "Outils de développement du navigateur",
    "Mocks API (service bancaire)",
  ],
};
