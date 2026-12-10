// =========================
// Translations (English / Norwegian Bokmål)
// =========================
const TRANSLATIONS = {
  en: {
    pageTitle: "Mykhailo Kindratko — IT Student & Web Developer",
    "nav.about": "01. About",
    "nav.skills": "02. Skills",
    "nav.projects": "03. Projects",
    "nav.experience": "04. Experience",
    "nav.contact": "05. Contact",
    "cta.cvShort": "CV (PDF) ↓",

    "hero.badge": "STATUS: SEEKING IT INTERNSHIP // MOSS, NO",
    "hero.titleLine1": "IT STUDENT BUILDING",
    "hero.titleLine2": "WEB & PYTHON",
    "hero.subtitle":
      "I'm Mykhailo Kindratko, a Vg2 Information Technology student at Kirkeparken High School in Moss. Focused on practical web development (HTML, CSS, JS, PHP, SQL) and Python programming.",
    "hero.btnProjects": "View Projects →",
    "hero.btnCv": "Download CV (PDF) ↓",
    "hero.btnContact": "Get in Touch",

    "stats.school": "IT · Kirkeparken vgs",
    "stats.repos": "Public GitHub Repos",
    "stats.langs": "Languages · UA / EN / NO",

    "about.eyebrow": "[01] ABOUT",
    "about.title": "DEDICATED IT STUDENT & BUILDER",
    "about.photoTag": "VERIFIED",
    "about.photoRole": "IT Student · Moss, Norway",
    "about.openCv": "Open Full CV (PDF) ↗",
    "about.p1":
      "I am an engaged and eager-to-learn Vg2 Information Technology student at Kirkeparken High School (Kirkeparken videregående skole) in Moss, Norway. I have a strong passion for IT, especially web development with HTML, CSS, JavaScript, and PHP alongside Python programming.",
    "about.p2":
      "In my spare time, I actively work on my own IT projects to sharpen my practical skills across code, databases, and networking. I am currently looking for an exciting internship opportunity at an IT company where I can contribute, learn from experienced engineers, and grow professionally.",
    "about.c1Title": "Web Development",
    "about.c1Desc":
      "Building responsive, structured websites and interactive applications using HTML, CSS, JavaScript, and PHP.",
    "about.c2Title": "Programming & Data",
    "about.c2Desc":
      "Writing clean Python scripts, CLI tools, and apps backed by structured SQL databases and Git version control.",
    "about.c3Title": "IT & Networking",
    "about.c3Desc":
      "Hands-on school experience with network architecture in Cisco Packet Tracer as well as media editing in Premiere Pro.",

    "skills.eyebrow": "[02] SKILLS & LANGUAGES",
    "skills.title": "TOOLS, CODE & LANGUAGES",
    "skills.g1": "Web & Programming",
    "skills.g2": "Tools & Infrastructure",
    "skills.g3": "Languages",
    "skills.langUa": "Ukrainian — Native",
    "skills.langEn": "English — Fluent",
    "skills.langNo": "Norwegian — Fluent / Good",

    "projects.eyebrow": "[03] PROJECTS",
    "projects.title": "PERSONAL IT WORK",
    "projects.fAll": "All (10)",
    "projects.fWeb": "Web & JS",
    "projects.fPython": "Python & CLI",
    "projects.fGames": "Games",
    "projects.details": "Details →",
    "projects.repoBtn": "GitHub Repo ↗",
    projectsShowMore: "Show More Projects",
    projectsShowLess: "Show Less ↑",

    "p.cv-builder.meta": "WEB APP · JAVASCRIPT",
    "p.cv-builder.desc":
      "A web application for creating, customizing, and exporting structured CVs and resumes directly from the browser.",
    "p.cpu-mem-usage.meta": "PYTHON CLI · MONITORING",
    "p.cpu-mem-usage.desc":
      "Lightweight cross-platform Python CLI utility that monitors CPU load and physical memory in real time with a custom terminal loading animation.",
    "p.cross-platform-file-finder.meta": "PYTHON CLI · AUTOMATION",
    "p.cross-platform-file-finder.desc":
      "Cross-platform Python CLI script for searching files across the filesystem with directory exclusion rules and time-based filtering.",
    "p.clicker-game.meta": "BROWSER GAME · JS",
    "p.clicker-game.desc":
      "Interactive browser clicker game website featuring incremental score progression, responsive controls, and dynamic JavaScript state updates.",
    "p.rock-paper-scissors-game.meta": "BROWSER GAME · JS",
    "p.rock-paper-scissors-game.desc":
      "Interactive Rock Paper Scissors web application with a clean interface, instant round evaluation, and live player-vs-computer score tracking.",
    "p.kalkulator.meta": "WEB UTILITY · JS",
    "p.kalkulator.desc":
      "Browser-based calculator built with JavaScript, delivering crisp arithmetic handling, clean button layout, and instant display feedback.",
    "p.download-organizer.meta": "PYTHON · AUTOMATION",
    "p.download-organizer.desc":
      "Python automation tool that scans messy download directories and automatically routes files into organized folders by category.",
    "p.file-sorting.meta": "PYTHON · FILE UTILITY",
    "p.file-sorting.desc":
      "Automated Python file organizer that detects file extensions and sorts local directories into a clean, maintainable folder structure.",
    "p.js-html-css-practice.meta": "FRONTEND · STUDY LAB",
    "p.js-html-css-practice.desc":
      "Repository of JavaScript scripts, HTML & CSS websites, and responsive front-end mini-projects created throughout IT studies.",
    "p.python-practice.meta": "PYTHON · STUDY LAB",
    "p.python-practice.desc":
      "Collection of Python scripts, logic exercises, and small programming projects built during IT coursework and independent practice.",

    "exp.eyebrow": "[04] EXPERIENCE & EDUCATION",
    "exp.title": "WORK & STUDIES LOG",
    "exp.e1Date": "06/2026 — PRESENT",
    "exp.e1Role": "On-Call Store Associate (Tilkallingsvikar)",
    "exp.e1Org": "SPAR // Work Experience",
    "exp.e1Desc":
      "Continued as an on-call employee following a successful work placement. Reliable team member handling customer service, daily store operations, and flexible shift coverage.",
    "exp.e2Role": "Work Placement (Praksis)",
    "exp.e2Org": "SPAR // Work Experience",
    "exp.e2Desc":
      "Completed an eight-month practical placement developing strong workplace discipline, communication in Norwegian, customer care, and teamwork in a fast-paced retail environment.",
    "exp.e3Date": "08/2025 — PRESENT",
    "exp.e3Role": "Vg2 Information Technology",
    "exp.e3Org": "Kirkeparken videregående skole // Moss, Norway",
    "exp.e3Desc":
      "Upper secondary specialization in Information Technology covering web development (HTML, CSS, JavaScript, PHP), SQL databases, Python programming, Git workflows, and computer networking.",

    "contact.eyebrow": "[05] CONTACT",
    "contact.title": "LET'S CONNECT",
    "contact.desc":
      "Looking for an eager and reliable IT intern in Moss or nearby? Reach out by email, phone, or the form below.",
    "contact.emailLabel": "EMAIL",
    "contact.copyBtn": "COPY",
    "contact.phoneLabel": "PHONE",
    "contact.linksLabel": "GITHUB, CV & ADDRESS",
    "contact.cvBtn": "Download CV (PDF) ↓",

    "form.header": "DIRECT MESSAGE // EMAIL DISPATCH",
    "form.nameLabel": "YOUR NAME",
    "form.namePh": "Name or Company",
    "form.emailLabel": "EMAIL",
    "form.emailPh": "you@company.no",
    "form.msgLabel": "MESSAGE",
    "form.msgPh": "Write about an IT internship, project, or opportunity...",
    "form.submit": "Send via Email →",
    "form.note":
      "Opens your email client pre-addressed to kindratkomisha@gmail.com with your message ready to send.",

    "footer.top": "BACK TO TOP ↑",
    "modal.openGithub": "Open on GitHub ↗",
    "modal.discuss": "Discuss Project",

    toastCopied: "Email copied to clipboard",
    toastFillAll: "Please fill in all fields",
    toastInvalidEmail: "Please enter a valid email address",
    toastMailOpened: "Opening your email app addressed to kindratkomisha@gmail.com",
    mailSubjectPrefix: "Portfolio Contact from"
  },

  no: {
    pageTitle: "Mykhailo Kindratko — IT-elev & Webutvikler",
    "nav.about": "01. Om meg",
    "nav.skills": "02. Ferdigheter",
    "nav.projects": "03. Prosjekter",
    "nav.experience": "04. Erfaring",
    "nav.contact": "05. Kontakt",
    "cta.cvShort": "CV (PDF) ↓",

    "hero.badge": "STATUS: SØKER IT-PRAKSISPLASS // MOSS, NO",
    "hero.titleLine1": "IT-ELEV INNEN",
    "hero.titleLine2": "WEB & PYTHON",
    "hero.subtitle":
      "Jeg er Mykhailo Kindratko, en engasjert og lærevillig Vg2-elev innen informasjonsteknologi ved Kirkeparken vgs i Moss. Fokus på webutvikling (HTML, CSS, JS, PHP, SQL) og Python-programmering.",
    "hero.btnProjects": "Se prosjekter →",
    "hero.btnCv": "Last ned CV (PDF) ↓",
    "hero.btnContact": "Ta kontakt",

    "stats.school": "IT · Kirkeparken vgs",
    "stats.repos": "Offentlige GitHub-repoer",
    "stats.langs": "Språk · UA / EN / NO",

    "about.eyebrow": "[01] OM MEG",
    "about.title": "ENGASJERT IT-ELEV & UTVIKLER",
    "about.photoTag": "VERIFISERT",
    "about.photoRole": "IT-elev · Moss, Norge",
    "about.openCv": "Åpne full CV (PDF) ↗",
    "about.p1":
      "Jeg er en engasjert og lærevillig Vg2-elev innen informasjonsteknologi ved Kirkeparken videregående skole i Moss. Jeg har en sterk lidenskap for IT, spesielt innen webutvikling (HTML, CSS, JavaScript og PHP) og programmering i Python.",
    "about.p2":
      "På fritiden driver jeg aktivt med egne IT-prosjekter for å styrke mine praktiske ferdigheter innen kode, databaser og nettverk. Nå søker jeg en spennende praksisplass eller læreplass hos en IT-bedrift der jeg kan bidra og utvikle meg videre.",
    "about.c1Title": "Webutvikling",
    "about.c1Desc":
      "Lager responsive, ryddige nettsider og interaktive webapplikasjoner med HTML, CSS, JavaScript og PHP.",
    "about.c2Title": "Programmering & Data",
    "about.c2Desc":
      "Utvikler rene Python-skript, CLI-verktøy og løsninger med SQL-databaser og versjonskontroll i Git.",
    "about.c3Title": "IT & Nettverk",
    "about.c3Desc":
      "Praktisk erfaring fra skolen med nettverksarkitektur i Cisco Packet Tracer samt videoredigering i Premiere Pro.",

    "skills.eyebrow": "[02] FERDIGHETER & SPRÅK",
    "skills.title": "VERKTØY, KODE & SPRÅK",
    "skills.g1": "Web & Programmering",
    "skills.g2": "Verktøy & Infrastruktur",
    "skills.g3": "Språk",
    "skills.langUa": "Ukrainsk — Førstespråk",
    "skills.langEn": "Engelsk — Flytende",
    "skills.langNo": "Norsk — Flytende / Godt",

    "projects.eyebrow": "[03] PROSJEKTER",
    "projects.title": "EGNE IT-PROSJEKTER",
    "projects.fAll": "Alle (10)",
    "projects.fWeb": "Web & JS",
    "projects.fPython": "Python & CLI",
    "projects.fGames": "Spill",
    "projects.details": "Detaljer →",
    "projects.repoBtn": "GitHub-repo ↗",
    projectsShowMore: "Vis flere prosjekter",
    projectsShowLess: "Vis færre ↑",

    "p.cv-builder.meta": "WEBAPP · JAVASCRIPT",
    "p.cv-builder.desc":
      "En webapplikasjon for å lage, tilpasse og eksportere strukturerte CV-er direkte i nettleseren.",
    "p.cpu-mem-usage.meta": "PYTHON CLI · OVERVÅKING",
    "p.cpu-mem-usage.desc":
      "Lett, kryssplattform Python CLI-verktøy som overvåker CPU-bruk og fysisk minne i sanntid med egen terminalanimasjon.",
    "p.cross-platform-file-finder.meta": "PYTHON CLI · AUTOMATISERING",
    "p.cross-platform-file-finder.desc":
      "Kryssplattform Python CLI-skript for raskt filsøk på tvers av systemet med mappeekskludering og tidsfiltrering.",
    "p.clicker-game.meta": "NETTLESERSPILL · JS",
    "p.clicker-game.desc":
      "Interaktivt klikkerspill i nettleseren med stegvis progresjon, responsiv styring og dynamisk JavaScript-logikk.",
    "p.rock-paper-scissors-game.meta": "NETTLESERSPILL · JS",
    "p.rock-paper-scissors-game.desc":
      "Interaktiv Stein, saks, papir-webapp med rent grensesnitt, umiddelbar rundevisning og poengoversikt.",
    "p.kalkulator.meta": "WEBVERKTØY · JS",
    "p.kalkulator.desc":
      "Nettleserbasert kalkulator laget i JavaScript med ryddig knappeoppsett og pålitelig regnelogikk.",
    "p.download-organizer.meta": "PYTHON · AUTOMATISERING",
    "p.download-organizer.desc":
      "Python-verktøy som skanner rotete nedlastingsmapper og sorterer filer automatisk i oversiktlige kategorimapper.",
    "p.file-sorting.meta": "PYTHON · FILVERKTØY",
    "p.file-sorting.desc":
      "Automatisert filsorterer i Python som grupperer filer etter filendelse til en ren og ryddig mappestruktur.",
    "p.js-html-css-practice.meta": "FRONTEND · STUDIEPROSJEKTER",
    "p.js-html-css-practice.desc":
      "Samling av JavaScript-skript, HTML/CSS-nettsider og frontend-oppgaver utviklet under IT-studiene.",
    "p.python-practice.meta": "PYTHON · STUDIEPROSJEKTER",
    "p.python-practice.desc":
      "Samling av Python-skript, logikkoppgaver og mindre programmeringsprosjekter fra skole og egenøving.",

    "exp.eyebrow": "[04] ERFARING & UTDANNING",
    "exp.title": "ARBEID & UTDANNING",
    "exp.e1Date": "06/2026 — NÅ",
    "exp.e1Role": "Tilkallingsvikar på SPAR",
    "exp.e1Org": "SPAR // Arbeidserfaring",
    "exp.e1Desc":
      "Fortsatte som tilkallingsvikar etter vellykket praksisperiode. Pålitelig medarbeider med ansvar for kundeservice, daglig drift og fleksibel vaktdekning.",
    "exp.e2Role": "Praksis i SPAR",
    "exp.e2Org": "SPAR // Arbeidserfaring",
    "exp.e2Desc":
      "Gjennomførte åtte måneders arbeidspraksis med fokus på god arbeidsmoral, norskspråklig kommunikasjon, kundebehandling og samarbeid i et aktivt miljø.",
    "exp.e3Date": "08/2025 — NÅVÆRENDE",
    "exp.e3Role": "Vg2, informasjonsteknologi",
    "exp.e3Org": "Kirkeparken videregående skole // Moss",
    "exp.e3Desc":
      "Videregående opplæring i informasjonsteknologi med webutvikling (HTML, CSS, JavaScript, PHP), SQL-databaser, Python-programmering, Git og datanettverk.",

    "contact.eyebrow": "[05] KONTAKT",
    "contact.title": "TA KONTAKT",
    "contact.desc":
      "Ser dere etter en engasjert og pålitelig IT-praktikant eller lærling i Moss eller omegn? Send gjerne e-post, ring, eller bruk skjemaet.",
    "contact.emailLabel": "E-POST",
    "contact.copyBtn": "KOPIER",
    "contact.phoneLabel": "TELEFON",
    "contact.linksLabel": "GITHUB, CV & ADRESSE",
    "contact.cvBtn": "Last ned CV (PDF) ↓",

    "form.header": "DIREKTEMELDING // E-POST",
    "form.nameLabel": "DITT NAVN",
    "form.namePh": "Navn eller bedrift",
    "form.emailLabel": "E-POST",
    "form.emailPh": "deg@bedrift.no",
    "form.msgLabel": "MELDING",
    "form.msgPh": "Skriv om praksisplass, læreplass eller prosjekt...",
    "form.submit": "Send via e-post →",
    "form.note":
      "Åpner e-postprogrammet ditt ferdig utfylt til kindratkomisha@gmail.com, klart til sending.",

    "footer.top": "TIL TOPPEN ↑",
    "modal.openGithub": "Åpne på GitHub ↗",
    "modal.discuss": "Diskuter prosjekt",

    toastCopied: "E-post kopiert til utklippstavlen",
    toastFillAll: "Vennligst fyll ut alle feltene",
    toastInvalidEmail: "Skriv inn en gyldig e-postadresse",
    toastMailOpened: "Åpner e-postklienten adressert til kindratkomisha@gmail.com",
    mailSubjectPrefix: "Henvendelse fra portefølje:"
  }
};

