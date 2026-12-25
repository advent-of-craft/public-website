"use strict";

const I18N = {
  en: {
    tagline: "Xmas won’t fix itself",
    claim_1: "One challenge daily",
    claim_2: "All December",
    claim_3: "Learn with the community",
    skip: "Skip to content",
    done: "done",
    sys_restored: "restored",
    sys_progress: "in progress",
    sys_pending: "not restored yet",
    sys_hidden: "System not revealed yet",
    water_level: "Water level",
    load_error: "Could not load the calendar. Reload the page, or try again in a minute.",
    calendar: "Calendar",
    you_are_here: "You are here",
    journey: "My journey",
    systems_restored: "Systems restored",
    today: "Challenge of the day",
    open_brief: "Go to the challenge on GitHub",
    about: "About this challenge",
    close: "Close",
    peek: "A quick look at the system",
    peek_lines: "lines",
    stack: "Stack",
    peek_full: "Full file on GitHub",
    category: "Category",
    categories: "Categories",
    system: "System impacted",
    open_solution: "Solution",
    mark_done: "Mark as done",
    unmark_done: "Undo",
    none_yet: "The first challenge is coming. Check back in December.",
    here_next: "Next goal:",
    here_empty: "Pick a challenge above to get started.",
    here_all: "You have done every challenge released so far.",
    journey_empty: "Nothing yet. Mark a challenge as done and what you learned lands here. Private, saved in this browser only.",
    caption: (r, n) => `The team has restored ${r} of ${n} systems.`,
    day: "Day",
    locked: "Soon",
    admin_banner: "Admin mode: unreleased days are shown and links point to the admin repository. Add ?admin=0 to leave.",
    story_title: "The story",
    story_call: "Help Santa save Xmas.",
    story_1: "A few weeks before Christmas he is alone, left by half of his engineering team who misused AI. He needs the best crafters to fix the systems and the failing water supply.",
    story_2: "Alberon is the new CTO, an old friend of Santa and a builder of fortresses. He does not trust AI and has his own way of working.",
    story_3: "Join him and Alberon to stabilise the systems and reshape the future of Xmas Town. Your mission: save Xmas once again, the craft way.",
    story_more: "Read more",
    cast_santa: "Santa",
    cast_santa_role: "Alone a few weeks before Christmas. Calling on crafters worldwide.",
    cast_alberon: "Alberon",
    cast_alberon_role: "The elf of the legend, now the new CTO. Builds fortresses, does not trust AI.",
    hub_discord: "Join the community",
    hub_linkedin: "Follow the news",
    holding_title: "Back soon",
    holding_lead: "Xmas Town is under repair.",
    holding_more: "The Advent of Craft calendar opens in December. Join the community to hear about it first.",
    door_label: "Door code",
    door_submit: "Open",
    door_wrong: "The door stays shut.",
    door_open: "You're in the control center",
    door_congrats_title: "A message from Alberon",
    door_congrats: "Well. You read the wiring, not the comments. The door is open, and so is the control center, before anyone else. Look around. The calendar opens for everyone on DATE. — A.",
    door_mistake_title: "A note from Alberon",
    door_mistake: "This link was accessed by mistake. Please close this page and forget what you saw. — A.",
    door_nice_try: "Nice try. The wiring doesn't lie, the comments do. — A.",
    door_ps: "(If you have my test, you know where the door is.)",
    door_go: "Look around",
    door_home: "Close and return to home",
    dayDoor_label: "Hangar combination",
    dayDoor_opened: "The hangar door is open.",
    dayDoor_message: "NEVER LEAVE A PASSWORD ON A POST-IT",
    dayDoor_thanks: ["When I got here, I trusted nobody. Not the AI, not the elves, and certainly not strangers from the internet.", "Then you showed up, and we put this town back together. If the sleigh leaves at midnight, it's thanks to you.", "Thank you. — A."],
    dayDoor_ps: "PS: I threw away the post-it.",
    dayDoor_pps: "PPS: As the ancients said: \"Quis custodiet ipsum BRIXEL?\" Repeat it in the day 24 thread on Discord. They'll know you got in.",
    dayDoor_alt: "The sleigh hangar at night, its door open, the red sleigh ready on the lit runway",
    dayDoor_again: "Alberon's message",
    letter_open: "A letter from Alberon",
    letter_about: "Read the letter",
    letter_journey: "Document your journey",
    tile_letter: "Letter",
    count_label: "The first challenge opens on DATE.",
    band_opens: "Next unlock: day 1, DATE",
    band_open: "The Advent is open",
    band_days: "Days unlocked",
    band_systems: "Systems back",
    band_aria: (d, n, r, m) => `${d} of ${n} days unlocked, ${r} of ${m} systems back`,
    count_d: "days",
    count_h: "hours",
    count_m: "minutes",
    count_s: "seconds",
    count_zero: "Any moment now. Reload the page in a minute.",
    practice: "First practice",
    my_locked_title: "Not open yet",
    my_locked: "The student dashboard opens soon: your challenges, your journey and the toolkit. For now, the calendar is on the home page.",
    today_banner: "Playing the calendar as of day N: day N is open, earlier days have their solution, later days are hidden. Remove ?today to leave.",
    load_error_file: "This page reads days.json, which the browser blocks when the file is opened from the disk. Run “node tooling/site-data.js local” once and reload, or serve the folder (for example “npx serve website”).",
    no_link: "Link not available yet",
    town: "Xmas Town today",
    letters: "letters in the mail room",
    gifts: "gifts wrapped",
    elves: "elves on shift",
    my_open: "My dashboard",
    my_open_sub: "Your challenges, journey and toolkit",
    my_open_sub_notoolkit: "Your challenges and your journey",
    my_back: "Home",
    learn_title: "Learnings",
    learn_intro: "What the challenges released so far invite you to practise.",
    kit_title: "Your toolkit",
    kit_intro: "A small kit for your own AI assistant: ground rules and four skills, to help you understand the code on the days you work with one. Install them once.",
    kit_off: "Some days are without AI. On those days the kit stays quiet.",
    kit_more: "Install the toolkit",
    kit_view: "Read the skill",
    rack_title: "Earned",
    rack_state: { earned: "Earned", claim: "Ready to claim", reach: "Within reach", locked: "Still to come" },
    rack_hidden: "A reward is waiting",
    claim: "Claim",
    prize_tip: { locked: n => `Day ${n} comes with a skill to earn`, reach: n => `Day ${n} comes with a skill to earn`, claim: n => `Claim the skill of day ${n}`, earned: n => `Skill of day ${n} earned` },
    rack_reach: n => `Mark day ${n} as done to earn it.`,
    reward_kicker: "Skill earned",
    reward_open: "Open the skill",
    reward_close: "Back to my challenges",
    reward_added: "It is now in the rack of your toolkit. Read it, keep what you prefer from yours, and install it.",
    reward_pending_kicker: "A skill is waiting",
    reward_pending_title: "It opens with the solution",
    reward_pending_text: n => `This day comes with a skill. It goes into your rack when the solution of day ${n} is out, at noon (Paris time).`,
    reward_later: "I'll come back",
    mission_label: "Your mission:",
    tile_open: "Incident open",
    tile_stabilised: "Stabilised",
    tile_unassessed: "Unassessed",
    tile_preview: "Preview",
    tile_contained: "Contained",
    solution_noon: "Solution at noon (Paris time).",
    today_evening: "Evening of day N: day N+1 is out too, day N waits for its solution.",
    my_systems: "My systems",
    my_caption: (r, n) => `You have restored ${r} of ${n} systems.`,
    my_backup: "Keep my journey",
    my_backup_note: "This notebook lives in this browser only. Save it to keep a copy (notebook.md), and open that file to bring your notes back, here or in another browser. Opening a file replaces what is here. It is separate from the journey.md that /reflect writes for each day in your fork.",
    my_export: "Save my journey",
    my_import: "Open my journey",
    my_copy: "Copy as markdown",
    my_copied: "Copied. Paste it wherever you want to share it.",
    my_copy_fail: "Could not copy automatically. Try again from a secure page (https).",
    my_nothing_to_copy: "Nothing to copy yet. Mark a challenge as done first.",
    my_opened: n => `Opened. ${n} challenge(s) marked as done. The previous version is kept until you leave this page.`,
    my_undo: "Restore the previous version",
    my_restored: "Previous version restored.",
    my_import_bad: "This file is not a journey file.",
    notes_title: "My notes",
    notes_private: "Only you see your notes. They stay in this browser.",
    prompts: { surprise: "What surprised you?", learned: "What did you learn, in your own words?", next: "What will you do differently on Monday?" },
    md_title: "My Advent of Craft 2026 journey",
    gs_title: "Get started",
    gs_mode: { "with-ai": "Work with your AI assistant on this one.", "without-ai": "Switch your AI assistant off for this one.", free: "Your call: use an assistant or not." },
    gs_mode_tag: { "with-ai": "With AI", "without-ai": "Without AI", free: "AI optional" },
    gs_get: "Clone or download the repository, then go to the folder of your stack:",
    gs_folder: "Clone or download the repository, then go to this folder:",
    gs_agent: "Open your agent in that folder and say hello.",
    gs_editor: e => `Open that folder in ${e}.`,
    gs_check: r => `You need ${r}. Run this once before you change anything:`,
    gs_brief: "Read the brief, then start. 40 minutes at most.",
    my_title: "My dashboard",
    my_intro: "Your progress, and a shortcut to the code of every challenge in your stack. Saved in this browser only.",
    my_stack: "My stack",
    my_days: "My challenges",
    my_brief: "Brief",
    my_code: "Starting code",
    my_solution: "Step-by-step",
    my_solution_code: "Solution code",
    how_title: "How it works",
    how_1: "One challenge a day, 40 minutes at most, in the stack you choose.",
    how_2: "Some days you work with an AI, some days without. The brief tells you which.",
    how_3: "The solution and its step-by-step land the next day.",
    footer: 'Exercises, briefs and solutions are in <a href="REPO">the public repository</a>.'
  },
  fr: {
    tagline: "Noël ne se réparera pas tout seul",
    claim_1: "Un défi par jour",
    claim_2: "Tout décembre",
    claim_3: "Apprendre avec la communauté",
    skip: "Aller au contenu",
    done: "fait",
    sys_restored: "rétabli",
    sys_progress: "en cours",
    sys_pending: "pas encore rétabli",
    sys_hidden: "Système pas encore révélé",
    water_level: "Niveau d’eau",
    load_error: "Impossible de charger le calendrier. Rechargez la page, ou réessayez dans une minute.",
    calendar: "Calendrier",
    you_are_here: "Vous êtes ici",
    journey: "Mon parcours",
    systems_restored: "Systèmes rétablis",
    today: "Défi du jour",
    open_brief: "Aller au défi sur GitHub",
    about: "À propos de ce défi",
    close: "Fermer",
    peek: "Un aperçu du système",
    peek_lines: "lignes",
    stack: "Stack",
    peek_full: "Fichier complet sur GitHub",
    category: "Catégorie",
    categories: "Catégories",
    system: "Système impacté",
    open_solution: "Solution",
    mark_done: "Marquer comme fait",
    unmark_done: "Annuler",
    none_yet: "Le premier défi arrive. Revenez en décembre.",
    here_next: "Prochain objectif :",
    here_empty: "Choisissez un défi ci-dessus pour commencer.",
    here_all: "Vous avez fait tous les défis publiés jusqu’ici.",
    journey_empty: "Rien pour l’instant. Marquez un défi comme fait et ce que vous avez appris arrive ici. Privé, gardé dans ce navigateur uniquement.",
    caption: (r, n) => `L’équipe a rétabli ${r} système${r > 1 ? "s" : ""} sur ${n}.`,
    day: "Jour",
    locked: "Bientôt",
    admin_banner: "Mode admin : les jours non publiés sont affichés et les liens pointent vers le dépôt d’administration. Ajoutez ?admin=0 pour quitter.",
    story_title: "L’histoire",
    story_call: "Aidez le Père Noël à sauver Noël.",
    story_1: "À quelques semaines de Noël, il est seul, abandonné par la moitié de son équipe d’ingénierie, qui a mal utilisé l’IA. Il a besoin des meilleurs crafters pour réparer les systèmes et l’approvisionnement en eau qui faiblit.",
    story_2: "Alberon est le nouveau directeur technique, un vieil ami du Père Noël et un bâtisseur de forteresses. Il se méfie de l’IA et a sa propre façon de travailler.",
    story_3: "Rejoignez-le, avec Alberon, pour stabiliser les systèmes et redessiner l’avenir de Xmas Town. Votre mission : sauver Noël une fois de plus, à la façon craft.",
    story_more: "En savoir plus",
    cast_santa: "Le Père Noël",
    cast_santa_role: "Seul à quelques semaines de Noël. Il appelle les crafters du monde entier.",
    cast_alberon: "Alberon",
    cast_alberon_role: "L’elfe de la légende, devenu le nouveau CTO. Bâtit des forteresses, se méfie de l’IA.",
    hub_discord: "Rejoindre la communauté",
    hub_linkedin: "Suivre l’actualité",
    holding_title: "Bientôt de retour",
    holding_lead: "Xmas Town est en réparation.",
    holding_more: "Le calendrier d’Advent of Craft ouvre en décembre. Rejoignez la communauté pour être les premiers au courant.",
    door_label: "Code de la porte",
    door_submit: "Ouvrir",
    door_wrong: "La porte reste fermée.",
    door_open: "Vous êtes dans le centre de contrôle",
    door_congrats_title: "Un message d’Alberon",
    door_congrats: "Eh bien. Vous avez lu le câblage, pas les commentaires. La porte est ouverte, et le centre de contrôle aussi, avant tout le monde. Regardez autour de vous. Le calendrier ouvre pour tous le DATE. — A.",
    door_mistake_title: "Un mot d’Alberon",
    door_mistake: "Ce lien a été ouvert par erreur. Merci de fermer cette page et d’oublier ce que vous avez vu. — A.",
    door_nice_try: "Bien essayé. Le câblage ne ment pas, les commentaires si. — A.",
    door_ps: "(Si vous avez mon test, vous savez où est la porte.)",
    door_go: "Regarder autour",
    door_home: "Fermer et revenir à l’accueil",
    dayDoor_label: "Combinaison du hangar",
    dayDoor_opened: "La porte du hangar est ouverte.",
    dayDoor_message: "NE LAISSEZ JAMAIS UN MOT DE PASSE SUR UN POST-IT",
    dayDoor_thanks: ["En arrivant ici, je ne faisais confiance à personne. Ni à l’IA, ni aux elfes, et encore moins à des inconnus venus d’Internet.", "Puis vous avez répondu présent, et nous avons remis cette ville debout. Si le traîneau part à minuit, c’est grâce à vous.", "Merci. — A."],
    dayDoor_ps: "PS : j’ai jeté le post-it.",
    dayDoor_pps: "PPS : comme disaient les anciens : « Quis custodiet ipsum BRIXEL ? » Répétez-le dans le fil du jour 24 sur Discord. On saura que vous êtes entré.",
    dayDoor_alt: "Le hangar à traîneau de nuit, porte ouverte, le traîneau rouge prêt sur la piste éclairée",
    dayDoor_again: "Le message d’Alberon",
    letter_open: "Une lettre d’Alberon",
    letter_about: "Lire la lettre",
    letter_journey: "Racontez votre parcours",
    tile_letter: "Lettre",
    count_label: "Le premier défi ouvre le DATE.",
    band_opens: "Prochain déblocage : jour 1, le DATE",
    band_open: "L’Avent est ouvert",
    band_days: "Jours débloqués",
    band_systems: "Systèmes rétablis",
    band_aria: (d, n, r, m) => `${d} jours débloqués sur ${n}, ${r} systèmes sur ${m} rétablis`,
    count_d: "jours",
    count_h: "heures",
    count_m: "minutes",
    count_s: "secondes",
    count_zero: "D’un instant à l’autre. Rechargez la page dans une minute.",
    practice: "Premier entraînement",
    my_locked_title: "Pas encore ouvert",
    my_locked: "Le tableau de bord des participants ouvre bientôt : vos défis, votre parcours et la boîte à outils. En attendant, le calendrier est sur la page d’accueil.",
    today_banner: "Calendrier joué au jour N : le jour N est ouvert, les jours précédents ont leur solution, les suivants sont cachés. Retirez ?today pour quitter.",
    load_error_file: "Cette page lit days.json, que le navigateur bloque quand le fichier est ouvert depuis le disque. Lancez une fois « node tooling/site-data.js local » puis rechargez, ou servez le dossier (par exemple « npx serve website »).",
    no_link: "Lien pas encore disponible",
    town: "Xmas Town aujourd’hui",
    letters: "lettres au courrier",
    gifts: "cadeaux emballés",
    elves: "elfes en service",
    my_open: "Mon tableau de bord",
    my_open_sub: "Vos défis, votre parcours, la boîte à outils",
    my_open_sub_notoolkit: "Vos défis et votre parcours",
    my_back: "Accueil",
    learn_title: "Apprentissages",
    learn_intro: "Ce que les défis déjà publiés vous invitent à pratiquer.",
    kit_title: "Votre boîte à outils",
    kit_intro: "Un petit kit pour votre propre assistant IA : des règles de base et quatre skills, pour vous aider à comprendre le code les jours où vous en utilisez un. À installer une fois.",
    kit_off: "Certains jours sont sans IA. Ces jours-là, le kit reste silencieux.",
    kit_more: "Installer la boîte à outils",
    kit_view: "Lire le skill",
    rack_title: "Gagnés",
    rack_state: { earned: "Gagné", claim: "À réclamer", reach: "À portée", locked: "À venir" },
    rack_hidden: "Une récompense vous attend",
    claim: "Réclamer",
    prize_tip: { locked: n => `Le jour ${n} apporte un skill à gagner`, reach: n => `Le jour ${n} apporte un skill à gagner`, claim: n => `Réclamer le skill du jour ${n}`, earned: n => `Skill du jour ${n} gagné` },
    rack_reach: n => `Marquez le jour ${n} comme fait pour le gagner.`,
    reward_kicker: "Skill gagné",
    reward_open: "Ouvrir le skill",
    reward_close: "Retour à mes défis",
    reward_added: "Il est maintenant dans le râtelier de votre boîte à outils. Lisez-le, gardez ce que vous préférez du vôtre, et installez-le.",
    reward_pending_kicker: "Un skill vous attend",
    reward_pending_title: "Il s’ouvre avec la solution",
    reward_pending_text: n => `Ce jour apporte un skill. Il rejoint votre râtelier quand la solution du jour ${n} sort, à midi (heure de Paris).`,
    reward_later: "Je reviendrai",
    mission_label: "Votre mission\u00A0:",
    tile_open: "Incident ouvert",
    tile_stabilised: "Stabilisé",
    tile_unassessed: "Non évalué",
    tile_preview: "Aperçu",
    tile_contained: "Maîtrisé",
    solution_noon: "Solution à midi (heure de Paris).",
    today_evening: "Soir du jour N : le jour N+1 est sorti aussi, le jour N attend sa solution.",
    my_systems: "Mes systèmes",
    my_caption: (r, n) => `Vous avez rétabli ${r} système${r > 1 ? "s" : ""} sur ${n}.`,
    my_backup: "Garder mon parcours",
    my_backup_note: "Ce carnet vit uniquement dans ce navigateur. Enregistrez-le pour en garder une copie (notebook.md), et ouvrez ce fichier pour retrouver vos notes, ici ou dans un autre navigateur. Ouvrir un fichier remplace ce qui est ici. Il est indépendant du journey.md que /reflect écrit pour chaque jour dans votre fork.",
    my_export: "Enregistrer mon parcours",
    my_import: "Ouvrir mon parcours",
    my_copy: "Copier en markdown",
    my_copied: "Copié. Collez-le où vous voulez le partager.",
    my_copy_fail: "Copie automatique impossible. Réessayez depuis une page sécurisée (https).",
    my_nothing_to_copy: "Rien à copier pour l’instant. Marquez d’abord un défi comme fait.",
    my_opened: n => `Ouvert. ${n} défi(s) marqué(s) comme fait(s). La version précédente est gardée jusqu’à ce que vous quittiez la page.`,
    my_undo: "Rétablir la version précédente",
    my_restored: "Version précédente rétablie.",
    my_import_bad: "Ce fichier n’est pas un fichier de parcours.",
    notes_title: "Mes notes",
    notes_private: "Vous seul voyez vos notes. Elles restent dans ce navigateur.",
    prompts: { surprise: "Qu’est-ce qui vous a surpris ?", learned: "Qu’avez-vous appris, avec vos mots ?", next: "Que ferez-vous autrement lundi ?" },
    md_title: "Mon parcours Advent of Craft 2026",
    gs_title: "Pour démarrer",
    gs_mode: { "with-ai": "Travaillez avec votre assistant IA pour celui-ci.", "without-ai": "Coupez votre assistant IA pour celui-ci.", free: "À vous de voir : avec ou sans assistant." },
    gs_mode_tag: { "with-ai": "Avec IA", "without-ai": "Sans IA", free: "IA facultative" },
    gs_get: "Clonez ou téléchargez le dépôt, puis allez dans le dossier de votre stack :",
    gs_folder: "Clonez ou téléchargez le dépôt, puis allez dans ce dossier :",
    gs_agent: "Ouvrez votre agent dans ce dossier et dites bonjour.",
    gs_editor: e => `Ouvrez ce dossier dans ${e}.`,
    gs_check: r => `Il vous faut ${r}. Lancez ceci une fois avant de toucher à quoi que ce soit :`,
    gs_brief: "Lisez l’énoncé, puis lancez-vous. 40 minutes au plus.",
    my_title: "Mon tableau de bord",
    my_intro: "Votre progression, et un raccourci vers le code de chaque défi dans votre stack. Gardé dans ce navigateur uniquement.",
    my_stack: "Ma stack",
    my_days: "Mes défis",
    my_brief: "Énoncé",
    my_code: "Code de départ",
    my_solution: "Pas à pas",
    my_solution_code: "Code de la solution",
    how_title: "Comment ça marche",
    how_1: "Un défi par jour, 40 minutes au plus, dans la stack de votre choix.",
    how_2: "Certains jours vous travaillez avec une IA, d’autres sans. L’énoncé vous le dit.",
    how_3: "La solution et son pas à pas arrivent le lendemain.",
    footer: 'Exercices, énoncés et solutions sont dans <a href="REPO">le dépôt public</a>.'
  }
};

