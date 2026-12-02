import type { Dict } from "../en";

export const fr: Dict = {
  nav: {
    features: "Fonctions",
    skillTree: "Arbre de compétences",
    progress: "Progrès",
    faq: "FAQ",
    getTheApp: "Obtenir l'app",
    downloadTheApp: "Télécharger l'app",
    lightMode: "Mode clair",
    darkMode: "Mode sombre",
    language: "Langue",
    back: "Retour",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  moves: {
    pullUp: "Traction",
    muscleUp: "Muscle-up",
    frontLever: "Front lever",
    pistolSquat: "Squat pistol",
    handstand: "Main tendue",
    dragonFlag: "Dragon flag",
    plancheLean: "Inclinaison de planche",
    lSit: "L-sit",
    nordicCurl: "Curl nordique",
    archerPushUp: "Pompes d'archer",
    humanFlag: "Drapeau humain",
    hollowBody: "Hollow body",
    pushUp: "Pompes",
    pikePushUp: "Pompes en pique",
    hollowBodyHold: "Gainage hollow",
    dip: "Dips",
  },
  hero: {
    badge: "Le carnet d'entraînement de calisthenics",
    titleLine1: "Chaque répétition comptée.",
    titleLine2: "Chaque compétence débloquée.",
    body: "Calistify transforme l'entraînement au poids du corps en un relevé lisible. Notez une séance en moins d'une minute, regardez vos records personnels tomber tout seuls et progressez dans un arbre de compétences de la première traction au front lever.",
    ctaPrimary: "Obtenir l'app",
    ctaSecondary: "Voir l'arbre de compétences",
    fact1: "+120 exercices",
    fact2: "Records automatiques",
    fact3: "Arbre de 24 compétences",
    today: "Aujourd'hui",
    sessionName: "Poussée + Gainage",
    inProgress: "En cours",
    duration: "Durée",
    minutesShort: "min",
    records: "Records",
    prsCount: "3 records",
    streak: "Série",
    daysCount: "jours",
    pullUpPr: "Record de tractions",
    repsShort: "reps",
  },
  features: {
    eyebrow: "Fonctions",
    title: "Conçu pour la façon dont les athlètes de calisthenics s'entraînent vraiment",
    description:
      "De la force sans barre, ce sont des chiffres faciles à perdre. Calistify garde chaque répétition, chaque gainage et chaque progression au même endroit.",
    items: [
      {
        title: "Notez une séance en 60 secondes",
        body: "Choisissez le mouvement, tapez les séries, terminé. Répétitions, tenues et surcharge vivent dans une seule ligne — sans tableur, sans devinettes.",
      },
      {
        title: "Les records se mettent à jour tout seuls",
        body: "Chaque série est notée dès l'enregistrement. Quand un chiffre bat votre meilleur, Calistify tamponne le record et garde l'ancienne valeur pour le delta.",
      },
      {
        title: "Un arbre de compétences, pas une liste",
        body: "Cinq filières, vingt-quatre compétences, chacune avec un standard réel. Marquez ce que vous entraînez et regardez l'arbre se remplir.",
      },
      {
        title: "Des progrès que l'on peut vraiment lire",
        body: "Volume hebdomadaire, séries et meilleurs performances par exercice sur un tableau de bord calme — assez de signal pour ajuster le prochain bloc.",
      },
      {
        title: "Pensé pour la barre, pas pour le bureau",
        body: "Grandes cibles de tap, saisie à une main et une mise en page qui survit à un téléphone adossé à une gourde.",
      },
      {
        title: "Votre carnet reste le vôtre",
        body: "Pas de flux, pas d'abonnés, pas de jeu de comparaison. Juste votre historique d'entraînement, enregistré sur votre compte et facile à relire.",
      },
    ],
    steps: [
      {
        title: "Notez le travail",
        body: "Date, mouvements, séries. Calistify met l'interface de côté pour que la séance soit enregistrée avant votre retour au calme.",
      },
      {
        title: "Regardez les chiffres",
        body: "Volume, séries et records personnels se recalculent à l'enregistrement. Vous savez toujours si le bloc fonctionne.",
      },
      {
        title: "Débloquez la compétence",
        body: "Quand un standard est atteint, passez le nœud en maîtrisé et le palier suivant de la progression s'ouvre devant vous.",
      },
    ],
  },
  skills: {
    eyebrow: "Arbre de compétences",
    title: "Cinq filières de la première répétition à la compétence complète",
    description:
      "Chaque filière est une échelle de standards que vous pouvez vraiment tester. Entraînez le nœud devant vous — Calistify garde l'état de tout l'arbre.",
    progression: (name: string) => `Progression — ${name}`,
    tierLadder: (n: number) => `Échelle de ${n} paliers`,
    mastered: "Maîtrisé",
    inTraining: "Entraînement",
    locked: "Verrouillé",
    tracks: {
      push: {
        name: "Poussée",
        description: "Du sol à la planche complète.",
        skills: {
          pushup: { name: "Pompes", cue: "3 × 20 répétitions propres" },
          "diamond-pushup": { name: "Pompes diamant", cue: "3 × 15 dominées triceps" },
          "archer-pushup": { name: "Pompes d'archer", cue: "3 × 8 de chaque côté" },
          "pseudo-planche": { name: "Pompes pseudo-planche", cue: "Penchez-vous, hanches hautes" },
          planche: { name: "Planche complète", cue: "Corps droit, en suspension" },
        },
      },
      pull: {
        name: "Tirage",
        description: "Travail de barre jusqu'au front lever.",
        skills: {
          "dead-hang": { name: "Suspension morte", cue: "60 s passive → active" },
          pullup: { name: "Traction", cue: "3 × 10 répétitions strictes" },
          "chest-to-bar": { name: "Traction poitrine à barre", cue: "Explosif jusqu'au sternum" },
          "muscle-up": { name: "Muscle-up", cue: "Transition sans élan" },
          "front-lever": { name: "Front lever", cue: "Corps horizontal, bras verrouillés" },
        },
      },
      handstand: {
        name: "Main tendue",
        description: "L'équilibre, puis la poussée.",
        skills: {
          "wall-plank": { name: "Planche au mur", cue: "Épaules alignées" },
          "wall-handstand": { name: "Main tendue au mur", cue: "Poitrine au mur, 30 s" },
          "heel-pull": { name: "Décrochages de talons", cue: "Trouvez le point d'équilibre" },
          "free-handstand": { name: "Main tendue libre", cue: "20 s sans assistance" },
          hspu: { name: "Pompes en main tendue", cue: "Amplitude complète contre le mur" },
        },
      },
      core: {
        name: "Gainage",
        description: "Les positions hollow qui portent chaque compétence.",
        skills: {
          "hollow-body": { name: "Hollow body", cue: "30 s, dos à plat" },
          "l-sit": { name: "L-sit", cue: "20 s hors barres" },
          "leg-raise": { name: "Élévation de jambes suspendue", cue: "Pieds à la barre, contrôlé" },
          "dragon-flag": { name: "Dragon flag", cue: "8 negatives lentes" },
          "v-sit": { name: "V-sit", cue: "Pieds au-dessus de la tête" },
        },
      },
      legs: {
        name: "Jambes",
        description: "Force sur une jambe, contrôle à l'atterrissage.",
        skills: {
          squat: { name: "Squat", cue: "3 × 30 répétitions au tempo" },
          "split-squat": { name: "Squat bulgare", cue: "3 × 12 par jambe" },
          "shrimp-squat": { name: "Squat crevette", cue: "3 × 8 par jambe" },
          "pistol-squat": { name: "Squat pistol", cue: "3 × 5 de chaque côté" },
          "nordic-curl": { name: "Curl nordique", cue: "5 répétitions strictes, amplitude complète" },
        },
      },
    },
  },
  progress: {
    eyebrow: "Progrès",
    title: "Une force que l'on voit se cumuler",
    description:
      "Calistify note chaque série dès l'enregistrement, puis agrège le travail en volume hebdomadaire, séries et meilleures performances par exercice.",
    stats: [
      { label: "Volume hebdo", suffix: "reps" },
      { label: "Série en cours", suffix: "jours" },
      { label: "Séances notées", suffix: "total" },
    ],
    chartTitle: "Volume hebdomadaire",
    chartSubtitle: "Total des reps notées, 12 dernières semaines",
    units: { reps: "reps", sec: "s", perLeg: "par jambe" },
    when: { thisWeek: "Cette semaine", lastWeek: "La semaine dernière", twoWeeksAgo: "Il y a 2 semaines" },
  },
  manifesto: {
    eyebrow: "La méthode",
    title: "La gravité est le seul équipement dont vous avez besoin.",
    subtitle:
      "Tout le reste, c'est de la comptabilité — et cela devrait prendre moins d'une minute.",
    body: "Le calisthenics récompense la patience sur des mois, pas des minutes. Calistify existe pour que la mesure ne s'interpose jamais entre vous et l'entraînement : notez la série, voyez le chiffre bouger, recommencez.",
    principles: [
      {
        title: "Progressif, pas aléatoire",
        body: "Le même mouvement, un peu plus dur chaque semaine. Calistify garde le fil pour que vous ne repartiez jamais de mémoire.",
      },
      {
        title: "Des standards, pas des impressions",
        body: "Une compétence est maîtrisée ou elle ne l'est pas. Chaque nœud de l'arbre porte un chiffre que vous pouvez tester n'importe quel jour.",
      },
      {
        title: "La régularité capitalise",
        body: "Une séance, c'est des données ; vingt, c'est une tendance. La série et la courbe de volume existent pour vous garder honnête.",
      },
    ],
  },
  compare: {
    eyebrow: "Pourquoi Calistify",
    title: "Un carnet se souvient. Calistify calcule.",
    description:
      "Le papier, c'est un bon endroit pour écrire. Il ne peut juste pas vous dire quand un chiffre est un record personnel — ni à quoi se résument vos huit dernières semaines.",
    notebookTitle: "Un carnet ordinaire",
    calistifyTitle: "Calistify",
    notebookItems: [
      "Un record ne compte que si vous vous souvenez d'hier",
      "Le volume et les tendances n'existent nulle part",
      "Les standards restent dans votre tête",
      "Retrouver la séance du mois dernier, c'est tourner les pages",
      "Rien ne remarque que vous sautez une semaine",
    ],
    calistifyItems: [
      "Chaque série notée face à votre meilleur — automatiquement",
      "Volume hebdo et séries calculés pendant que vous notez",
      "24 standards de compétences réellement testables",
      "Tout votre historique à un geste de défilement",
      "Le relevé reste honnête, même quand vous ne l'êtes pas",
    ],
  },
  anywhere: {
    eyebrow: "Partout",
    title: "Pour la barre, les anneaux et le sol du salon",
    description:
      "Le calisthenics n'a pas besoin de salle. Calistify note la surface sur laquelle vous entraînez — le seul équipement, c'est vous.",
    places: [
      {
        title: "Au parc",
        copy: "Barres, anneaux et barres parallèles. Notez tractions, dips et tentatives de muscle-up dès que vous lâchez la barre.",
      },
      {
        title: "À la maison",
        copy: "Un tapis et deux mètres de sol. Échelles de pompes, gainages hollow et squats pistol comptent tout autant.",
      },
      {
        title: "En voyage",
        copy: "Chambre d'hôtel, plage, refuge de montagne — les standards au poids du corps voyagent avec vous, et la série continue de compter.",
      },
    ],
  },
  faq: {
    title: "Questions, réponses",
    items: [
      {
        q: "Ai-je besoin de matériel ?",
        a: "Non. Chaque exercice de Calistify se note au poids du corps — répétitions, temps de tenue ou surcharge optionnelle avec gilet ou ceinture. Une barre de tractions et une paire d'anneaux ouvrent tout l'arbre, mais le sol seul suffit pour le premier mois.",
      },
      {
        q: "Comment fonctionne la détection automatique des records ?",
        a: "Chaque exercice a une métrique : répétitions, secondes de tenue ou charge ajoutée. Quand vous enregistrez une séance, Calistify prend la meilleure série de chaque exercice, la compare à votre meilleur enregistré et la promeut quand elle le bat — en gardant l'ancienne valeur pour voir l'écart.",
      },
      {
        q: "Qu'est-ce qui compte comme déblocage de compétence ?",
        a: "Vous. Chaque compétence de l'arbre porte un standard concret — un nombre de répétitions, un temps de tenue ou un test technique propre — et vous passez le nœud d'entraîné à maîtrisé quand vous l'atteignez. Rien n'est attribué à votre place, c'est tout l'intérêt.",
      },
      {
        q: "Puis-je m'entraîner avec un coach ou un programme ?",
        a: "Oui. Les séances sont libres : nommez la journée, ajoutez les mouvements qui vous ont été donnés et enregistrez exactement ce que vous avez fait. Calistify rend compte du résultat sans chercher à prescrire l'entrée.",
      },
      {
        q: "Y a-t-il un flux ou une couche sociale ?",
        a: "Pas de flux, pas d'abonnés, pas de classement. Calistify est un relevé — la comparaison se fait toujours contre votre propre historique.",
      },
    ],
  },
  footer: {
    badge: "Disponible maintenant",
    title: "Commencez votre première séance aujourd'hui",
    body: "Téléchargez-la, montez votre carnet en moins d'une minute et laissez les records s'empiler tout seuls.",
    downloadCta: "Télécharger l'app",
    guideCta: "Consulter le guide d'utilisation",
    tagline:
      "Le carnet d'entraînement de calisthenics qui tient les comptes. Notez vos séances, suivez vos records, débloquez des compétences.",
    product: "Produit",
    resources: "Ressources",
    legal: "Mentions légales",
    userGuide: "Guide d'utilisation",
    getTheApp: "Obtenir l'app",
    terms: "Conditions d'utilisation",
    privacy: "Politique de confidentialité",
    rights: "Tous droits réservés.",
    copyright: (year: number) => `© ${year} Calistify.`,
  },
  seo: {
    home: {
      title: "Calistify — Carnet d'entraînement de calisthénie",
      description:
        "Calistify est le carnet d'entraînement de calisthénie : notez une séance en moins d'une minute, laissez vos records se mettre à jour et progressez dans un arbre de 24 compétences.",
    },
    guide: {
      title: "Centre d'aide Calistify — guide d'utilisation",
      description:
        "Comment noter vos séances, lire les records personnels automatiques, utiliser l'arbre de compétences et résoudre les problèmes courants de Calistify.",
    },
    terms: {
      title: "Conditions d'utilisation — Calistify",
      description:
        "Les conditions qui s'appliquent à l'utilisation de Calistify : ce qu'est l'application, les comptes, la santé et la sécurité, l'usage acceptable.",
    },
    privacy: {
      title: "Politique de confidentialité — Calistify",
      description:
        "Ce que Calistify collecte, comment vos données d'entraînement sont utilisées, qui les traite et comment les exporter ou les supprimer.",
    },
  },
  help: {
    label: "Centre d'aide",
    title: "Comment pouvons-nous vous aider ?",
    subtitle:
      "Des réponses courtes et concrètes sur les séances, les records personnels, l'arbre de compétences et vos données.",
    search: "Rechercher dans le guide",
    searchEmpty: "Aucun article ne correspond à cette recherche.",
    topics: "Parcourir par thème",
    allArticles: "Tous les articles",
    articles: (n: number) => `${n} articles`,
    minutes: (n: number) => `${n} min de lecture`,
    onThisPage: "Sur cette page",
    helpful: "Cette page vous a-t-elle aidé ?",
    yes: "Oui",
    no: "Non",
    thanks: "Merci, c'est noté.",
    related: "Articles liés",
    previous: "Précédent",
    next: "Suivant",
    openTopics: "Parcourir les thèmes",
    menu: "Sujets",
    closeTopics: "Masquer les thèmes",
    feedback: {
      yesTitle: "Parfait ! Qu'est-ce qui a le mieux marché ?",
      noTitle: "Désolé — qu'est-ce qui a bloqué ?",
      yesOptions: [
        "Le guide a répondu à mes attentes",
        "Il était facile de trouver l'information",
        "Il était facile de comprendre le produit et ses fonctions",
        "La documentation est à jour",
      ],
      noOptions: [
        "La réponse n'était pas là",
        "C'était difficile à trouver",
        "Les étapes n'ont pas fonctionné",
        "Il manquait quelque chose ou c'était obsolète",
      ],
      comment: "(Facultatif) Peux-tu nous en dire plus sur ton expérience ?",
      cancel: "Annuler",
      submit: "Envoyer",
      thanksTitle: "Merci pour ton retour !",
      thanksBody: "Il nous aide à garder le guide utile.",
    },
  },
  site: {
    backToSite: "Retour au site",
    lastUpdated: "Dernière mise à jour",
  },
};