// =========================
// Project data for modal preview (EN + NO)
// =========================
const PROJECTS_DATA = {
  "cv-builder": {
    repoUrl: "https://github.com/kindratkomisha-gif/CV-Builder",
    tags: ["JavaScript", "HTML5", "CSS3"],
    en: {
      category: "Web App · JavaScript",
      title: "CV-Builder",
      desc: "A web application built with JavaScript, HTML, and CSS for composing, previewing, and exporting structured resumes directly in the browser.",
      features: [
        "Interactive form fields for personal details, experience, education, and skills",
        "Clean, print-ready CV formatting and export support",
        "Pure client-side architecture with fast, responsive UI updates"
      ]
    },
    no: {
      category: "Webapp · JavaScript",
      title: "CV-Builder",
      desc: "En webapplikasjon laget med JavaScript, HTML og CSS for å bygge, forhåndsvise og eksportere ryddige CV-er direkte i nettleseren.",
      features: [
        "Interaktive felt for kontaktinfo, erfaring, utdanning og ferdigheter",
        "Utskriftsvennlig CV-oppsett med enkel eksport",
        "Rask klientside-arkitektur uten tunge avhengigheter"
      ]
    }
  },
  "cpu-mem-usage": {
    repoUrl: "https://github.com/kindratkomisha-gif/cpu-mem-usage",
    tags: ["Python", "CLI", "System Monitoring"],
    en: {
      category: "Python CLI · System Monitoring",
      title: "CPU & Memory Usage Monitor",
      desc: "A lightweight, cross-platform command-line utility written in Python that monitors CPU usage and physical memory in real time with a custom terminal loading animation.",
      features: [
        "Real-time tracking of CPU utilization and physical RAM usage",
        "Cross-platform compatibility across Windows, Linux, and macOS",
        "Custom terminal progress and loading animation for clear visual readout"
      ]
    },
    no: {
      category: "Python CLI · Systemovervåking",
      title: "CPU & Memory Usage Monitor",
      desc: "Et lett, kryssplattform kommandolinjeverktøy i Python som overvåker CPU-belastning og fysisk minne i sanntid med egen terminalanimasjon.",
      features: [
        "Sanntidsmåling av CPU-bruk og fysisk RAM",
        "Fungerer på tvers av Windows, Linux og macOS",
        "Egen lasteanimasjon i terminalen for tydelig visning"
      ]
    }
  },
  "cross-platform-file-finder": {
    repoUrl: "https://github.com/kindratkomisha-gif/cross-platform-file-finder",
    tags: ["Python", "CLI", "Filesystem", "Automation"],
    en: {
      category: "Python CLI · Automation",
      title: "Cross-Platform File Finder",
      desc: "A lightweight, cross-platform Python CLI script designed to search for files across the system with directory exclusions and time-based filtering.",
      features: [
        "Fast recursive file discovery across operating systems",
        "Configurable directory exclusion rules to skip system or build folders",
        "Time-based filtering to pinpoint recently created or modified files"
      ]
    },
    no: {
      category: "Python CLI · Automatisering",
      title: "Cross-Platform File Finder",
      desc: "Et kryssplattform Python CLI-skript for å finne filer på systemet med støtte for å ekskludere mapper og filtrere på endringstidspunkt.",
      features: [
        "Raskt rekursivt søk på tvers av operativsystemer",
        "Ekskludering av valgte system- og prosjektmapper",
        "Tidsbasert filtrering for nylig opprettede eller endrede filer"
      ]
    }
  },
  "clicker-game": {
    repoUrl: "https://github.com/kindratkomisha-gif/clicker-game",
    tags: ["JavaScript", "HTML5", "CSS3"],
    en: {
      category: "Browser Game · JavaScript",
      title: "Clicker Game",
      desc: "An interactive browser clicker game built with vanilla JavaScript, HTML, and CSS featuring incremental progression and live score updates.",
      features: [
        "Responsive click mechanics with instant counter feedback",
        "Progression logic and interactive upgrades",
        "Lightweight browser implementation requiring zero external libraries"
      ]
    },
    no: {
      category: "Nettleserspill · JavaScript",
      title: "Clicker Game",
      desc: "Et interaktivt klikkerspill laget med ren JavaScript, HTML og CSS med poengprogresjon og øyeblikkelig respons.",
      features: [
        "Responsiv klikkemekanikk med umiddelbar oppdatering av poeng",
        "Progresjonslogikk og interaktive oppgraderinger",
        "Lett nettleserimplementasjon uten eksterne biblioteker"
      ]
    }
  },
  "rock-paper-scissors-game": {
    repoUrl: "https://github.com/kindratkomisha-gif/rock-paper-scissors-game",
    tags: ["JavaScript", "HTML5", "CSS3"],
    en: {
      category: "Browser Game · JavaScript",
      title: "Rock Paper Scissors",
      desc: "An interactive Rock Paper Scissors web application featuring a clean UI, computer opponent logic, and live round score tracking.",
      features: [
        "Instant match evaluation with clear visual outcome states",
        "Live scoreboard tracking wins, losses, and draws",
        "Responsive layout built with HTML, CSS, and vanilla JavaScript"
      ]
    },
    no: {
      category: "Nettleserspill · JavaScript",
      title: "Rock Paper Scissors",
      desc: "En interaktiv Stein, saks, papir-webapp med rent brukergrensesnitt, motstanderlogikk og løpende poengoversikt.",
      features: [
        "Umiddelbar vurdering av hver runde med tydelig resultatvisning",
        "Poengtavle som teller seire, tap og uavgjort",
        "Responsivt oppsett bygget med HTML, CSS og JavaScript"
      ]
    }
  },
  kalkulator: {
    repoUrl: "https://github.com/kindratkomisha-gif/kalkulator",
    tags: ["JavaScript", "HTML5", "CSS3"],
    en: {
      category: "Web Utility · JavaScript",
      title: "Kalkulator",
      desc: "A practical browser calculator written in JavaScript for quick arithmetic computations with a clean, structured keypad interface.",
      features: [
        "Core arithmetic operations with clear expression and result handling",
        "Structured button grid with immediate input response",
        "Built using pure HTML, CSS, and JavaScript"
      ]
    },
    no: {
      category: "Webverktøy · JavaScript",
      title: "Kalkulator",
      desc: "En praktisk nettleserkalkulator skrevet i JavaScript for raske beregninger med oversiktlig tastaturoppsett.",
      features: [
        "Grunnleggende regneoperasjoner med tydelig visning av uttrykk og svar",
        "Strukturert knappematrise med umiddelbar respons",
        "Bygget med ren HTML, CSS og JavaScript"
      ]
    }
  },
  "download-organizer": {
    repoUrl: "https://github.com/kindratkomisha-gif/download-organizer",
    tags: ["Python", "Automation", "Filesystem"],
    en: {
      category: "Python · Automation",
      title: "Download Organizer",
      desc: "A Python automation utility that keeps cluttered download folders tidy by automatically grouping files into categorized subfolders.",
      features: [
        "Automatic scanning of target download directories",
        "Smart categorization of documents, images, installers, and archives",
        "Safe file movement logic written in clean Python"
      ]
    },
    no: {
      category: "Python · Automatisering",
      title: "Download Organizer",
      desc: "Et automatiseringsverktøy i Python som holder nedlastingsmappen ryddig ved å plassere filer i kategoriserte undermapper.",
      features: [
        "Automatisk skanning av nedlastingsmappen",
        "Sorterer dokumenter, bilder, installasjonsfiler og arkiver",
        "Trygg flytting av filer skrevet i ren Python"
      ]
    }
  },
  "file-sorting": {
    repoUrl: "https://github.com/kindratkomisha-gif/file-sorting",
    tags: ["Python", "Automation", "CLI"],
    en: {
      category: "Python · File Utility",
      title: "File Sorting by Extension",
      desc: "A Python file organizer script that automatically sorts files in a folder by their extension into neat subdirectories.",
      features: [
        "Extension-based grouping for quick directory cleanup",
        "Automatically creates missing destination folders when needed",
        "Simple, reusable CLI script for everyday file management"
      ]
    },
    no: {
      category: "Python · Filverktøy",
      title: "File Sorting by Extension",
      desc: "Et Python-skript som automatisk organiserer filer i en mappe basert på filendelse til oversiktlige undermapper.",
      features: [
        "Gruppering etter filendelse for rask opprydding",
        "Oppretter automatisk målmappene ved behov",
        "Enkelt og gjenbrukbart CLI-verktøy i hverdagen"
      ]
    }
  },
  "js-html-css-practice": {
    repoUrl: "https://github.com/kindratkomisha-gif/JS-HTML-CSS-practice",
    tags: ["HTML5", "CSS3", "JavaScript"],
    en: {
      category: "Frontend · Study Lab",
      title: "JS / HTML / CSS Practice",
      desc: "A curated collection of JavaScript scripts, HTML and CSS websites, and front-end exercises built during Vg2 IT studies.",
      features: [
        "Hands-on DOM manipulation and JavaScript logic experiments",
        "Responsive page layouts and CSS styling drills",
        "Demonstrates steady growth across core front-end fundamentals"
      ]
    },
    no: {
      category: "Frontend · Studieprosjekter",
      title: "JS / HTML / CSS Practice",
      desc: "En samling av JavaScript-skript, HTML/CSS-nettsider og frontend-øvelser utviklet i løpet av Vg2 IT.",
      features: [
        "Praktisk DOM-manipulasjon og JavaScript-logikk",
        "Responsive sidelayouter og CSS-øvelser",
        "Viser jevn progresjon innen grunnleggende frontend-utvikling"
      ]
    }
  },
  "python-practice": {
    repoUrl: "https://github.com/kindratkomisha-gif/python-practice",
    tags: ["Python", "Algorithms", "Git"],
    en: {
      category: "Python · Study Lab",
      title: "Python Practice",
      desc: "A repository of Python scripts, algorithms, and study projects created during Information Technology coursework and self-study.",
      features: [
        "Practical exercises covering functions, data structures, and control flow",
        "Small standalone scripts and console experiments",
        "Version-controlled progression tracked with Git"
      ]
    },
    no: {
      category: "Python · Studieprosjekter",
      title: "Python Practice",
      desc: "Et repo med Python-skript, algoritmer og øvingsprosjekter laget i IT-fagene og på fritiden.",
      features: [
        "Praktiske oppgaver med funksjoner, datastrukturer og kontrollflyt",
        "Små frittstående skript og konsollprogrammer",
        "Versjonskontrollert progresjon med Git"
      ]
    }
  }
};