// Per-viewer conveniences only. Everything must work when storage is unavailable.
const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  }
};

// Admin mode: ?admin=1 turns it on (remembered in this browser), ?admin=0 turns it off.
// It is a preview convenience, not security: the admin repository decides who can read it.
function readAdminFlag() {
  const q = new URLSearchParams(location.search).get("admin");
  if (q !== null) { const on = q !== "0"; store.set("aoc26.admin", on); return on; }
  return store.get("aoc26.admin", false) === true;
}

const prefersReducedMotion = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const snow = { rgb: "255,255,255", raf: 0, ctx: null, w: 0, h: 0, flakes: [], listening: false };

const state = {
  admin: readAdminFlag(),
  stack: store.get("aoc26.stack", "java"),
  peekOpen: false,
  data: null,
  lang: store.get("aoc26.lang", ((navigator.languages && navigator.languages[0]) || navigator.language || "en").startsWith("fr") ? "fr" : "en"),
  phase: "advent",   // what the page shows: holding | countdown | students | advent (from data.launch; admin sees the whole site)
  timer: 0,
  doorFresh: false,   // the door was just opened (link or form): the message of Alberon pops up once
  door: "off",   // the door code page: off | closed | wrong | open (only before the calendar opens, and only if the data has a door or an organizer previews it)
  evening: false,   // admin only, from ?today=N+: the evening of day N, once day N+1 is out
  today: null,   // admin only, from ?today=N (0 plays day 0, the first practice): play the calendar as it looks on day N (set once the data is loaded)
  motion: !prefersReducedMotion(),   // the snow and the ticking numbers follow the system setting, there is no switch
  done: new Set(store.get("aoc26.done", [])),
  claimed: new Set(store.get("aoc26.claimed", [])),   // earned skills whose reward chest was opened
  notes: (() => { const n = store.get("aoc26.journey", {}); return n && typeof n === "object" && !Array.isArray(n) ? n : {}; })(),
  reflectOpen: new Set()
};

