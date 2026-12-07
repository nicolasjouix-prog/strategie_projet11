/* Affiche le contenu de config.js dans la page. Aucune dépendance. */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var doc = document;

  /* ---------- utilitaires ---------- */
  function el(tag, attrs, children) {
    var n = doc.createElement(tag);
    if (attrs)
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") n.className = v;
        else if (k === "text") n.textContent = v;
        else n.setAttribute(k, v);
      });
    (children || []).forEach(function (c) {
      if (c) n.appendChild(typeof c === "string" ? doc.createTextNode(c) : c);
    });
    return n;
  }
  function safeUrl(u) {
    // n'accepte que http(s), mailto et chemins relatifs
    if (!u) return "";
    return /^(https?:|mailto:|\.{0,2}\/|[a-z0-9_\-\/]+\.[a-z0-9]+)/i.test(u) &&
      !/^\s*javascript:/i.test(u)
      ? u
      : "";
  }
  function ink(hex) {
    // texte lisible sur la couleur d'accent
    var m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
    if (!m) return null;
    var n = parseInt(m[1], 16),
      r = (n >> 16) & 255,
      g = (n >> 8) & 255,
      b = n & 255;
    return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#101418" : "#ffffff";
  }

  /* ---------- thème (couleur d'accent) : appliqué à toutes les pages ---------- */
  function applyTheme() {
    var t = C.theme || {},
      mq = window.matchMedia
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;
    var color = mq && mq.matches && t.accentDark ? t.accentDark : t.accent;
    if (!color) return;
    var root = doc.documentElement.style;
    root.setProperty("--accent", color);
    var i = ink(color);
    if (i) root.setProperty("--accent-ink", i);
    root.setProperty(
      "--accent-soft",
      "color-mix(in srgb, " + color + " 12%, var(--bg))",
    );
  }
  applyTheme();
  if (window.matchMedia) {
    var mql = window.matchMedia("(prefers-color-scheme: dark)");
    if (mql.addEventListener) mql.addEventListener("change", applyTheme);
  }

  var app = doc.getElementById("app");
  if (!app) return; // page d'aperçu : on s'arrête au thème

  var P = C.projet || {},
    L = C.liens || {};
  var docsById = {};
  (C.documents || []).forEach(function (d) {
    docsById[d.id] = d;
  });

  doc.title =
    (P.titre
      ? P.titre.split(":")[0].trim() + " · Stratégie de test"
      : "Portfolio") +
    (C.nom && C.nom !== "Votre Nom" ? " | " + C.nom : " | Portfolio");

  /* ---------- en-tête ---------- */
  var nav = el("nav", { class: "nav", "aria-label": "Sections" }, [
    el("a", { href: "#contexte", text: "Contexte" }),
    el("a", { href: "#realisations", text: "Réalisations" }),
    el("a", { href: "#livrables", text: "Livrables" }),
    el("a", { href: "#outils", class: "opt", text: "Outils" }),
    safeUrl(L.portfolio)
      ? el("a", {
          href: safeUrl(L.portfolio),
          class: "opt",
          text: "Portfolio ↗",
        })
      : null,
  ]);
  var header = el("header", { class: "site-header" }, [
    el("div", { class: "wrap" }, [
      el("a", { class: "brand", href: "#top" }, [
        safeUrl(C.logo)
          ? el("img", { class: "logo", src: safeUrl(C.logo), alt: "" })
          : null,
        C.nom || "Portfolio",
      ]),
      nav,
    ]),
  ]);

  /* ---------- hero ---------- */
  var facts = (P.chiffres || []).map(function (f) {
    return el("li", null, [
      el("strong", { text: f.valeur }),
      el("span", { text: f.libelle }),
    ]);
  });
  var cta = el("div", { class: "cta" }, [
    el("a", {
      class: "btn",
      href: "#livrables",
      text: "Consulter les livrables",
    }),
    el("a", {
      class: "btn btn--ghost",
      href: "#realisations",
      text: "Ce que j'ai réalisé",
    }),
  ]);
  var meta = [C.role, P.periode].filter(Boolean).join(" · ");
  var hero = el("div", { class: "hero wrap", id: "top" }, [
    P.surtitre ? el("p", { class: "eyebrow", text: P.surtitre }) : null,
    el("h1", { text: P.titre || "Titre du projet" }),
    P.accroche ? el("p", { class: "lede", text: P.accroche }) : null,
    meta ? el("p", { class: "meta", text: meta }) : null,
    safeUrl(P.image)
      ? el("img", {
          class: "banner",
          src: safeUrl(P.image),
          alt: P.imageAlt || "",
        })
      : null,
    facts.length
      ? el("ul", { class: "facts", "aria-label": "Chiffres clés" }, facts)
      : null,
    cta,
  ]);

  /* ---------- contexte ---------- */
  var ctx = P.contexte || {};
  var contexte = el("section", { id: "contexte" }, [
    el("div", { class: "wrap" }, [
      el("p", { class: "label", text: "01 · Contexte" }),
      el("h2", { text: ctx.titre || "Le contexte" }),
      ctx.texte ? el("p", { class: "prose", text: ctx.texte }) : null,
      ctx.contraintes && ctx.contraintes.length
        ? el(
            "ul",
            { class: "rules" },
            ctx.contraintes.map(function (t) {
              return el("li", { text: t });
            }),
          )
        : null,
    ]),
  ]);

  /* ---------- réalisations ---------- */
  var works = (C.realisations || []).map(function (r, i) {
    var d = docsById[r.document];
    var href = d ? safeUrl(d.apercu) : "";
    return el("article", { class: "work" }, [
      el("div", {
        class: "n",
        "aria-hidden": "true",
        text: String(i + 1).padStart(2, "0"),
      }),
      el("div", null, [
        el("h3", { text: r.titre }),
        r.resume ? el("p", { text: r.resume }) : null,
        r.points && r.points.length
          ? el(
              "ul",
              null,
              r.points.map(function (t) {
                return el("li", { text: t });
              }),
            )
          : null,
        href
          ? el("a", { class: "more", href: href, text: "Voir le document →" })
          : null,
      ]),
    ]);
  });
  var realisations = el("section", { id: "realisations" }, [
    el(
      "div",
      { class: "wrap" },
      [
        el("p", { class: "label", text: "02 · Réalisations" }),
        el("h2", { text: "Ce que j'ai réalisé" }),
      ].concat(works),
    ),
  ]);

  /* ---------- livrables ---------- */
  var items = (C.documents || []).map(function (d) {
    var ap = safeUrl(d.apercu),
      dl = safeUrl(d.fichier);
    return el("li", { class: "doc" }, [
      el("div", null, [
        el("h3", null, [
          d.titre,
          d.format ? el("span", { class: "tag", text: d.format }) : null,
        ]),
        d.description ? el("p", { text: d.description }) : null,
      ]),
      el("div", { class: "actions" }, [
        ap
          ? el("a", {
              class: "btn",
              href: ap,
              target: /\.pdf$/i.test(ap) ? "_blank" : null,
              rel: /\.pdf$/i.test(ap) ? "noopener" : null,
              text: "Consulter",
            })
          : null,
        dl
          ? el("a", {
              class: "btn btn--ghost",
              href: dl,
              download: "",
              text: "Télécharger",
            })
          : null,
      ]),
    ]);
  });
  var allUrl = safeUrl(C.tousLesDocuments);
  var livrables = el("section", { id: "livrables" }, [
    el("div", { class: "wrap" }, [
      el("p", { class: "label", text: "03 · Livrables" }),
      el("h2", { text: "Consulter les documents" }),
      el("p", {
        class: "prose",
        text: "Chaque document se consulte en ligne et se télécharge dans son format d'origine.",
      }),
      el("ul", { class: "docs" }, items),
      allUrl
        ? el("p", { class: "docs-all" }, [
            el("a", {
              href: allUrl,
              download: "",
              text: "Télécharger tous les documents (zip)",
            }),
          ])
        : null,
    ]),
  ]);

  /* ---------- outils ---------- */
  function chips(list) {
    return el(
      "ul",
      { class: "chips" },
      list.map(function (t) {
        return el("li", { text: t });
      }),
    );
  }
  var outils =
    (C.competences && C.competences.length) || (C.outils && C.outils.length)
      ? el("section", { id: "outils" }, [
          el("div", { class: "wrap" }, [
            el("p", { class: "label", text: "04 · Méthodes et outils" }),
            el("h2", { text: "Compétences mobilisées" }),
            el("div", { class: "cols" }, [
              C.competences && C.competences.length
                ? el("div", null, [
                    el("h3", { text: "Méthodes" }),
                    chips(C.competences),
                  ])
                : null,
              C.outils && C.outils.length
                ? el("div", null, [
                    el("h3", { text: "Outils" }),
                    chips(C.outils),
                  ])
                : null,
            ]),
          ]),
        ])
      : null;

  /* ---------- pied de page ---------- */
  var links = [];
  function iconLink(href, icon, label) {
    return el("a", { href: href, "aria-label": label, title: label }, [
      el("img", { class: "icon", src: icon, alt: "" }),
    ]);
  }
  if (safeUrl(L.github))
    links.push(iconLink(safeUrl(L.github), "images/github.svg", "GitHub"));
  if (safeUrl(L.linkedin))
    links.push(
      iconLink(safeUrl(L.linkedin), "images/linkedin.svg", "LinkedIn"),
    );
  if (L.email)
    links.push(iconLink("mailto:" + L.mail, "images/mail.svg", "E-mail"));
  var footer = el("footer", { class: "site-footer" }, [
    el("div", { class: "wrap" }, [
      el("div", { class: "row" }, [
        el("span", { text: [C.nom, C.role].filter(Boolean).join(" · ") }),
        links.length ? el("div", { class: "links" }, links) : null,
      ]),
      P.note ? el("p", { class: "note", text: P.note }) : null,
    ]),
  ]);

  /* ---------- assemblage ---------- */
  app.textContent = "";
  var main = el("main", { id: "contenu" }, [
    hero,
    contexte,
    realisations,
    livrables,
    outils,
  ]);
  [header, main, footer].forEach(function (n) {
    app.appendChild(n);
  });
})();