// =========================
// Language switcher (EN / NO)
// =========================
const root = document.documentElement;
const langToggle = document.getElementById("langToggle");
let currentLang = "en";
let activeModalProjectId = null;

function t(key) {
  return TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.en[key] ?? key;
}

function applyLanguage(lang) {
  currentLang = lang === "no" ? "no" : "en";
  root.setAttribute("lang", currentLang);
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const translated = t(key);
    if (translated) el.textContent = translated;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const translated = t(key);
    if (translated) el.setAttribute("placeholder", translated);
  });

  document.querySelectorAll("[data-lang-opt]").forEach((opt) => {
    opt.classList.toggle("is-active", opt.dataset.langOpt === currentLang);
  });

  if (activeModalProjectId && modal && !modal.hidden) {
    renderProjectModal(activeModalProjectId);
  }

  if (typeof updateProjectsVisibility === "function") {
    updateProjectsVisibility();
  }

  try {
    localStorage.setItem("portfolio-lang", currentLang);
  } catch {
    // Ignore if localStorage is unavailable
  }
}

langToggle?.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "no" : "en");
});

// =========================
// Theme switcher (Raw Concrete Light default / Basalt Dark)
// =========================
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("portfolio-brutalism-theme", theme);
  } catch {
    // Ignore if localStorage is unavailable
  }
}