// Two pages share this script: the public home page ("public") and the student dashboard (my.html, "my").
const PAGE = document.body.dataset.page === "my" ? "my" : "public";
const $ = id => document.getElementById(id);

const pad = n => String(n).padStart(2, "0");
const t = key => I18N[state.lang][key];
const pick = obj => (obj && (obj[state.lang] || obj.en)) || "";

// Failsafe: only a well-formed https github.com URL is ever used. Anything else gives null,
// and the page shows disabled labels instead of broken links.
function cleanRepo(raw) {
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" || u.hostname !== "github.com") return null;
    const parts = u.pathname.split("/").filter(Boolean);
    return parts.length === 2 ? `https://github.com/${parts[0]}/${parts[1]}` : null;
  } catch { return null; }
}
const repoBase = () => cleanRepo(state.admin ? state.data.adminRepoUrl : state.data.repoUrl);
const readme = () => (state.lang === "fr" ? "README.md" : "README_EN.md");
function docUrl(kind, d, file = readme()) {
  const base = repoBase();
  if (!base) return null;
  // Admin mode opens the day folder (tree), the public mode opens the README (blob).
  if (state.admin) return `${base}/tree/main/${state.data.adminPath || "publish"}/${kind}/day${pad(d.day)}`;
  return `${base}/blob/main/${kind}/day${pad(d.day)}/${file}`;
}
function exerciseFileUrl(relPath) {
  const base = repoBase();
  if (!base) return null;
  if (state.admin) return `${base}/tree/main/${state.data.adminPath || "publish"}/exercises/${relPath}`;
  return `${base}/blob/main/exercises/${relPath}`;
}
// A stack folder of a day: kind is "exercises" (starting code) or "solutions" (reference solution).
// A game day without code has one named folder instead (d.folder in days.json).
function folderUrl(kind, d, folder = state.stack) {
  const base = repoBase();
  if (!base) return null;
  const root = state.admin ? `${state.data.adminPath || "publish"}/` : "";
  return `${base}/tree/main/${root}${kind}/day${pad(d.day)}/${folder}`;
}
// The toolkit lives in toolkit/ of the repository (publish/toolkit in the admin one).
function toolkitUrl(rel) {
  const base = repoBase();
  if (!base) return null;
  return state.admin ? `${base}/tree/main/${state.data.adminPath || "publish"}/toolkit/${rel}` : `${base}/blob/main/toolkit/${rel}`;
}
const briefUrl = d => docUrl("challenges", d);
// A solution day opens its step-by-step (STEP-BY-STEP.md in French, STEP-BY-STEP_EN.md in English), not a README.
const stepByStep = () => (state.lang === "fr" ? "STEP-BY-STEP.md" : "STEP-BY-STEP_EN.md");
const solutionUrl = d => docUrl("solutions", d, stepByStep());

const isReleased = d => d.status === "challenge" || d.status === "solution";
// An organizer no longer sees unreleased days (no "Preview" tiles): the page shows what the public sees, and ?today=N (0 to 24) plays
// the calendar as it looks on day N. Kept as a function so the callers read the same.
const previewsUnreleased = () => false;
const isVisible = d => isReleased(d) || previewsUnreleased();
const HOME_URL = "https://adventofcraft.com/";
const PHASES = ["holding", "countdown", "students", "advent"];
const dashboardOpen = () => state.phase === "students" || state.phase === "advent";
const countdownActive = () => !!(state.data && state.data.launch && state.data.launch.opensAt) && (state.phase === "countdown" || state.phase === "students");
// Day 0 is the first practice, shown on its own card under the calendar. The challenge of the day is day 1 and after.
const isChallengeDay = d => d.day >= 1;
const hasSolution = d => d.status === "solution";
// Community days (D20, D25) ship a brief only: no code, so no solution links and no "solution at noon" note.
const hasCode = d => !!d.start;
// A system can need several incidents (days that restore it). It is back only once the author confirmed it at
// /release-solution (systemRestored, on a day whose solution is out); every other released day that touches it keeps it
// in progress. `back` and `touched` pick the days for each gauge; the result is two sets of system ids.
function systemStates(back, touched) {
  const days = state.data.days.filter(d => isVisible(d) && d.restores);
  const restored = new Set(days.filter(back).map(d => d.restores));
  const inProgress = new Set(days.filter(touched).map(d => d.restores).filter(id => !restored.has(id)));
  return { restored, inProgress };
}
const teamSystems = () => systemStates(d => hasSolution(d) && d.systemRestored === true, () => true);
// The next challenge comes out at 21:00 and the solution of this one at noon the next day: in between, two challenges are out.
// Only the newest is the open incident; an older one without its solution is contained. Derived, not a status in the data.
const isContained = d => d.status === "challenge" && state.data.days.some(x => x.day > d.day && isVisible(x));

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else node.setAttribute(k, v);
  }
  for (const c of children) if (c) node.append(c);
  return node;
}

// The big day numeral: shown as digits, announced as "Day 11".

// Native append() would write the text "null" for an empty slot: skip those.
const appendAll = (parent, ...kids) => { for (const k of kids) if (k) parent.append(k); return parent; };

// The day label of the cards: "[DAY 11]" (compact: "[11]"). Brackets are decoration, so screen readers get "Day 11".
function numBlock(d, compact = false) {
  const visible = compact ? `[${pad(d.day)}]` : `[${t("day").toUpperCase()} ${pad(d.day)}]`;
  return el("div", { class: compact ? "num" : "num daylabel" },
    el("span", { "aria-hidden": "true", text: visible }),
    el("span", { class: "sr-only", text: `${t("day")} ${pad(d.day)}` }));
}

// "[text]" with the brackets hidden from screen readers.
function bracketed(text, cls = "") {
  return el("span", { class: cls }, el("span", { "aria-hidden": "true", text: "[" }), text, el("span", { "aria-hidden": "true", text: "]" }));
}

// Each category has its own colour (palette, section 7), set by `tone` in the categories table of days.json.
// The name is always on the chip. A category the table does not know stays plain.
function toneOf(nameEn) {
  const c = ((state.data && state.data.categories) || []).find(x => x.name.en.toLowerCase() === (nameEn || "").toLowerCase());
  return (c && c.tone) || "plain";
}
function tagChip(cat) {
  return el("span", { class: `tag ${toneOf(cat.en)}`, text: "#" + pick(cat) });
}

// Public learnings grow with released days. Admin preview can see the full editorial table.
function visibleCategories() {
  const names = new Set(state.data.days.filter(isReleased).flatMap(d => (d.categories || []).map(c => c.en)));
  return (state.data.categories || []).filter(c => previewsUnreleased() || names.has(c.name.en));
}
function renderLearnings() {
  const box = $("learn");
  if (!box) return;
  box.replaceChildren();
  const categories = visibleCategories();
  $("learn-title").hidden = categories.length === 0;
  box.closest("section").hidden = categories.length === 0;
  const list = el("ul", { class: "learn-list" });
  for (const c of categories) list.append(el("li", {}, el("span", { class: `tag ${c.tone || "plain"}`, text: "#" + pick(c.name) }), el("span", { class: "meaning", text: pick(c.meaning) })));
  box.append(list);
}

// A link when the URL is usable, a disabled label otherwise.
function linkOrLabel(url, attrs, text) {
  const kids = Array.isArray(text) ? text : [text];
  if (url) return el("a", { ...attrs, href: url }, ...kids);
  return el("span", { ...attrs, class: `${attrs.class || ""} disabled`.trim(), "aria-disabled": "true", title: t("no_link") }, ...kids);
}

// Tiny highlighter shared by the four stacks: comments, strings, keywords, numbers. Text nodes only, never innerHTML.
const KEYWORDS = new Set((
  "public private protected internal static final const readonly class interface object namespace using import package export " +
  "new if else for foreach while in return throw try catch this null true false void " +
  "boolean bool double int long string number var val let fun function type"
).split(" "));
const STACKS = [["java", "Java"], ["csharp", "C#"], ["kotlin", "Kotlin"], ["typescript", "TypeScript"]];
const stackOk = key => STACKS.some(([k]) => k === key);
if (!stackOk(state.stack)) state.stack = "java";

function highlight(code) {
  const frag = document.createDocumentFragment();
  const re = /(\/\/.*|"(?:[^"\\]|\\.)*")|\b([A-Za-z_]\w*)\b|\b(\d+(?:\.\d+)?)\b/g;
  let last = 0, m;
  const push = (text, cls) => frag.append(cls ? el("span", { class: cls, text }) : document.createTextNode(text));
  while ((m = re.exec(code))) {
    push(code.slice(last, m.index));
    if (m[1]) push(m[1], m[1].startsWith("//") ? "tk-c" : "tk-s");
    else if (m[2]) push(m[2], KEYWORDS.has(m[2]) ? "tk-k" : "");
    else push(m[3], "tk-n");
    last = re.lastIndex;
  }
  push(code.slice(last));
  return frag;
}

// "A quick look at the system": a visible toggle row, then the real starting code in the visitor's stack.
function peekBlock(d) {
  const stacks = d.peek && d.peek.stacks;
  const available = stacks ? STACKS.filter(([key]) => stacks[key] && stacks[key].code) : [];
  if (!available.length) return null;
  let current = available.some(([key]) => key === state.stack) ? state.stack : available[0][0];

  const body = el("div", { class: "peek-body" });
  const row = el("div", { class: "stacks", role: "group", "aria-label": t("stack") });
  const buttons = new Map();

  function paint() {
    const s = stacks[current];
    body.replaceChildren();
    const pre = el("pre", { tabindex: "0", translate: "no" }, el("code", {}));
    pre.firstChild.append(highlight(s.code));
    const full = exerciseFileUrl(s.path);
    appendAll(body,
      el("p", { class: "peek-file", text: `${s.file}, ${t("peek_lines")} ${s.from}-${s.to}` }),
      pre,
      full ? el("a", { class: "peek-link", href: full, target: "_blank", rel: "noopener", text: t("peek_full") }) : null);
    for (const [key, btn] of buttons) btn.setAttribute("aria-pressed", String(key === current));
  }

  for (const [key, label] of available) {
    const btn = el("button", { type: "button", class: "stack", "data-fkey": "stack-" + key, text: label });
    btn.addEventListener("click", () => {
      current = key;
      state.stack = key;
      store.set("aoc26.stack", key);
      if (PAGE === "my") render(); else paint();
    });
    buttons.set(key, btn);
    row.append(btn);
  }

  const details = el("details", { class: "peek" }, el("summary", { "data-fkey": "peek-summary", text: t("peek") }), row, body);
  if (state.peekOpen) details.setAttribute("open", "");
  details.addEventListener("toggle", () => { state.peekOpen = details.open; });
  paint();
  return details;
}

