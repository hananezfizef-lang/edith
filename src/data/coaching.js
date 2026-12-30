// src/data/coaching.js — Fiches de méthode & Test de mémoire pour EDITH v12

export const COACHING_FICHES = [
  {
    id: 'justifier',
    num: 1,
    titre: 'Justifier sa réponse',
    cat: 'Méthode Français',
    resume: 'Rédiger des phrases complètes et prouver ce que tu dis avec le texte.',
    etapes: [
      {
        t: 'Respecter les règles de langue',
        p: 'Fais des phrases correctes et plutôt courtes. N’oublie pas les majuscules, la ponctuation et relis-toi.'
      },
      {
        t: 'Reprendre les éléments de la question',
        p: 'Ne commence jamais par « oui/non car… », « car… » ou « Il/Elle ». Imagine que ton correcteur ne connaît pas la question !',
        ex: 'Pourquoi Pierre et Jacques se disputent-ils ? → Pierre et Jacques se disputent car ils ne sont pas d’accord.'
      },
      {
        t: 'Prouver avec une citation',
        p: 'Ajoute une citation exacte entre guillemets et indique le numéro de la ligne entre parenthèses : « … » (l. 8).'
      }
    ],
    defi: 'Dans un texte, trouve une preuve et rédige une phrase qui reprend les mots de la question + une citation.'
  },
  {
    id: 'brouillon',
    num: 2,
    titre: 'Travailler au brouillon',
    cat: 'Rédaction',
    resume: 'Ne rédige jamais tout de suite au propre : trie et organise tes idées d’abord.',
    etapes: [
      {
        t: 'Analyser le sujet',
        p: 'Repère : le type de texte (récit, poème, description…), le sujet, le narrateur, le lieu/époque, les personnages et le temps demandé.'
      },
      {
        t: 'Chercher et organiser ses idées',
        p: 'Note toutes tes idées en vrac, barre celles que tu ne gardes pas, regroupe-les par couleurs puis numérote tes paragraphes.'
      },
      {
        t: 'Rédiger et vérifier',
        p: 'Si tu manques de temps, rédige au moins le début et la fin au brouillon. Écris en gros tes pense-bêtes (ex. « SAUTER DES LIGNES », « ÉVITER LES RÉPÉTITIONS »).'
      }
    ],
    defi: 'Avant ta prochaine rédaction, fais un tableau d’analyse du sujet sur ton brouillon.'
  },
  {
    id: 'comparer',
    num: 3,
    titre: 'Comparer des documents',
    cat: 'Histoire-Géo / Français',
    resume: 'Rapprocher ou opposer deux documents sur un même thème.',
    etapes: [
      {
        t: 'S’intéresser au paratexte',
        p: 'Lis d’abord les sources, titres, auteurs et dates de chaque document.'
      },
      {
        t: 'Dresser des listes',
        p: 'Liste d’abord les points communs, puis les différences précises entre les documents.'
      },
      {
        t: 'Analyser les relations',
        p: 'Explique pourquoi ils se ressemblent ou s’opposent (influence, époque, point de vue…).'
      }
    ],
    defi: 'Prends deux documents de ton cours et note 2 points communs et 2 différences.'
  },
  {
    id: 'image',
    num: 4,
    titre: 'Décrire une image',
    cat: 'Analyse visuelle',
    resume: 'Observer méthodiquement une œuvre, une photo ou une affiche.',
    etapes: [
      { t: 'Les couleurs', p: 'Chaudes (jaune, orange, rouge) ou froides (bleu, vert, violet) ? Effet d’harmonie ou de contraste ?' },
      { t: 'La lumière', p: 'D’où vient-elle ? Crée-t-elle du mystère, du clair-obscur ou de la profondeur ?' },
      { t: 'Le champ', p: 'Repère le premier plan, le second plan, l’arrière-plan et les lignes de force (pyramide, horizontales, verticales).' },
      { t: 'Le cadrage', p: 'Plan d’ensemble (décor), plan moyen (corps entier), plan américain (mi-cuisse), rapproché (poitrine) ou gros plan (détail).' },
      { t: 'L’angle de vue', p: 'Normal (à hauteur), plongée (vu d’en haut, effet d’écrasement) ou contre-plongée (vu d’en bas, effet de grandeur).' }
    ],
    defi: 'Décris l’image de ton manuel préféré en utilisant au moins 3 mots de cette fiche.'
  },
  {
    id: 'microscope',
    num: 5,
    titre: 'Utiliser un microscope',
    cat: 'SVT / Sciences',
    resume: 'Observer un objet invisible à l’œil nu sans casser la lame.',
    etapes: [
      { t: 'Allumer', p: 'Branche la lampe et règle une intensité lumineuse confortable (sans t’éblouir).' },
      { t: 'Placer la lame', p: 'Dépose la lame sur la platine, lamelle vers le haut, maintenue par les valets (pinces), zone centrée.' },
      { t: 'Premier réglage', p: 'Clipse le plus petit objectif. Descends la platine au maximum avec la vis macrométrique, puis remonte lentement jusqu’à voir net.' },
      { t: 'Grossir si besoin', p: 'Tourne le revolver (sans toucher les objectifs) vers l’objectif moyen, puis ajuste avec la vis micrométrique (mise au point fine).' },
      { t: 'Ranger', p: 'Éteins, retire la lame et range ton espace de travail.' }
    ],
    defi: 'Récite les 5 étapes dans l’ordre avant ton prochain TP de SVT.'
  },
  {
    id: 'organiser',
    num: 6,
    titre: 'Organiser son travail',
    cat: 'Organisation',
    resume: 'Ne plus te sentir submergé(e) grâce à quelques routines simples.',
    etapes: [
      { t: 'Un espace calme', p: 'Un bureau propre et rangé, dans le silence, avec les écrans dans une autre pièce.' },
      { t: 'Travailler régulièrement', p: 'Fixe-toi une heure quotidienne. Relis et reformule les leçons du jour (carte mentale, à voix haute…).' },
      { t: 'Prendre de l’avance', p: 'Découpe les gros projets (exposé, livre à lire) en petites étapes sur un planning.' },
      { t: 'Profiter des dispositifs', p: 'Utilise le cahier de texte, les heures de permanence/CDI et l’aide aux devoirs.' },
      { t: 'En cas d’absence', p: 'Regarde le cahier de texte et fais équipe avec un camarade pour récupérer les cours.' }
    ],
    defi: 'Choisis une seule habitude à tester dès aujourd’hui (ex. laisser le téléphone dans une autre pièce).'
  },
  {
    id: 'apprendre',
    num: 7,
    titre: 'Apprendre ses leçons',
    cat: 'Mémorisation',
    resume: 'Retenir durablement sans y passer des heures.',
    etapes: [
      { t: 'Avant d’apprendre', p: 'Écoute en classe, pose tes questions et note ta leçon proprement : comprendre d’abord fait gagner du temps.' },
      { t: 'Raconter la leçon', p: 'Essaie d’abord de te raconter ce que tu as retenu sans regarder ton cahier.' },
      { t: 'Relire le soir même', p: 'Relis calmement à voix haute et repère ce qui est à savoir par cœur (dates, définitions, méthodes).' },
      { t: 'Faire une fiche à ta façon', p: 'Carte mentale, tableau, nuage de mots : garde uniquement l’essentiel.' },
      { t: 'Réciter', p: 'Récite sans regarder, vérifie, puis demande à quelqu’un de t’interroger.' }
    ],
    defi: 'Fais le test de mémoire juste en dessous pour savoir comment ton cerveau retient le mieux !'
  },
  {
    id: 'consigne',
    num: 8,
    titre: 'Lire une consigne',
    cat: 'Méthode générale',
    resume: 'Prendre le temps de tout lire pour éviter les hors-sujets.',
    etapes: [
      { t: 'Lire jusqu’au bout', p: 'Ne fonce jamais tête baissée : lis TOUTES les consignes avant d’écrire la première ligne.' },
      {
        t: 'Utiliser un code couleur',
        p: 'Entoure en VERT les verbes d’action (rédige, entoure…), en ROUGE l’objectif, en BLEU les documents ou connaissances à utiliser.'
      },
      { t: 'Demander si besoin', p: 'Si un mot te bloque (hors évaluation), demande au prof de reformuler la consigne.' }
    ],
    defi: 'Relis l’énoncé de ton prochain exercice et repère le verbe d’action avant de commencer.'
  }
];