const savedTheme = (() => {
  try {
    return localStorage.getItem("portfolio-brutalism-theme");
  } catch {
    return null;
  }
})();

if (savedTheme === "light" || savedTheme === "dark") {
  applyTheme(savedTheme);
} else {
  applyTheme("light");
}

themeToggle?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

// =========================
// Scroll progress bar
// =========================
const scrollProgress = document.getElementById("scrollProgress");

function updateScrollProgress() {
  if (!scrollProgress) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress, { passive: true });
updateScrollProgress();

// =========================
// Mobile menu
// =========================
const burgerBtn = document.getElementById("burgerBtn");
const nav = document.getElementById("nav");

function closeMobileMenu() {
  burgerBtn?.classList.remove("is-open");
  burgerBtn?.setAttribute("aria-expanded", "false");
  nav?.classList.remove("is-open");
}

burgerBtn?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  burgerBtn.classList.toggle("is-open", isOpen);
  burgerBtn.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("click", (event) => {
  if (!nav?.classList.contains("is-open")) return;
  const target = event.target;
  if (target instanceof Node && !nav.contains(target) && !burgerBtn?.contains(target)) {
    closeMobileMenu();
  }
});

// =========================
// Project category filtering & "Show More" collapse (3 visible by default)
// =========================
const INITIAL_VISIBLE_PROJECTS = 3;
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = Array.from(document.querySelectorAll(".project-card"));
const projectsMore = document.getElementById("projectsMore");
const toggleProjectsBtn = document.getElementById("toggleProjectsBtn");