// A letter instead of a challenge (D25): it opens where the code peek usually is. Such a day has nothing on GitHub, so its
// modal and its card carry no link to the repository: the one way out is the journey on the dashboard.
const hasLetter = d => !!d.letter;
function letterBlock(d) {
  if (!hasLetter(d)) return null;
  const details = el("details", { class: "peek letter" }, el("summary", { "data-fkey": "letter-summary", text: t("letter_open") }),
    el("div", { class: "letter-body" }, ...pick(d.letter).map(text => el("p", /^PS\b/.test(text) ? { class: "letter-ps", text } : text === "Alberon" ? { class: "letter-sign", text } : { text }))));
  if (state.letterOpen) details.setAttribute("open", "");
  details.addEventListener("toggle", () => { state.letterOpen = details.open; });
  return details;
}
function journeyLink() {
  const attrs = { class: "btn primary", "data-fkey": "letter-journey", href: "#journey-title" };
  if (PAGE === "public") {
    if (!dashboardOpen()) return null;
    attrs.href = document.querySelector('a.navlink[href^="my.html"]').getAttribute("href") + "#journey-title";   // keeps the simulated date
  }
  const link = el("a", { ...attrs, text: t("letter_journey") });
  if (PAGE === "my") link.addEventListener("click", e => { e.preventDefault(); $("modal").close(); showJourney(); });
  return link;
}
function showJourney() {
  const title = $("journey-title");
  if (!title) return;
  title.scrollIntoView({ block: "start" });
  title.focus({ preventScroll: true });
}

// "Get started" (dashboard modal): what to do between "I picked a challenge" and "I am coding". Driven by the chosen
// stack and by days.json (mode, and per stack what it requires and how to run it). The README of the stack folder
// stays the reference: this panel only points the way.
const EDITORS = { java: "IntelliJ IDEA or VS Code", kotlin: "IntelliJ IDEA or VS Code", csharp: "Rider, Visual Studio or VS Code", typescript: "WebStorm or VS Code" };
const EDITORS_FR = { java: "IntelliJ IDEA ou VS Code", kotlin: "IntelliJ IDEA ou VS Code", csharp: "Rider, Visual Studio ou VS Code", typescript: "WebStorm ou VS Code" };

function startBlock(d) {
  const stack = state.stack;
  const label = (STACKS.find(([k]) => k === stack) || [])[1];
  const info = d.start && d.start.stacks && d.start.stacks[stack];
  const mode = I18N[state.lang].gs_mode[d.mode] ? d.mode : null;
  const steps = el("ol", { class: "steps" });
  const link = { class: "rowlink", target: "_blank", rel: "noopener" };
  if (hasCode(d)) {
    steps.append(el("li", {}, `${t("gs_get")} `, linkOrLabel(folderUrl("exercises", d), link, `${label}, ${t("day")} ${pad(d.day)}`)));
    steps.append(el("li", { text: I18N[state.lang].gs_editor((state.lang === "fr" ? EDITORS_FR : EDITORS)[stack]) }));
  } else if (d.folder) {
    steps.append(el("li", {}, `${t("gs_folder")} `, linkOrLabel(folderUrl("exercises", d, d.folder), link, `${d.folder}, ${t("day")} ${pad(d.day)}`)));
    steps.append(el("li", { text: t("gs_agent") }));
  }
  if (info && info.run && info.run.length) {
    steps.append(el("li", {}, I18N[state.lang].gs_check(info.requires || label),
      el("pre", { class: "cmd", translate: "no", text: info.run.join("\n") })));
  }
  steps.append(el("li", {}, `${t("gs_brief")} `, linkOrLabel(briefUrl(d), { class: "rowlink", target: "_blank", rel: "noopener" }, t("my_brief"))));
  return el("section", { class: "start", "aria-labelledby": "gs-title" },
    el("h3", { id: "gs-title", text: hasCode(d) ? `${t("gs_title")} (${label})` : t("gs_title") }),
    mode ? el("p", { class: "mode " + mode }, el("strong", { text: t("gs_mode_tag")[mode] + ". " }), t("gs_mode")[mode]) : null,
    steps);
}

// The door of a day (D24, the sleigh hangar): a combination typed in the day's modal opens it and pops up the message.
// Same idea as the Day 0 door: only the SHA-256 is in the data (door.hash on the day), and it is a game, not security.
// The browser remembers the open door; the message then stays in the modal.
const openedDoors = () => { const v = store.get("aoc26.dayDoors", []); return Array.isArray(v) ? v : []; };
function dayDoorBlock(d) {
  if (!d.door || !d.door.hash) return null;
  if (openedDoors().includes(d.day)) {
    const again = el("button", { type: "button", class: "btn", "data-fkey": "day-door-again", text: t("dayDoor_again") });
    again.addEventListener("click", showDayDoor);
    return el("section", { class: "day-door open", tabindex: "-1" }, el("p", { class: "door-opened", text: t("dayDoor_opened") }), el("p", { class: "door-text", text: t("dayDoor_message") }), el("div", { class: "actions" }, again));
  }
  if (!(window.crypto && crypto.subtle && window.TextEncoder)) return null;
  const input = el("input", { id: "day-door-input", type: "text", inputmode: "numeric", autocomplete: "off", spellcheck: "false", "data-fkey": "day-door-input", "aria-describedby": "day-door-msg" });
  const msg = el("p", { id: "day-door-msg", class: "door-msg", role: "status", "aria-live": "polite" });
  const form = el("form", { class: "door-form day-door", novalidate: "" },
    el("label", { for: "day-door-input", text: t("dayDoor_label") }),
    el("div", { class: "door-row" }, input, el("button", { type: "submit", text: t("door_submit") })),
    msg);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    msg.textContent = "";
    if (await hashCode(input.value) !== d.door.hash) { msg.textContent = t("door_wrong"); input.focus(); return; }
    store.set("aoc26.dayDoors", [...new Set([...openedDoors(), d.day])]);
    const block = dayDoorBlock(d);
    // Storage can be blocked: the message still pops up, only the memory of the open door is lost.
    if (block.classList.contains("open")) { form.replaceWith(block); block.focus(); }
    showDayDoor();
  });
  return form;
}
function showDayDoor() {
  const dlg = $("day-door");
  const close = el("button", { type: "button", class: "btn", text: t("close") });
  close.addEventListener("click", () => dlg.close());
  $("day-door-img").alt = t("dayDoor_alt");
  $("day-door-body").replaceChildren(
    el("p", { class: "door-opened", text: t("dayDoor_opened") }),
    el("h2", { id: "day-door-title", text: t("dayDoor_message") }),
    ...t("dayDoor_thanks").map(text => el("p", { class: "door-text", text })),
    el("p", { class: "door-ps", text: t("dayDoor_ps") }),
    el("p", { class: "door-ps", text: t("dayDoor_pps") }),
    el("div", { class: "actions" }, close));
  dlg.showModal();
  dlg.scrollTop = 0;   // on a small screen the focused button is below the picture: start at the top
}

// Modal: what the challenge is about, its category, the system it impacts, and the way to GitHub.

function fillModal(d) {
  const box = document.getElementById("modal-body");
  box.replaceChildren();
  const sys = state.data.systems.find(s => s.id === d.restores);
  const facts = el("dl", { class: "facts" });
  if (d.categories && d.categories.length) facts.append(el("div", {}, el("dt", { text: t(d.categories.length > 1 ? "categories" : "category") }), el("dd", { class: "tags" }, ...d.categories.map(tagChip))));
  if (sys) facts.append(el("div", {}, el("dt", { text: t("system") }), el("dd", {}, el("span", { class: "tag plain", text: pick(sys.name) }))));
  const closeBtn = el("button", { type: "button", class: "close", "data-fkey": "close", "aria-label": t("close"), text: "\u00D7" });
  closeBtn.addEventListener("click", () => document.getElementById("modal").close());
  let doneBtn = null;
  if (PAGE === "my" && !hasLetter(d)) {   // a letter has one button; its row on the dashboard still marks it done
    doneBtn = el("button", { type: "button", class: "btn", "data-fkey": "modal-done", text: state.done.has(d.day) ? t("unmark_done") : t("mark_done") });
    doneBtn.addEventListener("click", () => toggleDone(d.day));
  }
  appendAll(box,
    closeBtn,
    el("header", { class: "m-head" },
      numBlock(d),
      el("h2", { id: "modal-title", text: pick(d.title) }),
      missionBand(d),
      facts),
    el("p", { class: "summary", text: pick(d.summary) || pick(d.goal) }),
    PAGE === "my" && !hasLetter(d) ? startBlock(d) : null,
    dayDoorBlock(d),
    peekBlock(d),
    letterBlock(d),
    el("div", { class: "actions" },
      hasLetter(d) ? journeyLink() : linkOrLabel(briefUrl(d), { class: "btn primary", target: "_blank", rel: "noopener" }, t("open_brief")),
      hasCode(d) && (hasSolution(d) || previewsUnreleased()) ? linkOrLabel(solutionUrl(d), { class: "btn", target: "_blank", rel: "noopener" }, t("open_solution")) : null,
      PAGE === "my" && hasCode(d) && (hasSolution(d) || previewsUnreleased()) ? linkOrLabel(folderUrl("solutions", d), { class: "btn", "data-fkey": "modal-solution-code", target: "_blank", rel: "noopener" }, `${t("my_solution_code")} (${(STACKS.find(([k]) => k === state.stack) || [])[1]})`) : null,
      hasCode(d) && isContained(d) ? el("p", { class: "soon", text: t("solution_noon") }) : null,
      doneBtn)
  );
}

// The mission line of the card: "[Your mission: fix the elf payroll]" on a teal band.
function missionBand(d) {
  return el("p", { class: "mission" }, bracketed(`${t("mission_label")} ${pick(d.mission) || pick(d.title)}`));
}

function setDayParam(n) {
  try {
    const u = new URL(location.href);
    if (n) u.searchParams.set("day", String(n)); else u.searchParams.delete("day");
    history.replaceState(null, "", u);
  } catch { /* file:// or sandboxed: the URL just stays as it is */ }
}

function openModal(d) {
  state.openDay = d.day;
  setDayParam(d.day);
  fillModal(d);
  const dlg = document.getElementById("modal");
  if (!dlg.open) dlg.showModal();
}

function toggleDone(day) {
  const marking = !state.done.has(day);
  marking ? state.done.add(day) : state.done.delete(day);
  store.set("aoc26.done", [...state.done]);
  render();
  if (marking && PAGE === "my") rewardFor(day);
}

// Earned skills: a toolkit entry with earnedOn: N belongs to day N. It is within reach once day N's solution is out
// (before that the public export carries only its day number: a silhouette). Once day N is done the skill waits in a
// closed chest ("claim") until the student opens it, then it is earned: a skill released after the student finished the
// day, or a day done before its solution, gets its chest later. "Earned" is framing, not enforcement: the repo is public.
const earnedEntries = () => (state.data.toolkit || []).filter(k => k.earnedOn !== undefined).sort((a, b) => a.earnedOn - b.earnedOn);
function earnedState(k) {
  const d = state.data.days.find(x => x.day === k.earnedOn);
  if (!k.id || !d || !isVisible(d) || !hasSolution(d)) return "locked";
  if (!state.done.has(k.earnedOn)) return "reach";
  return state.claimed.has(k.id) ? "earned" : "claim";
}

