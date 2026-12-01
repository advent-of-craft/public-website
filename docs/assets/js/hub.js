// Advent of Craft hub: English / French and the 2026 story modal.
// The page is written in English. French comes from the table below, keyed by data-i18n (text) and
// data-i18n-alt / data-i18n-aria-label (attributes). The choice shares its key with the 2026 site, so it carries over.
(function () {
  "use strict";

  var FR = {
    skip: "Aller au contenu",
    nav_label: "Navigation principale",
    brand_label: "Accueil Advent of Craft",
    nav_new: "[nouveau]",
    nav_calendars: "Calendriers",
    nav_community: "Communauté",
    nav_discord: "Discord",
    discord_join: "Rejoindre le Discord",
    discord_sub: "→ Crafters, indices et actualités",
    hero_alt: "Xmas Town la nuit : les trois organisateurs arrivent sur un tandem à hélice, les elfes en grève brandissent leurs pancartes, et le Père Noël attend devant son atelier, entouré de gardes casse-noisettes.",
    hero_eyebrow: "1–24 décembre · un exercice de craft par jour",
    tagline: "Noël ne se réparera pas tout seul",
    hero_text: "La moitié de l’équipe d’ingénierie du Père Noël est partie et les systèmes de Xmas Town lâchent. Le Père Noël et Alberon appellent les crafters du monde entier.",
    read_story: "Lire l’histoire",
    enter_town: "Entrer dans Xmas Town",
    tiles_title: "Vue d’ensemble",
    tiles_intro: "La saison en cours, les éditions précédentes et les événements de la communauté.",
    dates: "1–24 décembre",
    tile_2026: "La quatrième édition. Xmas Town tombe en morceaux : aidez le Père Noël et Alberon à la réparer, un exercice de craft par jour.",
    tile_cm: "Saison 1 : interviews, débats et live coding, de mai jusqu’à l’Avent.",
    tile_2025_title: "Calendrier de l’Avent 2025",
    tile_2025: "Édition Time Loop : 25 jours de défis de software crafting.",
    tile_2024_title: "Calendrier de l’Avent 2024",
    tile_2024: "Vous aidez le Père Noël à sauver Noël. Édition calendrier web, exercices sur GitHub.",
    tile_scb: "Un cahier de vacances pour les pratiques craft.",
    tile_2023_title: "Calendrier de l’Avent 2023",
    tile_2023: "La toute première édition de l’Advent of Craft. Exercices disponibles sur GitHub.",
    tile_ws_tag: "Sur demande",
    tile_ws_title: "Ateliers et conférences",
    tile_ws: "Contactez l’équipe pour organiser une session avec votre communauté.",
    com_eyebrow: "De meilleurs crafters, ensemble",
    com_title: "Une communauté pour la pratique délibérée",
    com_text: "Advent of Craft réunit des développeurs, des tech leads et des coachs qui veulent progresser par les exercices, le feedback et l’apprentissage partagé.",
    team_label: "L’équipe Advent of Craft",
    discord_preview_label: "Rejoindre le Discord Advent of Craft",
    discord_preview_alt: "Conversations en cours sur le Discord Advent of Craft",

    claim_1: "Un défi par jour",
    claim_2: "Tout décembre",
    claim_3: "Apprendre avec la communauté",
    story_title: "L’histoire",
    story_call: "Aidez le Père Noël à sauver Noël.",
    story_1: "À quelques semaines de Noël, il est seul, abandonné par la moitié de son équipe d’ingénierie, qui a mal utilisé l’IA. Il a besoin des meilleurs crafters pour réparer les systèmes et l’approvisionnement en eau qui faiblit.",
    story_2: "Alberon est le nouveau directeur technique, un vieil ami du Père Noël et un bâtisseur de forteresses. Il se méfie de l’IA et a sa propre façon de travailler.",
    story_3: "Rejoignez-le, avec Alberon, pour stabiliser les systèmes et redessiner l’avenir de Xmas Town. Votre mission : sauver Noël une fois de plus, à la façon craft.",
    cast_santa: "Le Père Noël",
    cast_santa_role: "Seul à quelques semaines de Noël. Il appelle les crafters du monde entier.",
    cast_alberon_role: "L’elfe de la légende, devenu le nouveau CTO. Bâtit des forteresses, se méfie de l’IA.",
    how_title: "Comment ça marche",
    how_1: "Un défi par jour, 40 minutes au plus, dans la stack de votre choix.",
    how_2: "Certains jours vous travaillez avec une IA, d’autres sans. L’énoncé vous le dit.",
    how_3: "La solution et son pas à pas arrivent le lendemain.",
    crew_title: "L’équipe",
    hub_discord: "Rejoindre la communauté",
    hub_linkedin: "Suivre l’actualité",
    close: "Fermer"
  };

  var KEY = "aoc26.lang";
  var ATTRS = ["alt", "aria-label"];

  // Remember the English of every translatable text and attribute, read from the page itself.
  var texts = [].map.call(document.querySelectorAll("[data-i18n]"), function (node) {
    return { node: node, key: node.dataset.i18n, en: node.textContent };
  });
  var attrs = [];
  ATTRS.forEach(function (name) {
    document.querySelectorAll("[data-i18n-" + name + "]").forEach(function (node) {
      attrs.push({ node: node, name: name, key: node.getAttribute("data-i18n-" + name), en: node.getAttribute(name) });
    });
  });

  function stored() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
  }

  function browserLang() {
    var first = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    return first.indexOf("fr") === 0 ? "fr" : "en";
  }

  function setLang(lang, remember) {
    var fr = lang === "fr";
    texts.forEach(function (t) { t.node.textContent = fr && FR[t.key] ? FR[t.key] : t.en; });
    attrs.forEach(function (a) { a.node.setAttribute(a.name, fr && FR[a.key] ? FR[a.key] : a.en); });
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
    if (remember) {
      try { localStorage.setItem(KEY, JSON.stringify(lang)); } catch (e) { /* private mode: the choice lasts this visit */ }
    }
  }

  var saved = stored();
  setLang(saved === "fr" || saved === "en" ? saved : browserLang(), false);

  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.addEventListener("click", function () { setLang(button.dataset.lang, true); });
  });

  // Modals: any [data-modal="<dialog id>"] opens that dialog. Only one is open at a time.
  function openModal(id) {
    var dialog = document.getElementById(id);
    if (!dialog || !dialog.showModal) return false;
    document.querySelectorAll("dialog[open]").forEach(function (other) { other.close(); });
    dialog.showModal();
    dialog.focus();
    dialog.scrollTop = 0;
    return true;
  }

  document.querySelectorAll("[data-modal]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (openModal(link.dataset.modal)) event.preventDefault();
    });
  });

  document.querySelectorAll("dialog").forEach(function (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  });

  // Links from posts: adventofcraft.com/#story opens the story. #day0 led to Alberon's door before 1 December:
  // the calendar is open to everyone now, so it goes straight there.
  if (location.hash === "#day0") location.replace("2026/");
  else if (location.hash === "#story" || location.hash === "#story-2026") openModal("story-2026");
})();