let activeFilter = "all";
let projectsExpanded = false;

function updateProjectsVisibility() {
  const matchingCards = projectCards.filter(
    (card) => activeFilter === "all" || card.dataset.category === activeFilter
  );

  projectCards.forEach((card) => {
    const matchIndex = matchingCards.indexOf(card);
    const isVisible =
      matchIndex !== -1 &&
      (projectsExpanded || matchIndex < INITIAL_VISIBLE_PROJECTS);

    card.classList.toggle("is-hidden", !isVisible);
    if (isVisible) {
      card.classList.add("is-visible");
    }
  });

  if (!projectsMore || !toggleProjectsBtn) return;

  const hiddenCount = Math.max(0, matchingCards.length - INITIAL_VISIBLE_PROJECTS);
  if (hiddenCount === 0) {
    projectsMore.hidden = true;
    return;
  }

  projectsMore.hidden = false;
  toggleProjectsBtn.setAttribute("aria-expanded", String(projectsExpanded));
  toggleProjectsBtn.textContent = projectsExpanded
    ? t("projectsShowLess")
    : `${t("projectsShowMore")} (+${hiddenCount}) ↓`;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter || "all";
    projectsExpanded = false;

    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    updateProjectsVisibility();
  });
});

toggleProjectsBtn?.addEventListener("click", () => {
  projectsExpanded = !projectsExpanded;
  updateProjectsVisibility();
});