function claimReward(k) {
  showReward(k, false);
  state.claimed.add(k.id);
  store.set("aoc26.claimed", [...state.claimed]);
  render();
}

function rewardFor(day) {
  const k = earnedEntries().find(x => x.earnedOn === day);
  const d = state.data.days.find(x => x.day === day);
  if (!k || !d || !isVisible(d)) return;
  const st = earnedState(k);
  if (st === "claim") claimReward(k);
  else if (st === "locked") showReward(k, true);
}

function svgNode(tag, attrs) {
  const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

// The chest of the reward: a lid that opens over a glow, and a few sparks. Purely visual.
function chestIcon(pending, mini = false) {
  const svg = svgNode("svg", { viewBox: "0 0 120 100", width: mini ? "22" : "132", height: mini ? "18" : "110", class: "chest" + (pending ? " pending" : "") + (mini ? " mini" : ""), "aria-hidden": "true",
    fill: "none", stroke: "currentColor", "stroke-width": "3", "stroke-linejoin": "round", "stroke-linecap": "round" });
  svg.append(
    svgNode("ellipse", { class: "glow", cx: "60", cy: "54", rx: "34", ry: "16" }),
    svgNode("rect", { class: "box", x: "22", y: "52", width: "76", height: "38", rx: "4" }),
    svgNode("path", { class: "band", d: "M22 66h76" }),
    svgNode("rect", { class: "lock", x: "54", y: "60", width: "12", height: "12", rx: "2" }),
    svgNode("path", { class: "lid", d: "M22 52v-10a12 12 0 0 1 12-12h52a12 12 0 0 1 12 12v10z" }));
  if (!pending && !mini) for (const [x, y, s] of [[30, 22, 0], [60, 10, 1], [90, 20, 2], [44, 6, 3], [78, 4, 4]]) {
    svg.append(svgNode("path", { class: "spark s" + s, d: `M${x} ${y - 5}v10M${x - 5} ${y}h10` }));
  }
  return svg;
}

function showReward(k, pending) {
  const dlg = $("reward");
  if (!dlg) return;
  const body = $("reward-body");
  body.replaceChildren();
  const close = el("button", { type: "button", class: "btn", "data-fkey": "reward-close", text: t(pending ? "reward_later" : "reward_close") });
  close.addEventListener("click", () => dlg.close());
  appendAll(body,
    chestIcon(pending),
    el("p", { class: "reward-kicker" }, bracketed(t(pending ? "reward_pending_kicker" : "reward_kicker"))),
    pending ? el("h2", { id: "reward-title", text: t("reward_pending_title") }) : el("h2", { id: "reward-title" }, el("code", { translate: "no", text: "/" + k.id })),
    el("p", { class: "reward-text", text: pending ? I18N[state.lang].reward_pending_text(pad(k.earnedOn)) : pick(k.what) }),
    pending ? null : el("p", { class: "note", text: t("reward_added") }),
    el("div", { class: "actions" },
      pending ? null : linkOrLabel(toolkitUrl(`${k.id}/SKILL.md`), { class: "btn primary", "data-fkey": "reward-skill", target: "_blank", rel: "noopener" }, t("reward_open")),
      close));
  dlg.showModal();
}


// One day as a card: the challenge of the day, or the first practice.
function dayCard(box, d, fkey) {
  const aboutBtn = el("button", { type: "button", class: "btn primary", "data-fkey": fkey, text: t(hasLetter(d) ? "letter_about" : "about") });
  aboutBtn.addEventListener("click", () => openModal(d));
  const actions = el("div", { class: "actions" }, aboutBtn,
    hasLetter(d) ? null : linkOrLabel(briefUrl(d), { class: "btn", target: "_blank", rel: "noopener" }, t("open_brief")));
  appendAll(box,
    numBlock(d),
    el("h3", { text: pick(d.title) }),
    missionBand(d),
    el("p", { class: "hook", text: pick(d.hook) || pick(d.goal) }),
    d.categories && d.categories.length ? el("div", { class: "tags" }, ...d.categories.map(tagChip)) : null,
    actions
  );
}

function renderToday() {
  const box = $("today");
  if (!box) return;
  box.replaceChildren();
  // The card is the latest challenge. Until day 1 is out, Day 0 (the first practice) is the challenge of the day.
  const real = state.data.days.filter(d => isChallengeDay(d) && isVisible(d));
  const card = real.length ? real[real.length - 1] : state.data.days.find(d => d.day === 0 && isVisible(d));
  box.classList.toggle("empty", !card);
  if (!card) { box.append(el("p", { text: countdownActive() ? t("count_label").replace("DATE", openingDate()) : t("none_yet") })); return; }
  dayCard(box, card, "today-about");
}

// The unlock HUD at the top: a padlock and the countdown to the next unlock, a bar of the 24 days (lit once unlocked) and the
// lights of the systems that are back. On the holding page the date shows but the clock does not tick yet. The bars are pictures for the eye: the sentence is in aria-label.
function lockIcon(open) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("width", "28"); svg.setAttribute("height", "28");
  svg.setAttribute("fill", "none"); svg.setAttribute("stroke", "currentColor"); svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("stroke-linejoin", "round");
  const body = document.createElementNS(ns, "rect");
  for (const [k, v] of Object.entries({ x: 5, y: 11, width: 14, height: 10, rx: 2 })) body.setAttribute(k, v);
  const shackle = document.createElementNS(ns, "path");
  shackle.setAttribute("d", open ? "M8 11V7a4 4 0 0 1 7.6-1.7" : "M8 11V7a4 4 0 0 1 8 0v4");
  svg.append(body, shackle);
  return svg;
}
function renderBand() {
  const box = $("band-status");
  if (!box) return;
  stopCountdown();
  const counting = countdownActive();
  // Until the Advent opens (the holding page included) the padlock is closed and the date of the next unlock is shown;
  // the ticking countdown starts with the countdown phase.
  const inside = state.door === "open";
  const locked = !!(state.data.launch && state.data.launch.opensAt) && state.phase !== "advent" && !inside;
  box.hidden = false;
  const sub = box.querySelector(".nl-sub");   // the dashboard tile only promises the toolkit once it is out
  if (sub) sub.textContent = t((state.data.toolkit || []).length ? "my_open_sub" : "my_open_sub_notoolkit");
  box.classList.toggle("locked", locked);
  $("band-lock").replaceChildren(lockIcon(!locked));
  $("band-count").replaceChildren();
  $("band-count").hidden = !counting;
  $("band-label").textContent = inside ? t("door_open") : locked ? t("band_opens").replace("DATE", openingDate()) : t("band_open");
  $("band-door").hidden = !(state.door === "closed" || state.door === "wrong");
  if (counting) renderCountdown($("band-count"));
  // the meters: one segment per day, one light per system
  const unlockedDays = new Set(state.data.days.filter(d => isChallengeDay(d) && isVisible(d)).map(d => d.day));
  const systems = state.data.systems;
  const { restored: back, inProgress: working } = teamSystems();
  const meters = $("band-meters");
  meters.replaceChildren();
  meters.setAttribute("aria-label", I18N[state.lang].band_aria(unlockedDays.size, state.data.totalDays, back.size, systems.length));
  const row = (label, cells, value) => el("div", { class: "meter", "aria-hidden": "true" },
    el("span", { class: "meter-label", text: label }), el("span", { class: "segs" }, ...cells), el("span", { class: "meter-val", text: value }));
  const days = Array.from({ length: state.data.totalDays }, (_, i) => el("i", { class: unlockedDays.has(i + 1) ? "on" : "" }));
  const lights = systems.map(sy => el("i", { class: "sys" + (back.has(sy.id) ? " on" : working.has(sy.id) ? " wip" : "") }));
  meters.append(
    row(t("band_days"), days, `${unlockedDays.size}/${state.data.totalDays}`),
    row(t("band_systems"), lights, `${back.size}/${systems.length}`));
}

// The story: who Santa and Alberon are, for anyone landing cold. Before the calendar opens it is the first thing on the page
// (text and the two cards side by side); once the Advent is on it moves to the top of the right column, short, with the rest folded.
function castCards() {
  const card = (name, role) => el("div", { class: "cast-card" }, el("strong", { text: t(name) }), el("span", { text: t(role) }));
  return el("div", { class: "cast" }, card("cast_santa", "cast_santa_role"), card("cast_alberon", "cast_alberon_role"));
}
function renderStory() {
  const box = $("story"), title = $("story-title");
  if (!box) return;
  const compact = state.phase === "advent";
  if (compact) { const side = document.querySelector(".side"); side.prepend(box); side.prepend(title); }
  else $("holding").before(title, box);
  box.classList.toggle("compact", compact);
  box.replaceChildren();
  const p = (k, cls) => el("p", cls ? { class: cls, text: t(k) } : { text: t(k) });
  const call = p("story_call", "story-call");
  if (compact) {
    box.append(call, p("story_1"), el("details", {}, el("summary", { text: t("story_more") }), p("story_2"), p("story_3"), castCards()));
  } else {
    appendAll(box, el("div", { class: "story-body" }, el("div", {}, call, p("story_1"), p("story_2"), p("story_3")), castCards()));
  }
}

// Once day 1 is out, Day 0 steps aside into a small tile under the calendar.
function renderPractice() {
  const box = $("practice");
  if (!box) return;
  box.replaceChildren();
  const d0 = state.data.days.find(x => x.day === 0);
  const show = !!d0 && isVisible(d0) && state.data.days.some(d => isChallengeDay(d) && isVisible(d));
  box.hidden = $("practice-title").hidden = !show;
  if (show) box.append(el("li", {}, visibleTile(d0)));
}

// A calendar tile of a day that is visible: stabilised (solution out), contained (a later challenge is out, its solution is not),
// open (the newest challenge) or preview (admin only).
function visibleTile(d) {
  const badge = (glyph, text) => el("span", { class: "state" }, el("span", { "aria-hidden": "true", text: glyph + " " }), bracketed(text));
  const kind = d.status === "solution" ? "stabilised" : isContained(d) ? "contained" : d.status === "challenge" ? "open" : "preview";
  const state_ = hasLetter(d) ? badge("✉", t("tile_letter")) : kind === "stabilised" ? badge("✓", t("tile_stabilised")) : kind === "contained" ? badge("◐", t("tile_contained")) : kind === "open" ? badge("●", t("tile_open")) : badge("○", t("tile_preview"));
  const tile = el("button", { type: "button", class: `tile ${kind}`, "data-fkey": "tile-" + d.day, title: pick(d.title) }, el("strong", { text: pad(d.day) }), el("span", { class: "t", text: pick(d.title) }), state_);
  tile.addEventListener("click", () => openModal(d));
  return tile;
}