export const MEMORY_TEST = {
  titre: 'Quel est ton type de mémoire ?',
  questions: [
    {
      q: 'En cours, tu préfères lorsque le professeur…',
      opts: [
        { k: 'K', txt: 'Raconte des anecdotes en lien avec le cours.' },
        { k: 'V', txt: 'Illustre son cours avec des schémas, des images ou des vidéos.' },
        { k: 'A', txt: 'Prend le temps d’expliquer les notions à l’oral.' }
      ]
    },
    {
      q: 'Tu retiens mieux tes leçons…',
      opts: [
        { k: 'V', txt: 'Avec des dessins, des schémas ou des cartes mentales.' },
        { k: 'K', txt: 'Lorsque tu bouges ou marches.' },
        { k: 'A', txt: 'Lorsque tu les lis ou les récites à voix haute.' }
      ]
    },
    {
      q: 'Quand tu repenses à un cours, tu penses…',
      opts: [
        { k: 'A', txt: 'À des mots ou expressions prononcés par ton professeur.' },
        { k: 'V', txt: 'À la présentation, aux couleurs et à l’organisation sur ta feuille.' },
        { k: 'K', txt: 'À l’heure, au temps qu’il faisait ou à la personne à côté de toi.' }
      ]
    },
    {
      q: 'Quand tu racontes un livre ou un film à un ami…',
      opts: [
        { k: 'V', txt: 'Tu décris les décors et les costumes.' },
        { k: 'A', txt: 'Tu racontes l’histoire et te souviens de plusieurs répliques.' },
        { k: 'K', txt: 'Tu mimes des scènes et partages les émotions ressenties.' }
      ]
    },
    {
      q: 'Quand tu penses à tes dernières vacances…',
      opts: [
        { k: 'A', txt: 'Tu te remémores le planning et les activités faites.' },
        { k: 'V', txt: 'Tu revois les paysages et les couleurs.' },
        { k: 'K', txt: 'Tu revis les émotions ressenties à chaque instant.' }
      ]
    }
  ],
  profils: {
    V: {
      nom: 'Mémoire visuelle',
      desc: 'Tu associes les informations à des images mentales. Tu préfères les leçons synthétiques, schématisées et colorées.',
      conseils: 'Utilise un brouillon, fais des fiches de révision, des cartes mentales, des tableaux et des codes couleurs.'
    },
    A: {
      nom: 'Mémoire auditive',
      desc: 'Tu retiens davantage les sons et les paroles. Tu as besoin d’expliquer ou d’entendre les notions.',
      conseils: 'Lis à voix haute, utilise le bouton « Écouter » d’EDITH, explique la leçon à quelqu’un ou enregistre-toi.'
    },
    K: {
      nom: 'Mémoire kinesthésique',
      desc: 'Tu apprends avec ton corps, en faisant, en bougeant et en t’entraînant.',
      conseils: 'Apprends en marchant, associe les notions à des gestes ou des exemples concrets, et fais beaucoup d’exercices et de jeux.'
    }
  }
};