updateProjectsVisibility();

// =========================
// Project detail modal
// =========================
const modal = document.getElementById("projectModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalFeatures = document.getElementById("modalFeatures");
const modalTags = document.getElementById("modalTags");
const modalRepo = document.getElementById("modalRepo");

function renderProjectModal(projectId) {
  const project = PROJECTS_DATA[projectId];
  if (!project) return;
  const localized = project[currentLang] || project.en;

  modalCategory.textContent = localized.category;
  modalTitle.textContent = localized.title;
  modalDesc.textContent = localized.desc;

  modalFeatures.innerHTML = "";
  localized.features.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalFeatures.appendChild(li);
  });

  modalTags.innerHTML = "";
  project.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag;
    modalTags.appendChild(span);
  });

  modalRepo.href = project.repoUrl;
}

function openProjectModal(projectId) {
  if (!PROJECTS_DATA[projectId] || !modal) return;
  activeModalProjectId = projectId;
  renderProjectModal(projectId);
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  activeModalProjectId = null;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => openProjectModal(btn.dataset.openModal));
});

modal?.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeProjectModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProjectModal();
    closeMobileMenu();
  }
});

// =========================
// Toast notifications
// =========================
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}

// Copy email button
const copyEmailBtn = document.getElementById("copyEmailBtn");
const emailValue = document.getElementById("emailValue");