// The countdown to the opening. The digits are hidden from screen readers (they would announce every second):
// they read the sentence with the date. With reduced motion the digits refresh every 15 seconds.
function stopCountdown() { if (state.timer) { clearInterval(state.timer); state.timer = 0; } }
function openingDate() {
  return new Intl.DateTimeFormat(state.lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", timeZone: "Europe/Paris" }).format(new Date(state.data.launch.opensAt));
}
function renderCountdown(box) {
  const opens = new Date(state.data.launch.opensAt);
  const nums = {};
  const list = el("ul", { class: "count", "aria-hidden": "true" });
  for (const u of ["d", "h", "m", "s"]) {
    nums[u] = el("strong", { text: "00" });
    list.append(el("li", {}, nums[u], el("span", { text: t("count_" + u) })));
  }
  const zero = el("p", { class: "count-label", text: t("count_zero") });
  zero.hidden = true;
  appendAll(box, list, zero);
  const tick = () => {
    const r = Math.max(0, opens.getTime() - Date.now());
    nums.d.textContent = pad(Math.floor(r / 86400000));
    nums.h.textContent = pad(Math.floor(r / 3600000) % 24);
    nums.m.textContent = pad(Math.floor(r / 60000) % 60);
    nums.s.textContent = pad(Math.floor(r / 1000) % 60);
    list.hidden = r === 0;
    zero.hidden = r !== 0;
    if (r === 0) stopCountdown();
  };
  tick();
  if (opens.getTime() > Date.now()) state.timer = setInterval(tick, state.motion ? 1000 : 15000);
}


function renderTiles() {
  const list = $("tiles");
  if (!list) return;
  list.replaceChildren();
  const byDay = new Map(state.data.days.map(d => [d.day, d]));
  // Three states, each with a text badge and a glyph (never colour alone): Unassessed, Incident open, Stabilised.
  // In admin mode a day that is not released yet shows its title as a "Preview".
  for (let n = 1; n <= state.data.totalDays; n++) {
    const d = byDay.get(n);
    const label = el("strong", { text: pad(n) });
    const badge = (glyph, text) => el("span", { class: "state" }, el("span", { "aria-hidden": "true", text: glyph + " " }), bracketed(text));
    let tile;
    if (d && isVisible(d)) tile = visibleTile(d);
    else tile = el("span", { class: "tile locked" }, label, badge("○", t("tile_unassessed")));
    list.append(el("li", {}, tile));
  }
}

function renderHere() {
  const here = $("here");
  if (!here) return;
  const released = state.data.days.filter(isVisible);
  const next = released.find(d => !state.done.has(d.day));
  here.replaceChildren();
  if (!released.length) here.textContent = t("here_empty");
  else if (!next) here.textContent = t("here_all");
  else {
    const b = el("button", { type: "button", class: "linklike", "data-fkey": "here", text: pick(next.goal) });
    b.addEventListener("click", () => openModal(next));
    here.append(`${t("here_next")} `, b);
  }
}



// ---- Journey: the days done, the stack and the student's private notes ----
// The student's notebook, independent of the per-day exercises/dayNN/journey.md that the reflect skill writes in the
// fork (nothing syncs between them, see tooling/CONVENTIONS.md). The browser keeps it in state.notes
// ({ "7": { surprise: "...", ... } }), saved as you type and never sent anywhere. "Save" downloads notebook.md, "Open"
// reads such a file back (an older journey.md too) and replaces the working copy.
const PROMPTS = ["surprise", "learned", "next"];
const NOTE_MAX = 2000;
const JOURNEY_MAX_CHARS = 200000;
const noteOf = (day, id) => (state.notes[day] && state.notes[day][id]) || "";

function setNote(day, id, text) {
  const mine = state.notes[day] || (state.notes[day] = {});
  if (text.trim()) mine[id] = text.slice(0, NOTE_MAX); else delete mine[id];
  if (!Object.keys(mine).length) delete state.notes[day];
  store.set("aoc26.journey", state.notes);
}

// A line of an answer that starts with "#" would read as a heading: escape it on the way out, undo it on the way in.
const escapeNote = text => text.replace(/^([ \t]*)#/gm, "$1\\#");
const unescapeNote = text => text.replace(/^([ \t]*)\\#/gm, "$1#");

function journeyDays() {
  return [...new Set([...state.done, ...Object.keys(state.notes).map(Number)])].filter(n => Number.isInteger(n)).sort((a, b) => a - b);
}

function journeyMarkdown() {
  const nbsp = state.lang === "fr" ? " " : "";
  const out = ["---", "advent-of-craft: 2026", `stack: ${state.stack}`, `done: [${[...state.done].sort((a, b) => a - b).join(", ")}]`, "---", "", `# ${t("md_title")}`, ""];
  for (const n of journeyDays()) {
    const info = state.data.days.find(d => d.day === n);
    out.push(`## ${t("day")} ${pad(n)}${info ? `${nbsp}: ${pick(info.title)}` : ""}`, "");
    if (info && pick(info.lesson)) out.push(`_${pick(info.lesson)}_`, "");
    for (const id of PROMPTS) {
      const text = noteOf(n, id).trim();
      if (text) out.push(`### ${t("prompts")[id]}`, "", escapeNote(text), "");
    }
  }
  return out.join("\n").trimEnd() + "\n";
}

// The question headings are matched in both languages, or by their short id (surprise, learned, next).
const normalize = s => s.toLowerCase().replace(/[\s ]+/g, " ").replace(/ ?\?$/, "").trim();
function promptId(heading) {
  const h = normalize(heading);
  for (const id of PROMPTS) {
    if (h === id || h === normalize(I18N.en.prompts[id]) || h === normalize(I18N.fr.prompts[id])) return id;
  }
  return null;
}

// Reads a journey.md: a small front matter (stack, done), then "## Day NN" sections holding "### question" answers.
// Anything it does not know is ignored. Throws on a file that is not a journey, or has days out of range.
function parseJourney(raw) {
  if (typeof raw !== "string" || raw.length > JOURNEY_MAX_CHARS) throw new Error("bad file");
  const lines = raw.replace(/\r\n?/g, "\n").split("\n");
  const meta = {};
  let i = 0, front = false;
  if (lines[0].replace(/^﻿/, "").trim() === "---") {
    const end = lines.findIndex((l, k) => k > 0 && l.trim() === "---");
    if (end < 0) throw new Error("bad front matter");
    for (const l of lines.slice(1, end)) { const m = l.match(/^([\w-]+):\s*(.*)$/); if (m) meta[m[1]] = m[2]; }
    i = end + 1; front = true;
  }
  const notes = {};
  let day = null, id = null, buf = [], sections = 0;
  const flush = () => {
    if (day !== null && id) {
      const text = unescapeNote(buf.join("\n")).trim();
      if (text) (notes[day] || (notes[day] = {}))[id] = text.slice(0, NOTE_MAX);
    }
    buf = [];
  };
  for (; i < lines.length; i++) {
    const line = lines[i];
    const d = line.match(/^##\s+(?:Day|Jour)\s+(\d{1,2})\b/i);
    if (d) { flush(); day = Number(d[1]); id = null; sections++; continue; }
    if (/^#{1,2}\s/.test(line)) { flush(); day = null; id = null; continue; }
    const q = line.match(/^###\s+(.+?)\s*$/);
    if (q) { flush(); id = day !== null ? promptId(q[1]) : null; continue; }
    if (id) buf.push(line);
  }
  flush();
  if (!front && !sections) throw new Error("not a journey");
  const max = state.data.totalDays;
  const dayOk = n => Number.isInteger(n) && n >= 0 && n <= max;   // 0 is the first practice, Day 0
  const done = [...new Set(String(meta.done || "").match(/\d+/g) || [])].map(Number);
  if (!done.every(dayOk) || !Object.keys(notes).every(k => dayOk(Number(k)))) throw new Error("day out of range");
  return { done, stack: stackOk((meta.stack || "").trim()) ? meta.stack.trim() : null, notes };
}

function snapshotJourney() {
  return { done: [...state.done], notes: JSON.parse(JSON.stringify(state.notes)), stack: state.stack };
}

function applyJourney(j) {
  state.done = new Set(j.done);
  state.notes = j.notes;
  if (j.stack) { state.stack = j.stack; store.set("aoc26.stack", j.stack); }
  store.set("aoc26.done", [...state.done]);
  store.set("aoc26.journey", state.notes);
}

function reflectBlock(d) {
  const count = () => PROMPTS.filter(id => noteOf(d.day, id).trim()).length;
  const summary = el("summary", { "data-fkey": "reflect-" + d.day });
  const paintSummary = () => { summary.textContent = `${t("notes_title")} (${count()}/${PROMPTS.length})`; };
  paintSummary();
  const box = el("details", { class: "reflect" }, summary);
  if (state.reflectOpen.has(d.day)) box.setAttribute("open", "");
  box.addEventListener("toggle", () => { box.open ? state.reflectOpen.add(d.day) : state.reflectOpen.delete(d.day); });
  for (const id of PROMPTS) {
    const fid = `note-${d.day}-${id}`;
    const ta = el("textarea", { id: fid, rows: "3", maxlength: String(NOTE_MAX), "data-fkey": fid });
    ta.value = noteOf(d.day, id);
    ta.addEventListener("input", () => { setNote(d.day, id, ta.value); paintSummary(); });
    box.append(el("div", { class: "field" }, el("label", { for: fid, text: t("prompts")[id] }), ta));
  }
  return box;
}

function renderJourney() {
  const ul = $("journey");
  if (!ul) return;
  ul.replaceChildren();
  const mine = state.data.days.filter(d => state.done.has(d.day) || state.notes[d.day]);   // notes stay visible on a day not marked done
  if (!mine.length) { ul.append(el("li", { class: "empty", text: t("journey_empty") })); return; }
  for (const d of mine) {
    const sys = state.data.systems.find(x => x.id === d.restores);
    ul.append(el("li", {}, pick(d.lesson),
      el("span", { class: "from", text: ` ${t("day")} ${pad(d.day)}, ${pick(d.title)}${sys && (sys.revealed || isReleased(d)) ? " · " + pick(sys.name) : ""}` }),
      reflectBlock(d)));
  }
}

function renderKit() {
  const ul = $("kit");
  if (!ul) return;
  ul.replaceChildren();
  const all = state.data.toolkit || [];
  const entries = all.filter(k => k.earnedOn === undefined);
  $("kit-title").hidden = all.length === 0;
  ul.closest("section").hidden = all.length === 0;
  const skillLink = k => linkOrLabel(toolkitUrl(`${k.id}/SKILL.md`), { class: "rowlink", target: "_blank", rel: "noopener" }, [t("kit_view"), el("span", { class: "sr-only", text: ` /${k.id}` })]);
  for (const k of entries) {
    ul.append(el("li", {},
      el("div", { class: "kit-head" }, el("code", { translate: "no", text: "/" + k.id }), el("span", { class: "kit-when", text: pick(k.when) })),
      el("p", { text: pick(k.what) }),
      skillLink(k)));
  }
  // The rack of earned skills: lit once earned, dimmed within reach, a silhouette until the day's solution is out.
  const rack = $("kit-earned");
  const earned = earnedEntries();
  rack.closest(".rack").hidden = earned.length === 0;
  rack.replaceChildren();
  const states = earned.map(earnedState);
  $("kit-earned-count").textContent = `${states.filter(s => s === "earned").length} / ${earned.length}`;
  earned.forEach((k, i) => {
    const st = states[i];
    const d = state.data.days.find(x => x.day === k.earnedOn);
    const sys = d && state.data.systems.find(s => s.id === d.restores);
    const from = `${t("day")} ${pad(k.earnedOn)}${st !== "locked" && sys && sys.name.en !== "?" ? " · " + pick(sys.name) : ""}`;
    const mark = el("span", { class: "rack-mark", "aria-hidden": "true", text: { earned: "✦", claim: "✦", reach: "◇", locked: "◌" }[st] });
    const label = el("span", { class: "sr-only", text: t("rack_state")[st] + ". " });
    if (st === "claim") {
      const btn = el("button", { type: "button", class: "btn claim", "data-fkey": "claim-" + k.id }, chestIcon(true, true), t("claim"));
      btn.addEventListener("click", () => claimReward(k));
      rack.append(el("li", { class: "claim" }, mark, el("div", {},
        el("div", { class: "kit-head" }, label, el("span", { class: "rack-hidden", text: t("rack_hidden") }), el("span", { class: "kit-when", text: from })),
        btn)));
      return;
    }
    if (st === "locked") {
      rack.append(el("li", { class: "locked" }, mark, el("div", {}, label, el("span", { class: "rack-blank", "aria-hidden": "true" }), el("span", { class: "kit-when", text: from }))));
      return;
    }
    rack.append(el("li", { class: st }, mark, el("div", {},
      el("div", { class: "kit-head" }, label, el("code", { translate: "no", text: "/" + k.id }), el("span", { class: "kit-when", text: from })),
      el("p", { text: st === "earned" ? pick(k.what) : I18N[state.lang].rack_reach(pad(k.earnedOn)) }),
      st === "earned" ? skillLink(k) : null)));
  });
  const more = $("kit-more");
  const url = toolkitUrl(state.lang === "fr" ? "README.md" : "README_EN.md");
  more.textContent = t("kit_more");
  if (url) more.href = url; else { more.removeAttribute("href"); more.setAttribute("aria-disabled", "true"); more.classList.add("disabled"); }
}

function setupBackup() {
  const msg = $("my-msg"), exp = $("my-export"), imp = $("my-import"), copy = $("my-copy");
  if (!msg || !exp || !imp) return;
  exp.addEventListener("click", () => {
    const a = el("a", { href: URL.createObjectURL(new Blob([journeyMarkdown()], { type: "text/markdown;charset=utf-8" })), download: "notebook.md" });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  if (copy) copy.addEventListener("click", async () => {
    if (!journeyDays().length) { msg.textContent = t("my_nothing_to_copy"); return; }
    try { await navigator.clipboard.writeText(journeyMarkdown()); msg.textContent = t("my_copied"); }
    catch { msg.textContent = t("my_copy_fail"); }
  });
  imp.addEventListener("change", async () => {
    const file = imp.files && imp.files[0];
    if (!file) return;
    try {
      const j = parseJourney(await file.text());
      const before = snapshotJourney();
      applyJourney(j);
      render();
      const undo = el("button", { type: "button", class: "linklike", "data-fkey": "my-undo", text: t("my_undo") });
      undo.addEventListener("click", () => { applyJourney(before); render(); msg.textContent = t("my_restored"); });
      msg.replaceChildren(`${I18N[state.lang].my_opened(j.done.length)} `, undo);
    } catch { msg.textContent = t("my_import_bad"); }
    imp.value = "";
  });
}

// ---- Dashboard (my.html) ----
function renderMyStack() {
  const box = $("my-stack");
  if (!box) return;
  box.replaceChildren();
  for (const [key, label] of STACKS) {
    const b = el("button", { type: "button", class: "stack", "data-fkey": "my-stack-" + key, "aria-pressed": String(state.stack === key), text: label });
    b.addEventListener("click", () => { state.stack = key; store.set("aoc26.stack", key); render(); });
    box.append(b);
  }
}

// The mark of a day that comes with a skill, next to its title: a muted chest (a skill to earn), a lit chest to click
// (a reward waiting to be claimed), or a star (earned).
function prizeMark(d) {
  const k = earnedEntries().find(x => x.earnedOn === d.day);
  if (!k) return null;
  const st = earnedState(k);
  const tip = I18N[state.lang].prize_tip[st](pad(d.day));
  if (st === "claim") {
    const btn = el("button", { type: "button", class: "row-prize claim", "data-fkey": "prize-" + d.day, "aria-label": tip, title: tip }, chestIcon(true, true));
    btn.addEventListener("click", () => claimReward(k));
    return btn;
  }
  if (st === "earned") return el("span", { class: "row-prize earned", title: tip }, el("span", { "aria-hidden": "true", text: "✦" }), el("span", { class: "sr-only", text: tip }));
  return el("span", { class: "row-prize", title: tip }, chestIcon(true, true), el("span", { class: "sr-only", text: tip }));
}

function renderMyDays() {
  const list = $("my-days");
  if (!list) return;
  list.replaceChildren();
  const days = state.data.days.filter(isVisible);
  if (!days.length) { list.append(el("li", { class: "empty", text: t("none_yet") })); return; }
  for (const d of days) {   // a row is the day, its title (opens the modal with every resource) and "done"
    const isDone = state.done.has(d.day);
    const title = el("button", { type: "button", class: "linklike", "data-fkey": "row-" + d.day, text: pick(d.title) });
    title.addEventListener("click", () => openModal(d));
    const prize = prizeMark(d);
    const toggle = el("button", { type: "button", class: "btn", "data-fkey": "row-done-" + d.day,
      "aria-label": `${isDone ? t("unmark_done") : t("mark_done")}, ${t("day")} ${pad(d.day)}`, text: isDone ? t("unmark_done") : t("mark_done") });
    toggle.addEventListener("click", () => toggleDone(d.day));
    list.append(el("li", { class: "row" + (isDone ? " done" : "") },
      numBlock(d, true),
      el("div", { class: "rowmain" }, title, isDone ? el("span", { class: "tick", "aria-hidden": "true", text: " \u2713" }) : null, prize),
      toggle));
  }
}


// Story figures, purely visual. Letters arrive at a rate that ramps up from the first to the last day of the
// edition, so the total keeps climbing and the town feels busier as December goes on. It is a pure function of the
// clock (no storage, nothing tracked): reloading shows the same value for the same moment.
const TOWN = {
  crisisStart: Date.UTC(2026, 10, 1),   // the water crisis begins
  firstDay: Date.UTC(2026, 11, 1),      // first day of the calendar
  lastDay: Date.UTC(2026, 11, 24),      // last day of the calendar
  rateFirst: 2,                         // letters per second at the start
  rateLast: 24                          // letters per second at the end
};

function lettersAt(now) {
  const { crisisStart: T0, firstDay: S, lastDay: E, rateFirst: r0, rateLast: r1 } = TOWN;
  const sec = ms => Math.max(0, ms) / 1000;
  const span = sec(E - S);
  const before = sec(Math.min(now, S) - T0) * r0;                    // flat rate before day 1
  const inside = sec(Math.min(Math.max(now, S), E) - S);             // seconds inside the calendar
  const ramp = r0 * inside + ((r1 - r0) * inside * inside) / (2 * span);
  const after = sec(now - E) * r1;                                   // flat rate after the last day
  return Math.floor(before + ramp + after);
}

function townFigures(level, now = Date.now()) {
  const letters = lettersAt(now);
  return {
    letters,
    gifts: Math.floor(letters * (0.04 + 0.6 * level)),
    elves: Math.round(12 + 88 * level)
  };
}

let townTimer = null;
function renderTown(level) {
  const dl = $("town-stats");
  if (!dl) return;
  dl.replaceChildren();
  const cells = {};
  for (const key of ["letters", "gifts", "elves"]) {
    cells[key] = el("dd", {});
    dl.append(el("div", {}, el("dt", { text: t(key) }), cells[key]));
  }
  const paint = () => {
    const f = townFigures(level);
    for (const key of Object.keys(cells)) cells[key].textContent = f[key].toLocaleString(state.lang);
  };
  paint();
  clearInterval(townTimer);
  if (state.motion) townTimer = setInterval(() => { if (!document.hidden) paint(); }, 700);
}

// The tube and its systems. Used twice: the public gauge (the team's story progress) and the dashboard gauge (the
// systems this student restored). `restored` is a Set of system ids. The water rises from its previous level, so
// marking a day done on the dashboard visibly fills the tube.
const gaugeLevels = {};

function drawGauge(box, captionEl, restored, captionText, key, inProgress = new Set()) {
  const { systems } = state.data;
  box.replaceChildren();
  const col = side => {
    const c = el("div", { class: `col ${side}` });
    for (const s of systems.filter(s => s.side === side)) {
      const ok = restored.has(s.id);
      const wip = !ok && inProgress.has(s.id);
      const shown = s.revealed || ok || wip;
      const status = ok ? t("sys_restored") : wip ? t("sys_progress") : shown ? t("sys_pending") : t("sys_hidden");
      c.append(el("div", { class: "system" + (ok ? " restored" : wip ? " progress" : "") },
        el("div", { class: "dot", "aria-hidden": "true", text: ok ? "✓" : wip ? "…" : "?" }),
        shown ? el("span", { text: pick(s.name) }) : null,
        el("span", { class: "sr-only", text: shown ? ", " + status : status })));
    }
    return c;
  };
  const level = systems.length ? Math.round((restored.size / systems.length) * 100) : 0;
  const water = el("div", { class: "water fill" });
  water.style.transform = `scaleY(${(gaugeLevels[key] || 0) / 100})`;
  gaugeLevels[key] = level;
  requestAnimationFrame(() => requestAnimationFrame(() => { water.style.transform = `scaleY(${level / 100})`; }));
  box.append(col("left"), el("div", { class: "tube", role: "img", "aria-label": `${t("water_level")} ${level}%` }, water), col("right"));
  captionEl.textContent = captionText(restored.size, systems.length);
  return level;
}

function renderGauge() {
  const box = $("gauge");
  if (!box) return;
  // Story progress only: a system is in progress from its first released incident, restored once the author confirmed
  // it with a solution (systemRestored).
  const { restored, inProgress } = teamSystems();
  const level = drawGauge(box, $("gauge-caption"), restored, I18N[state.lang].caption, "public", inProgress);
  renderTown(level / 100);
}

// Dashboard: a system comes back on when the student marks done the day whose solution brought it back
// (systemRestored); it is in progress while one of its challenges is open or once the student marked one of its days done.
function renderMyGauge() {
  const box = $("my-gauge");
  if (!box) return;
  const { restored, inProgress } = systemStates(
    d => state.done.has(d.day) && hasSolution(d) && d.systemRestored === true,
    d => !hasSolution(d) || state.done.has(d.day));
  drawGauge(box, $("my-gauge-caption"), restored, I18N[state.lang].my_caption, "my", inProgress);
}

function renderStatic() {
  document.documentElement.lang = state.lang;
  const langBtn = document.getElementById("lang");
  langBtn.textContent = state.lang === "fr" ? "EN" : "FR";
  langBtn.setAttribute("aria-label", state.lang === "fr" ? "EN, English" : "FR, Français");
  langBtn.lang = state.lang === "fr" ? "en" : "fr";
  for (const n of document.querySelectorAll("[data-i18n]")) n.textContent = t(n.dataset.i18n);
  // The footer link only exists when the public repository URL is valid.
  const publicBase = state.data && cleanRepo(state.data.repoUrl);
  for (const n of document.querySelectorAll("[data-i18n-html]")) {
    n.innerHTML = publicBase ? t(n.dataset.i18nHtml).replace("REPO", publicBase) : "";
  }
  const banner = document.getElementById("admin-banner");
  banner.hidden = !state.admin;
  banner.textContent = t("admin_banner") + (state.today !== null ? " " + t("today_banner").replace(/\bN\b/g, String(state.today)) + (state.evening ? " " + t("today_evening").replace(/\bN\+1\b/g, String(state.today + 1)).replace(/\bN\b/g, String(state.today)) : "") : "");
  // The simulated date follows the visitor from one page to the other.
  const carried = { today: state.today !== null ? String(state.today) + (state.evening ? "+" : "") : null, phase: state.admin ? new URLSearchParams(location.search).get("phase") : null };
  for (const a of document.querySelectorAll("a.navlink")) {
    const u = new URL(a.getAttribute("href"), "http://x/");
    for (const [k, v] of Object.entries(carried)) { if (v) u.searchParams.set(k, v); else u.searchParams.delete(k); }
    a.setAttribute("href", u.pathname.slice(1) + u.search);
    // The dashboard opens later than the calendar: until then nobody is sent there.
    if (PAGE === "public") a.hidden = !dashboardOpen();
  }
}

// ?today=N (admin only) plays the calendar as it looks on day N: day N is open, earlier days have their
// solution, later days are hidden. Only the statuses change, in memory. Nothing is stored or published.
// Which phase the page plays. The public follows data.launch. An organizer sees the whole site, and ?phase=holding|countdown|students|advent previews one.
function resolvePhase(data) {
  if (state.admin) { const q = new URLSearchParams(location.search).get("phase"); return state.today === null && PHASES.includes(q) ? q : "advent"; }
  return data.launch && PHASES.includes(data.launch.phase) ? data.launch.phase : "advent";
}

// The door code. Before the calendar opens, whoever solved Alberon's test types the code (or follows a link that holds it) and
// gets into the control center early: the page then plays the students phase for this visitor. Only the SHA-256 of the code is
// in the data, and this is a game, not security (the repository is public). An organizer previews it with ?phase=holding or
// countdown, plus ?door=open (the message of Alberon), ?door=closed (a visitor without the code), ?door=wrong (the note after a wrong link) or ?door=0 (forget the visit).
function normaliseCode(v) { return String(v || "").trim().toUpperCase().replace(/[\s-]+/g, ""); }
async function hashCode(v) {
  if (!(window.crypto && crypto.subtle && window.TextEncoder)) return null;
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(normaliseCode(v)));
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, "0")).join("");
}
const doorHash = () => state.data && state.data.launch && state.data.launch.door && state.data.launch.door.hash;
async function codeIsRight(code) { const h = await hashCode(code); return !!h && h === doorHash(); }
async function resolveDoor(data) {
  const base = state.phase;   // the phase before the door
  state.door = "off";
  const q = new URLSearchParams(location.search).get("door");
  if (!["holding", "countdown"].includes(base) || !(doorHash() || (state.admin && q !== null))) return;
  if (q === "0") store.set("aoc26.door", false);
  const frag = /^#door=(.*)$/.exec(location.hash);
  let mode = "closed";
  if (frag) {
    const right = await codeIsRight(decodeURIComponent(frag[1]));
    if (right) { store.set("aoc26.door", true); state.doorFresh = true; } else mode = "wrong";
    history.replaceState(null, "", location.pathname + location.search);   // the code does not stay in the address bar
  }
  if (store.get("aoc26.door", false) === true && doorHash() && mode !== "wrong") mode = "open";
  if (state.admin && q === "open") { mode = "open"; state.doorFresh = true; }
  if (state.admin && q === "wrong") mode = "wrong";
  state.door = mode;
  if (mode === "open") state.phase = "students";
}
// Alberon's message is a pop-up, so the page behind keeps its layout. It shows after a right code, and to a visitor who arrived
// without one (a note, every visit); someone coming back with the door already open is not interrupted.
function renderDoorNote() {
  const open = state.door === "open";
  if (state.door === "off" || !$("door-dialog")) return;
  $("door-note-title").textContent = t(open ? "door_congrats_title" : "door_mistake_title");
  $("door-note-text").textContent = open ? t("door_congrats").replace("DATE", openingDate()) : t(state.door === "wrong" ? "door_nice_try" : "door_mistake");
  $("door-note-ps").textContent = open ? "" : t("door_ps");
  $("door-ok").textContent = t(open ? "door_go" : "door_home");
  $("door-img").hidden = !open;
}
function showDoorNote() {
  const dlg = $("door-dialog");
  if (!dlg || state.door === "off" || dlg.open) return;
  renderDoorNote();
  dlg.showModal();
}
function setupDoorForm() {
  const dlg = $("door-dialog");
  if (dlg) {
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    // Gently: someone who arrived without the code is sent back to the home page of the community. Esc or a click outside only closes.
    $("door-ok").addEventListener("click", () => { dlg.close(); if (state.door === "closed" || state.door === "wrong") location.href = HOME_URL; });
  }
  const form = $("band-door");
  if (!form) return;
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const input = $("door-input"), msg = $("door-msg");
    if (await codeIsRight(input.value)) { store.set("aoc26.door", true); state.door = "open"; state.phase = "students"; msg.textContent = ""; render(); showDoorNote(); return; }
    msg.textContent = t("door_wrong");
    input.focus();
  });
  if (!(window.crypto && crypto.subtle)) form.dataset.nocrypto = "1";   // very old browser: the page only waits for the opening
}

// Admin only, to try the picture behind the band: ?bandop=0..100 (brightness, default 40), ?bandx=0..100 and ?bandy=0..100
// (where the picture sits, default 100 and 35), ?bandzoom=100..300 (size in percent of the band width, default 115).
function tuneBand() {
  const hero = document.querySelector(".hero");
  if (!state.admin || !hero) return;
  const q = new URLSearchParams(location.search);
  const num = (k, min, max) => { const v = q.get(k); const n = v === null || v.trim() === "" ? NaN : Number(v); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : null; };
  const set = (name, v) => { if (v !== null) hero.style.setProperty(name, v); };
  const op = num("bandop", 0, 100), x = num("bandx", 0, 100), y = num("bandy", 0, 100), z = num("bandzoom", 100, 300);
  set("--band-op", op === null ? null : String(op / 100));
  set("--band-x", x === null ? null : x + "%");
  set("--band-y", y === null ? null : y + "%");
  set("--band-size", z === null ? null : z + "% auto");
}

function applyToday(data) {
  const raw = new URLSearchParams(location.search).get("today");
  // today=N+ plays the evening of day N (after 21:00): day N+1 is out too, and day N still waits for its solution.
  // A typed ?today=1+ reaches us as "1 " (a + in a query is a space); the links we write carry %2B. Both mean the evening.
  const evening = raw !== null && /[+ ]$/.test(raw);
  const n = raw === null || raw.trim() === "" ? NaN : Number(evening ? raw.slice(0, -1) : raw);   // today=0 is a day: the first practice
  if (!state.admin || !Number.isInteger(n) || n < 0 || n > data.totalDays || (evening && n >= data.totalDays)) return;
  state.today = n;
  state.evening = evening;
  for (const d of data.days) d.status = d.day < n ? "solution" : d.day === n || (evening && d.day === n + 1) ? "challenge" : "upcoming";
}

function render() {
  // Rebuilding the page replaces the focused button: remember it and focus its twin afterwards.
  const focused = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.fkey;
  document.body.dataset.phase = state.phase;
  const locked = PAGE === "my" && !dashboardOpen();
  document.body.dataset.locked = String(locked);
  if ($("holding")) $("holding").hidden = state.phase !== "holding";
  renderDoorNote();
  if ($("my-locked")) $("my-locked").hidden = !locked;
  renderStatic();
  renderStory();
  renderBand();
  renderToday();
  renderPractice();
  const open = state.openDay != null && state.data.days.find(x => x.day === state.openDay);
  if (open && document.getElementById("modal").open) fillModal(open);
  renderTiles();
  renderHere();
  renderJourney();
  renderMyStack();
  renderMyDays();
  renderGauge();
  renderMyGauge();
  renderLearnings();
  renderKit();
  if (focused) {
    const again = document.querySelector(`[data-fkey="${focused}"]`);
    if (again) again.focus();
  }
}

{
  const dlg = document.getElementById("modal");
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { state.openDay = null; setDayParam(null); });
}

document.getElementById("lang").addEventListener("click", () => {
  state.lang = state.lang === "fr" ? "en" : "fr";
  store.set("aoc26.lang", state.lang);
  render();
});

// Opened from the disk (file://) the browser blocks fetch(). The fallback is days.local.js, written by
// "node tooling/site-data.js local", loaded only in that case so the public site never asks for it.
function loadData() {
  return fetch("days.json")
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .catch(err => {
      if (location.protocol !== "file:") throw err;
      return new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "days.local.js";
        s.onload = () => window.AOC_DAYS_LOCAL ? resolve(window.AOC_DAYS_LOCAL) : reject(err);
        s.onerror = () => reject(err);
        document.head.append(s);
      });
    });
}

