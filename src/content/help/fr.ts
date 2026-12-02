import type { HelpTranslation } from "./types.ts";

/** French copy for the help centre, keyed by the English ids/slugs. */
export const fr: HelpTranslation = {
  updated: "novembre 2026",
  categories: {
    "getting-started": {
      title: "Premiers pas",
      description:
        "Installe l'application, apprends le vocabulaire et enregistre une première séance.",
    },
    logging: {
      title: "Enregistrer des séances",
      description: "Note le travail et sois juste sur les chiffres qui l'entourent.",
    },
    "skills-and-progress": {
      title: "Compétences et progression",
      description:
        "L'arbre de compétences, ses standards et les chiffres qui les suivent.",
    },
    troubleshooting: {
      title: "Problèmes et données",
      description: "Quand quelque chose semble faux, et comment emporter ton journal.",
    },
  },
  articles: {
    "start-here": {
      title: "Commence ici : ta première séance",
      summary:
        "Donne un nom à la journée, ajoute les mouvements que tu as réellement faits et enregistre. La boucle prend environ une minute.",
      sections: [
        {
          heading: "Ce que fait Calistify",
          blocks: [
            {
              p: "Calistify est un journal d'entraînement, pas un coach. Tu notes ce que tu as fait ; il tient les comptes : records personnels, régularité, volume hebdomadaire et l'état de ton arbre de compétences. Rien n'est prescrit, donc toute séance au poids du corps y a sa place.",
            },
            {
              p: "Comme chaque chiffre vient de ce que tu saisis, le journal vaut ce que vaut l'honnêteté de la saisie. C'est tout le contrat.",
            },
          ],
        },
        {
          heading: "Enregistre ta première séance",
          blocks: [
            {
              steps: [
                {
                  title: "Démarre une séance",
                  body: "Ouvre l'application et lance une nouvelle séance. Donne-lui un nom que tu reconnaîtras plus tard — « Poussée + gainage », « Tirage A », peu importe.",
                },
                {
                  title: "Ajoute les mouvements",
                  body: "Choisis les exercices que tu vas faire dans la bibliothèque de plus de 120. Ajoute-les avant la première série pour que la saisie en pleine séance reste à deux gestes.",
                },
                {
                  title: "Saisis les séries",
                  body: "Pour chaque mouvement, ajoute une ligne par série avec les répétitions, les secondes de maintien ou le lest réellement réalisés — pas le programme.",
                },
                {
                  title: "Enregistre",
                  body: "L'enregistrement note chaque série face à tes meilleures marques, puis met à jour volume, régularité et records immédiatement.",
                },
              ],
            },
          ],
        },
        {
          heading: "Ce qui se passe à l'enregistrement",
          blocks: [
            {
              list: [
                "Toute série qui dépasse ta meilleure marque sur ce mouvement devient le nouveau record personnel, et l'ancienne valeur est conservée pour que l'écart reste visible.",
                "La séance s'ajoute au volume hebdomadaire — et, si c'est la première de la semaine, à ta régularité.",
                "Les états de l'arbre de compétences ne changent pas seuls. Ils ne bougent que quand tu le dis.",
              ],
            },
            {
              note: {
                title: "💡 Commence petit",
                text: "Deux mouvements que tu maîtrises déjà, notés aujourd'hui, valent mieux qu'un programme parfait de six mouvements jamais noté.",
              },
            },
          ],
        },
      ],
    },
    "words-you-will-see": {
      title: "Les mots qu'utilise Calistify",
      summary:
        "Huit termes couvrent presque tout dans l'application : séance, mouvement, série, métrique, record, régularité, volume et standard.",
      sections: [
        {
          heading: "Termes d'entraînement",
          blocks: [
            {
              list: [
                "Séance — une journée d'entraînement : un nom, une date et les mouvements travaillés.",
                "Mouvement — un exercice dans une séance, comme la traction ou le hollow body hold.",
                "Série — un bloc de travail dans un mouvement : 8 répétitions, un maintien de 30 secondes, ou 6 répétitions avec 10 kg ajoutés.",
                "Métrique — la façon dont un mouvement est compté : répétitions, secondes de maintien, ou répétitions plus charge ajoutée.",
              ],
            },
          ],
        },
        {
          heading: "Termes de progression",
          blocks: [
            {
              list: [
                "Record (PR) — ta meilleure série comptée sur un mouvement. Mis à jour automatiquement à chaque enregistrement.",
                "Régularité — semaines consécutives avec au moins une séance. Elle est hebdomadaire, pas quotidienne : le repos prévu ne coûte rien.",
                "Volume — total des répétitions comptées sur une semaine, en graphique sur les douze dernières semaines.",
                "Standard — le test concret qui définit un nœud de compétence : « 3 × 10 tractions strictes », « 20 s de L-sit ».",
              ],
            },
          ],
        },
      ],
    },
    "install-on-your-phone": {
      title: "Installer Calistify sur ton téléphone",
      summary:
        "Télécharge Calistify sur Android directement depuis le site. Sur iPhone, il n'est pas encore téléchargeable.",
      sections: [
        {
          heading: "Sur iPhone",
          blocks: [
            {
              p: "Calistify ne peut pas encore être téléchargé sur iPhone.",
            },
          ],
        },
        {
          heading: "Sur Android",
          blocks: [
            {
              steps: [
                { title: "Ouvre le site", body: "Va sur Calistify dans le navigateur de ton téléphone." },
                { title: "Descends en bas de page", body: "Va à la fin de la page d'accueil." },
                { title: "Touche le bouton de téléchargement", body: "L'application se télécharge sur ton appareil — ouvre le fichier pour terminer l'installation." },
              ],
            },
          ],
        },

        {
          heading: "Pourquoi l'installer",
          blocks: [
            {
              p: "La version installée s'ouvre en plein écran sans l'interface du navigateur, te garde connecté et se trouve à un geste quand tu es déjà à bout de souffle. C'est le même journal : les séances notées sur ton téléphone apparaissent sur tous les appareils où tu te connectes.",
            },
          ],
        },
      ],
    },
    "log-a-session": {
      title: "Enregistrer une séance",
      summary:
        "Tout sur la saisie des séries, la modification d'une séance ensuite et la justesse du journal.",
      sections: [
        {
          heading: "Nom et date",
          blocks: [
            {
              p: "Donne à chaque séance un nom que tu reconnaîtras un mois plus tard — le thème de la séance suffit en général (« Poussée + gainage », « Tirage A », « Jour de compétence »). La date est celle du jour par défaut ; change-la quand tu notes le travail d'hier, car la régularité et le volume en dépendent.",
            },
          ],
        },
        {
          heading: "Ajoute les séries au fil de l'eau",
          blocks: [
            {
              p: "Ajoute une ligne par série pendant que tu récupères. Trente secondes entre les séries ne coûtent rien et font la différence entre un record exact et une estimation.",
            },
            {
              list: [
                "Répétitions pour le travail dynamique : tractions, dips, pompes, squats.",
                "Secondes pour les statiques : hollow body hold, L-sit, handstand au mur, suspension.",
                "Lest quand tu portes un gilet ou une ceinture — il est compté avec les répétitions.",
              ],
            },
          ],
        },
        {
          heading: "Modifier et supprimer",
          blocks: [
            {
              p: "Ouvre n'importe quelle séance de ton historique pour la modifier ou la supprimer. Les records sont recalculés quand une séance change, donc une faute de frappe corrigée le dimanche ne laisse pas de record fantôme.",
            },
          ],
        },
      ],
    },
    "automatic-personal-records": {
      title: "Comment fonctionnent les records personnels automatiques",
      summary:
        "Chaque série est comptée à l'enregistrement. Voici exactement ce qui dépasse quoi.",
      sections: [
        {
          heading: "Comment une série est comptée",
          blocks: [
            {
              p: "Chaque mouvement n'a qu'une métrique, et seule cette métrique est comparée. Le travail en répétitions se compte en répétitions, les maintiens en secondes, et le lest est intégré au même score pour qu'une série plus lourde ne soit pas confondue avec une plus légère.",
            },
          ],
        },
        {
          heading: "Ce qui compte comme battre un record",
          blocks: [
            {
              list: [
                "Plus de répétitions avec un lest égal ou supérieur.",
                "Un maintien plus long, avec un lest égal ou supérieur.",
                "Les mêmes répétitions avec plus de lest.",
              ],
            },
            {
              p: "Une série avec moins de lest que ta meilleure marque ne remplace pas le record, quel que soit le nombre de répétitions. Les records comparent ce qui est comparable.",
            },
            {
              table: {
                head: ["Mouvement", "Compté en", "Bat le record quand"],
                rows: [
                  ["Traction, pompe", "Répétitions", "Plus de reps, lest égal ou supérieur"],
                  ["L-sit, suspension", "Secondes", "Maintien plus long, lest égal ou supérieur"],
                  ["Traction lestée", "Reps + lest", "Mêmes reps, plus de lest"],
                ],
              },
            },
          ],
        },
        {
          heading: "Pourquoi l'ancienne valeur est conservée",
          blocks: [
            {
              p: "Quand un record tombe, le chiffre précédent est conservé derrière le nouveau : c'est de là que vient l'écart « 12 répétitions, +2 » sur ton écran de records. La progression, c'est l'écart, pas le chiffre seul.",
            },
          ],
        },
      ],
    },
    "holds-added-weight-and-sides": {
      title: "Maintiens, lest et travail unilatéral",
      summary:
        "Les statiques, les séries lestées et le travail par côté se comptent différemment — et le journal le reflète.",
      sections: [
        {
          heading: "Mouvements en maintien",
          blocks: [
            {
              p: "Les statiques comme le hollow body hold, le L-sit, le handstand au mur et la suspension se saisissent en secondes. Un maintien propre de 20 secondes avec les bras tendus est le standard : arrête le chrono quand la position casse, pas quand tu touches le sol.",
            },
          ],
        },
        {
          heading: "Lest",
          blocks: [
            {
              p: "Si tu t'entraînes avec un gilet ou une ceinture, saisis la charge ajoutée avec la série. Elle est facultative et comptée avec les répétitions, non à leur place : une série au poids du corps et une série lestée restent comparables.",
            },
          ],
        },
        {
          heading: "Travail par jambe et par côté",
          blocks: [
            {
              p: "Les mouvements unilatéraux se notent par côté : saisis les répétitions réalisées de chaque côté, pas le total. La symétrie vaut la peine d'être vue, surtout au pistol squat et à la pompe archer.",
            },
          ],
        },
      ],
    },
    "the-skill-tree": {
      title: "L'arbre de compétences",
      summary:
        "Cinq voies, vingt-quatre standards et ce que signifie chacun des trois états d'un nœud.",
      sections: [
        {
          heading: "Les cinq voies",
          blocks: [
            {
              list: [
                "Poussée — du travail au sol jusqu'au planche complet.",
                "Tirage — du travail à la barre jusqu'à la front lever.",
                "Handstand — l'équilibre d'abord, la force de poussée ensuite.",
                "Gainage — les positions creuses qui portent toutes les autres compétences.",
                "Jambes — force unilatérale et contrôle à la réception.",
              ],
            },
            {
              p: "Chaque voie est une échelle de cinq standards, de la première répétition honnête à la compétence complète. Entraîne le nœud devant toi ; le reste de l'arbre garde son état.",
            },
          ],
        },
        {
          heading: "Les trois états",
          blocks: [
            {
              list: [
                "Verrouillé — pas encore commencé. Visible pour que tu voies la suite.",
                "En cours — le nœud que tu travailles maintenant.",
                "Maîtrisé — tu as atteint le standard et tu l'as dit.",
              ],
            },
            {
              table: {
                head: ["État", "Signifie", "Ce qui le fait bouger"],
                rows: [
                  ["Verrouillé", "Pas encore commencé", "Maîtriser le nœud précédent"],
                  ["En cours", "Le nœud en cours", "Toi, quand tu commences"],
                  ["Maîtrisé", "Tu as atteint le standard", "Toi, quand tu passes le test"],
                ],
              },
            },
          ],
        },
        {
          heading: "Ce que l'arbre n'est pas",
          blocks: [
            {
              p: "Ce n'est pas un classement ni un certificat. Rien n'est attribué automatiquement et personne d'autre ne voit ton arbre — c'est exactement pourquoi il garde de la valeur pour toi.",
            },
          ],
        },
      ],
    },
    "mark-a-skill-mastered": {
      title: "Marquer une compétence comme maîtrisée",
      summary:
        "L'arbre ne bouge que si tu le fais bouger. Voici comment le faire honnêtement.",
      sections: [
        {
          heading: "Déplacer un nœud",
          blocks: [
            {
              p: "Touche la compétence que tu travailles et fais-la passer de en cours à maîtrisé. Le nœud suivant de l'échelle se débloque quand le précédent est maîtrisé.",
            },
          ],
        },
        {
          heading: "Teste le standard, pas la sensation",
          blocks: [
            {
              p: "Chaque nœud porte un critère concret — un nombre de répétitions, un temps de maintien ou un test technique propre. Marque-le maîtrisé quand tu atteins ce critère proprement, une fois. Les répétitions lentes, balancées ou à mi-amplitude sont l'entraînement, pas la réussite.",
            },
            {
              note: {
                title: "🏆 Une règle utile",
                text: "Si tu ne le filmerais pas pour le montrer à un coach, ce n'est pas encore le standard.",
              },
            },
          ],
        },
        {
          heading: "Revenir en arrière",
          blocks: [
            {
              p: "La maîtrise n'est pas un piège. Si une blessure ou une longue pause t'enlève une compétence, remets le nœud en cours. Un arbre honnête est plus utile qu'un arbre plein.",
            },
          ],
        },
      ],
    },
    "reading-your-progress": {
      title: "Lire ta progression",
      summary:
        "Régularité, volume hebdomadaire et meilleures marques par mouvement : ce que chaque chiffre signifie et ce qu'il ne peut pas te dire.",
      sections: [
        {
          heading: "Le résumé",
          blocks: [
            {
              list: [
                "Régularité — semaines consécutives avec au moins une séance. Une semaine manquée remet à zéro.",
                "Séances — combien de jours d'entraînement tu as notés au total.",
                "Records — combien de records personnels tu as battus.",
                "Compétences — combien des vingt-quatre standards tu as maîtrisés.",
              ],
            },
          ],
        },
        {
          heading: "Le graphique de volume",
          blocks: [
            {
              p: "Le graphique montre le total des répétitions comptées sur les douze dernières semaines. C'est le moyen le plus rapide de voir si un bloc accumule vraiment du travail, ou si deux semaines dures ont été suivies de trois semaines vides.",
            },
          ],
        },
        {
          heading: "Ce que les chiffres ne peuvent pas te dire",
          blocks: [
            {
              p: "Le volume compte des répétitions, pas de l'effort. Une semaine de technique facile et une semaine d'arrachage peuvent donner la même barre. Sers-toi du graphique pour voir la forme du bloc, puis juge toi-même la qualité du travail.",
            },
          ],
        },
      ],
    },
    "a-session-did-not-save": {
      title: "Une séance n'a pas été enregistrée",
      summary: "Si une séance disparaît, vérifie dans cet ordre avant de la ressaisir.",
      sections: [
        {
          heading: "Vérifie la connexion",
          blocks: [
            {
              p: "L'enregistrement demande une connexion. Si l'application a perdu le signal en pleine séance, la saisie n'est peut-être pas arrivée à ton compte. Rouvre l'application sur une connexion stable et cherche la séance dans ton historique.",
            },
          ],
        },
        {
          heading: "Vérifie que tu étais connecté",
          blocks: [
            {
              p: "Une séance est enregistrée sur le compte connecté à ce moment-là. Si tu étais déconnecté — ou connecté avec un autre e-mail que d'habitude — la séance est peut-être sur un autre compte.",
            },
          ],
        },
        {
          heading: "Toujours rien ?",
          blocks: [
            {
              p: "Ressaisis la séance de mémoire et continue : une saisie approximative vaut mieux qu'un trou dans le journal. Si cela se répète, signale-le via le canal d'aide dans l'application avec la date et les mouvements concernés.",
            },
          ],
        },
      ],
    },
    "numbers-look-wrong": {
      title: "Tes chiffres semblent faux",
      summary:
        "Un record qui n'a pas bougé, un volume trop élevé ou un maintien compté en répétitions.",
      sections: [
        {
          heading: "Un record n'a pas bougé",
          blocks: [
            {
              p: "Les records comparent ce qui est comparable. Une série avec moins de lest que ta meilleure marque ne la remplace pas, même avec plus de répétitions. Vérifie le lest et la métrique de la série avant de conclure que le record est faux.",
            },
          ],
        },
        {
          heading: "Le volume semble trop élevé",
          blocks: [
            {
              p: "Le volume compte toutes les séries comptées, y compris les séries d'échauffement que tu as saisies volontairement. Si un chiffre paraît gonflé, ouvre la séance et cherche un mouvement dupliqué ou une série saisie deux fois.",
            },
          ],
        },
        {
          heading: "La métrique est mauvaise",
          blocks: [
            {
              p: "Chaque mouvement a une métrique fixe : répétitions, secondes, ou répétitions plus charge. Si tu as saisi un maintien en répétitions, supprime la série et ressaisis-la — le score suit la métrique, pas le chiffre tapé.",
            },
          ],
        },
      ],
    },
    "export-or-delete-your-data": {
      title: "Exporter ou supprimer tes données",
      summary:
        "Ton journal t'appartient. Comment en prendre une copie, et ce que la suppression retire.",
      sections: [
        {
          heading: "Exporte ton historique",
          blocks: [
            {
              p: "Tu peux exporter tout ton historique d'entraînement depuis l'application — séances, mouvements, séries et état de l'arbre de compétences — dans un fichier que tu conserves. Fais-le avant de supprimer un compte si tu veux garder le journal.",
            },
          ],
        },
        {
          heading: "Supprime ton compte",
          blocks: [
            {
              p: "Supprimer ton compte retire tes données d'entraînement des systèmes actifs. Il n'y a pas de retour en arrière et le journal ne peut plus être restauré.",
            },
          ],
        },
        {
          heading: "Ce qui subsiste",
          blocks: [
            {
              p: "Rien de ton historique d'entraînement. Des diagnostics agrégés et non identifiants peuvent être conservés un court moment pour garder le service fiable. La politique de confidentialité donne le détail complet.",
            },
          ],
        },
      ],
    },
  },
};