copyEmailBtn?.addEventListener("click", async () => {
  const email = emailValue?.textContent?.trim();
  if (!email) return;

  try {
    await navigator.clipboard.writeText(email);
    showToast(t("toastCopied"));
  } catch {
    showToast(email);
  }
});

// Contact form — real email dispatch (mailto + optional endpoint)
const contactForm = document.getElementById("contactForm");

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    showToast(t("toastFillAll"));
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast(t("toastInvalidEmail"));
    return;
  }

  const recipient = contactForm.dataset.recipient || "kindratkomisha@gmail.com";
  const subject = encodeURIComponent(`${t("mailSubjectPrefix")} ${name}`);
  const body = encodeURIComponent(
    `From: ${name}\nReply-To: ${email}\n\n${message}`
  );

  // Trigger mail client with pre-filled message addressed directly to recipient
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  showToast(t("toastMailOpened"));
  contactForm.reset();
});

// =========================
// Scroll reveal & active nav highlighting
// =========================
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav__link");

if ("IntersectionObserver" in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => navObserver.observe(section));
}

// Current year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Initialize saved language (defaults to EN)
const savedLang = (() => {
  try {
    return localStorage.getItem("portfolio-lang");
  } catch {
    return null;
  }
})();

applyLanguage(savedLang === "no" ? "no" : "en");