// The fixed texts do not need the data: show them even if the data cannot load.
renderStatic();

loadData()
  .then(async data => {
    state.data = data;
    // A remembered preview flag or ?admin=1 must not disable links on a public export.
    // Export filtering, not this UI flag, is the boundary keeping unreleased content private.
    state.admin = state.admin && !!cleanRepo(data.adminRepoUrl);
    applyToday(data);
    state.phase = resolvePhase(data);
    await resolveDoor(data);
    setupDoorForm();
    tuneBand();
    render(); setupBackup();
    if (state.door === "closed" || state.door === "wrong" || (state.door === "open" && state.doorFresh)) showDoorNote();
    // Deep link: ?day=11 opens that challenge (only if it is visible in the current mode).
    const n = Number(new URLSearchParams(location.search).get("day"));
    const d = n && data.days.find(x => x.day === n && isVisible(x));
    if (d) openModal(d);
    else if (location.hash === "#journey-title") showJourney();   // the page is filled now: go where the letter sends
  })
  .catch(err => {
    console.error("Could not start the page:", err);
    document.body.dataset.phase = "error";
    if ($("story")) $("story").hidden = $("story-title").hidden = true;
    const box = $("today") || $("my-days") || $("main");
    box.classList.add("empty");
    box.replaceChildren(el("p", { role: "alert", text: t(location.protocol === "file:" ? "load_error_file" : "load_error") }));
  });

// Snow: a few slow flakes behind the page. Off for reduced motion.
function refreshSnowColor() {
  const cv = document.getElementById("snow");
  if (!cv) return;
  snow.rgb = getComputedStyle(cv).getPropertyValue("--snow").trim().replace(/ +/g, ",") || "255,255,255";
}

function setSnow(on) {
  const cv = document.getElementById("snow");
  if (!cv || !cv.getContext) return;
  if (!on) {
    cancelAnimationFrame(snow.raf);
    snow.raf = 0;
    if (snow.ctx) snow.ctx.clearRect(0, 0, snow.w, snow.h);
    return;
  }
  if (snow.raf) return;
  snow.ctx = snow.ctx || cv.getContext("2d");
  const flake = anywhere => ({ x: Math.random() * snow.w, y: anywhere ? Math.random() * snow.h : -6, r: 0.8 + Math.random() * 1.7, v: 0.25 + Math.random() * 0.5, p: Math.random() * 6.28, s: 0.008 + Math.random() * 0.012 });
  function resize() {
    const k = window.devicePixelRatio || 1;
    snow.w = window.innerWidth; snow.h = window.innerHeight;
    cv.width = snow.w * k; cv.height = snow.h * k;
    snow.ctx.setTransform(k, 0, 0, k, 0, 0);
    snow.flakes = Array.from({ length: Math.round(Math.min(70, snow.w / 18)) }, () => flake(true));
    refreshSnowColor();
  }
  function frame() {
    const { ctx, w, h } = snow;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(" + snow.rgb + ",0.5)";
    for (const f of snow.flakes) {
      f.y += f.v; f.p += f.s;
      const x = f.x + Math.sin(f.p) * 14;
      if (f.y > h + 6) Object.assign(f, flake(false));
      ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.283); ctx.fill();
    }
    snow.raf = requestAnimationFrame(frame);
  }
  if (!snow.listening) { window.addEventListener("resize", resize); snow.listening = true; }
  resize();
  snow.raf = requestAnimationFrame(frame);
}
setSnow(state.motion);
