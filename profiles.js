window.election = {
  endpoint: "",
  github: {
    enabled: true,
    repository: "lamen-labs/lamen-labs-elections",
    electionId: "bureau-2026-12",
    publicKey: "MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEAsyqZbk7wEIBnUrOi1E0gN/5KMOggazQSO1EaUkgl5ho6tQGXfvS83TnRDQrhO5aIu7Ety4XEbBLYbkrDn+WhXRx38hHFNYFvhmbngXFwsGlfi8n5J+kJNN+iMn5dQvHYnLuT1+gQBHZB1WGL6HAw4rCJgDDTMYFsP8n5d3HrtJUgivVzd+cta7FyNgKfTIsd5S9aEjGx0bQ0ycv+KWWvOgkDFWrDeG/TlTzDBN6+OvZmkT157B+jWjLDJOKyvg6Nbe8Rb/u0xZ7G7r0ROLniqWOOPKTorffjo2qq2s4UYa3Ebkr08vKS4u0TxR0b/I42mo/zrzkFEfJHgEABLZoekNBKV9X9VgQG//ILVozfKhhWrLsv0nvYntRWVKo7/olA+R4IZJ3Xe0kDp4leJYPQkk+eYDGhstaZUVnBPK99FeQp4lQNJOdkGwWdkMqm6D9zEJRSNkQxRqcQluA8q8iQ13m29+A7KVS7uAUjF2A8/Up5Gd0hR94yR9uPAOmICR5/AgMBAAE=",
  },
  closesAt: "2026-12-11T00:00:00+01:00",
  roles: {
    president: "Présidence",
    vice: "Vice-présidence",
    secretariat: "Secrétariat général",
    tresorerie: "Trésorerie",
    science: "Direction scientifique",
    technique: "Direction technique",
    communication: "Communication et engagement communautaire",
  },
  initialCandidates: {
    president: ["frejus-laleye"],
    vice: ["ange-mikael-mousse"],
    secretariat: ["vincent-zossou"],
    tresorerie: [],
    science: ["bonaventure-dossou", "foutse-yuehgoh"],
    technique: ["salomon-kabongo"],
    communication: ["sakayo-toadoum-sari"],
  },
  profiles: {
    "aboubacar-tuo": {
      name: "Aboubacar Tuo",
      affiliation: "CEA List",
      hasPortrait: false,
      topics: ["IA générative multimodale", "Modèles vision-langage"],
      links: [
        ["Google Scholar", "https://scholar.google.com/citations?user=5fE1oWwAAAAJ"],
      ],
    },
    "ange-mikael-mousse": {
      name: "Ange Mikaël Mousse",
      affiliation: "Institut universitaire de technologie, Université de Parakou",
      bio: [
        "Ange Mikaël Mousse est maître de conférences en informatique à l’Institut universitaire de technologie de l’Université de Parakou. Il a réalisé son doctorat en cotutelle entre l’Université d’Abomey-Calavi et l’Université du Littoral Côte d’Opale. Son parcours d’enseignement et de recherche l’a également conduit à l’Université de Lille, au sein du Centre de recherche en informatique, signal et automatique de Lille.",
        "Ses travaux en vision par ordinateur portent sur la reconnaissance d’activités et le suivi de personnes à partir de plusieurs caméras. Il a notamment étudié comment combiner différents angles de vue pour détecter des chutes et reconnaître des postures. Ses recherches appliquées vont de l’assistance aux personnes malvoyantes à la classification de tomates à partir d’images prises dans des scènes complexes. Il a aussi travaillé sur la cartographie interactive d’infrastructures locales.",
      ].join("\n\n"),
      topics: ["Vision par ordinateur", "Reconnaissance d’activités", "Apprentissage automatique"],
      links: [
        ["Site personnel", "https://sites.google.com/view/amousse/bio"],
        ["Publications", "https://sites.google.com/view/amousse/recherche/publications"],
      ],
    },
    "frejus-laleye": {
      name: "Fréjus Laleye",
      affiliation: "Opscidia",
      bio: [
        "Fréjus Laleye est chercheur en traitement automatique des langues et directeur technique chez Opscidia, où il a d’abord dirigé la R&D en intelligence artificielle. Il y développe des méthodes pour rechercher et extraire l’information dans la littérature scientifique. Au CEA List, il a également travaillé sur le traitement des dialogues médicaux en français.",
        "Son doctorat sur le fongbé a étudié comment les tons peuvent aider à transcrire automatiquement la parole. Avec ses équipes, il a développé des systèmes de reconnaissance vocale et étudié la traduction directe du fongbé parlé vers le français. Il a contribué au projet J’aime Ma Langue, qui a recueilli environ 695 heures de parole dans les douze départements du Bénin. Il propose aussi une formation pratique pour apprendre à utiliser et à évaluer des modèles de reconnaissance et de synthèse vocales en fongbé et en wolof.",
      ].join("\n\n"),
      topics: ["Reconnaissance vocale", "Langues gbe", "Extraction d’informations"],
      links: [
        ["Site personnel", "https://laleye.github.io/"],
        ["Équipe Opscidia", "https://www.opscidia.com/fr/equipe/"],
        ["Projet J’aime Ma Langue", "https://www.jaimemalangue.bj/publications/"],
        ["Publications", "https://aclanthology.org/people/frejus-a-a-laleye/unverified/"],
        ["LinkedIn", "https://fr.linkedin.com/in/fr%C3%A9jus-laleye-9b767b94"],
      ],
    },
    "bonaventure-dossou": {
      name: "Bonaventure F. P. Dossou",
      affiliation: "ServiceNow, Mila et Université McGill",
      bio: [
        "Bonaventure F. P. Dossou est chercheur scientifique senior chez ServiceNow. Formé en mathématiques et en informatique, il a obtenu son doctorat en informatique à McGill, au sein de Mila, sous la direction de Jackie Cheung. Il a collaboré avec Yoshua Bengio et Dianbo Liu sur la découverte de médicaments et mené des recherches chez Google Research, Amazon Research et au Groupe de la Banque mondiale.",
        "Il étudie l’apprentissage actif bayésien, la quantification de l’incertitude et l’évaluation adaptative, avec des applications en santé, pour les langues peu dotées et pour la découverte scientifique. Ses travaux pionniers en reconnaissance vocale et en traduction du fongbé ont contribué à l’intégration de cette langue dans Google Traduction en 2024. Il a aussi travaillé sur la traduction d’articles de presse dans plusieurs langues africaines et sur la fiabilité des réponses de l’IA à des questions de santé en Afrique.",
        "Il a cocréé Lanfrica et cofondé Black at Mila pour favoriser la participation des personnes noires à la vie scientifique de Mila. Directeur scientifique de OuiTogether, il siège au conseil d’administration de Kabod Group. En 2026, l’Oxford Global Think Tank l’a inclus dans l’Africa AI 100 et la Society for AI Advancement l’a classé 20e dans son Top 40 Under 40 African AI Achievers.",
      ].join("\n\n"),
      topics: ["Quantification de l’incertitude", "Langues peu dotées", "Reconnaissance vocale", "IA pour la santé"],
      links: [
        ["Site personnel", "https://bonaventuredossou.github.io/"],
        ["Profil Mila", "https://mila.quebec/fr/annuaire/bonaventure-dossou"],
        ["Publications", "https://scholar.google.com/citations?user=2J581k0AAAAJ"],
        ["LinkedIn", "https://www.linkedin.com/in/bonaventuredossou/"],
        ["Africa AI 100", "https://www.oxfordthinktank.org/publications/africa-ai-100-2026"],
        ["Top 40 Under 40", "https://africanaisummit.org/top-40.html"],
      ],
    },
    "fadel-thior": {
      name: "Fadel Thior",
      affiliation: "MBZUAI",
      bio: [
        "Fadel Thior est doctorant en traitement automatique des langues au sein du groupe RiTUAL à MBZUAI. Formé au master africain en intelligence artificielle à AIMS Rwanda, il étudie comment reconnaître la parole et traiter les textes lorsque les locuteurs alternent entre plusieurs langues. Il s’intéresse aux méthodes qui demandent peu de données annotées et à l’évaluation de leur fiabilité auprès de publics peu représentés.",
        "Chez Lelapa AI, il a contribué à InkubaLM, un modèle de langue compact conçu pour des langues africaines peu dotées. Il a aussi participé au projet Esethu, qui associe les communautés à la gestion des données qu’elles produisent et au partage des bénéfices liés à leur utilisation. L’équipe a appliqué cette démarche à un corpus de parole en isiXhosa.",
      ].join("\n\n"),
      topics: ["Reconnaissance vocale", "Alternance codique", "Modèles multilingues"],
      links: [
        ["Profil institutionnel", "https://ritual-mbzuai.github.io/web/team/"],
        ["Publications", "https://aclanthology.org/people/fadel-thior/unverified/"],
        ["LinkedIn", "https://ae.linkedin.com/in/fadel-thior-25a33b178"],
      ],
    },
    "foutse-yuehgoh": {
      name: "Foutse Yuehgoh",
      affiliation: "KmerAI · Cnam (doctorat)",
      bio: [
        "Foutse Yuehgoh est chercheuse en IA et spécialiste de la science des données. Après s’être formée à AIMS Sénégal et à l’Université Paris-Saclay, elle a réalisé au Cnam un doctorat sur les graphes multiplexes, qui représentent plusieurs types de relations pour améliorer la recommandation. Elle a appliqué ces méthodes à la veille documentaire, puis développé des outils d’extraction d’informations et des graphes de connaissances pour des textes juridiques de l’OHADA.",
        "Elle a contribué à créer des tests pour mesurer la capacité des modèles d’IA à tirer des conclusions à partir d’un texte, à résoudre des problèmes de mathématiques et à répondre à des questions de connaissances dans 17 langues africaines peu dotées. En santé, elle a participé à une évaluation des réponses de l’IA fondée sur des questions recueillies auprès de plus de 60 établissements de formation médicale dans 16 pays africains.",
        "Elle a fondé KmerAI pour élargir l’accès à l’IA au Cameroun, coorganise IndabaX Cameroon et a présidé le comité de sélection du Deep Learning Indaba 2026.",
      ].join("\n\n"),
      topics: ["Graphes de connaissances", "Recommandation", "Extraction d’informations"],
      links: [
        ["Site personnel", "https://foutse.github.io/"],
        ["Publications", "https://scholar.google.com/citations?user=0xPvl2EAAAAJ"],
        ["LinkedIn", "https://fr.linkedin.com/in/foutse-yuehgoh-phd-9105b184"],
      ],
    },
    "junior-cedric-tonga": {
      name: "Junior Cedric Tonga",
      affiliation: "MBZUAI",
      bio: [
        "Junior Cedric Tonga est doctorant en traitement automatique des langues à MBZUAI, sous la direction de Fajri Koto et Xiuying Chen. Formé en informatique à l’Université de Gabès puis en mathématiques, vision et apprentissage à l’ENS Paris-Saclay, il a étudié l’analyse de textes en camfranglais et a travaillé comme collaborateur de recherche à MBZUAI avant son doctorat.",
        "Il cherche à savoir comment les modèles multilingues représentent les connaissances culturelles et les mobilisent pour raisonner. Il a contribué à concevoir, avec des locuteurs de treize pays, une évaluation du raisonnement en arabe standard, ainsi qu’à extraire des graphes de connaissances culturelles à partir de modèles de langue. Il étudie aussi l’usage de ces modèles pour fournir des retours pédagogiques sur des exercices de mathématiques.",
      ].join("\n\n"),
      topics: ["Évaluation des modèles", "Raisonnement culturel", "IA multilingue"],
      links: [
        ["Site personnel", "https://juniortonga.github.io/"],
        ["Équipe de recherche", "https://www.kotolab-mbzuai.com/people"],
        ["Publications", "https://scholar.google.com/citations?user=DI_oyPUAAAAJ"],
        ["LinkedIn", "https://ae.linkedin.com/in/junior-cedric-tonga-130b2521a"],
      ],
    },
    "lyse-naomi-wamba-momo": {
      name: "Lyse Naomi Wamba Momo",
      affiliation: "KU Leuven (doctorat)",
      bio: [
        "Lyse Naomi Wamba Momo est chercheuse en apprentissage automatique pour la santé. Elle a mené son doctorat au centre STADIUS de KU Leuven, en collaboration avec l’hôpital universitaire de Louvain. Sa thèse portait sur la prévision de la durée des séjours hospitaliers, notamment en soins intensifs, pour aider les équipes à planifier l’occupation des lits.",
        "Elle a étudié comment adapter un modèle à un hôpital disposant de peu de données et comment rendre ses prévisions plus compréhensibles pour les équipes soignantes. En apprentissage fédéré, elle a contribué à une méthode qui sélectionne les établissements les plus pertinents pour entraîner un modèle commun, tout en conservant les dossiers des patients sur place. Dans leur étude, l’équipe a sélectionné environ 45 hôpitaux parmi plus de 180 et accéléré l’entraînement sans perte de précision.",
      ].join("\n\n"),
      topics: ["IA pour la santé", "Apprentissage fédéré", "Adaptation de domaine"],
      links: [
        ["Publications", "https://orcid.org/0000-0002-9019-0236"],
        ["Doctorat à KU Leuven", "https://research.kuleuven.be/doctoraldefences/en/3E190819"],
      ],
    },
    "mame-diarra-toure": {
      name: "Mame Diarra Toure",
      affiliation: "Université McGill",
      bio: [
        "Mame Diarra Toure est doctorante en mathématiques appliquées à l’Université McGill sous la direction de David Stephens. Diplômée de l’ENSIIE et de l’Université Paris-Saclay, elle a travaillé en modélisation quantitative et au centre JACOBB. Elle développe des réseaux neuronaux bayésiens qui demandent moins de mémoire et de calcul. Ses travaux sur les sources d’incertitude aident à repérer quand un modèle est utilisé hors de ses conditions d’entraînement et quand une réponse mérite une vérification humaine.",
        "Elle applique ces méthodes aux séries temporelles de capteurs avec l’Institut de recherche d’Hydro-Québec et à l’évaluation de systèmes d’aide au diagnostic des maladies rares. Elle a reçu la bourse d’excellence Femmes en IA de Mila en 2024 et une bourse de l’Institut des sciences mathématiques en 2026. Elle accompagne aussi des lycéennes au Sénégal avec Jiggen In STEM.",
      ].join("\n\n"),
      topics: ["Apprentissage bayésien", "Quantification de l’incertitude", "Fiabilité des modèles"],
      links: [
        ["Site personnel", "https://arradiat.github.io/"],
        ["Profil Mila", "https://mila.quebec/fr/annuaire/mame-diarra-toure"],
        ["Recherche à McGill", "https://www.mcgill.ca/newsroom/channels/news/mcgill-researchers-develop-more-efficient-way-identify-when-ai-responses-may-need-human-review-373879"],
        ["Publications", "https://scholar.google.com/citations?user=F6Cuhc8AAAAJ"],
      ],
    },
    "sakayo-toadoum-sari": {
      name: "Sakayo Toadoum Sari",
      affiliation: "CRIL (CNRS et Université d’Artois)",
      bio: [
        "Sakayo Toadoum Sari est doctorant en IA au Centre de recherche en informatique de Lens et enseigne l’algorithmique à l’Université d’Artois. Formé en physique, en mathématiques industrielles et en apprentissage automatique, il combine traitement des langues et méthodes formelles pour comprendre comment les personnes relient des événements dans leurs récits, notamment dans des témoignages sur la migration.",
        "Il a contribué à constituer le premier corpus public de textes alignés en ngambay et en français, puis à adapter et comparer trois modèles pour traduire du ngambay vers le français. Il a également participé à des évaluations de traduction pour des langues africaines peu dotées et travaillé sur la reconnaissance et la synthèse vocales. Avec Sakayo Tech et ses activités de mentorat au Tchad, il rend les outils et les métiers de l’IA plus accessibles à un public francophone.",
      ].join("\n\n"),
      topics: ["Traduction automatique", "Raisonnement causal", "Langues peu dotées"],
      links: [
        ["Site personnel", "https://toadoum.github.io/"],
        ["Profil CRIL", "https://www.cril.univ-artois.fr/phds/sakayo/"],
        ["Publications", "https://scholar.google.com/citations?user=uKClSfsAAAAJ"],
        ["LinkedIn", "https://www.linkedin.com/in/toadoum/"],
      ],
    },
    "salomon-kabongo": {
      name: "Salomon Kabongo",
      affiliation: "State Farm",
      bio: [
        "Salomon Kabongo est chercheur en IA et ingénieur logiciel principal dans l’équipe Innovation de State Farm. Formé en mathématiques et en informatique à l’Université de Lubumbashi, il a réalisé son doctorat à l’Université Leibniz de Hanovre. Il y a développé des méthodes pour extraire des articles scientifiques les tâches, jeux de données, métriques et résultats qui permettent de comparer des expériences. Ces travaux ont alimenté l’Open Research Knowledge Graph.",
        "Ses recherches couvrent aussi l’IA multimodale et la vision par ordinateur. Avec Masakhane, il a contribué à la traduction vocale de l’anglais vers le lingala. Il a aussi participé à la création de tests pour comparer les capacités de compréhension et de raisonnement des modèles d’IA dans 17 langues africaines peu dotées. L’Oxford Global Think Tank l’a inclus dans l’Africa AI 100 2026 pour ses contributions aux technologies linguistiques du tshiluba. Il produit également des contenus de formation en cinq langues.",
      ].join("\n\n"),
      topics: ["IA multimodale", "Extraction d’informations", "Graphes de connaissances"],
      links: [
        ["Site personnel", "https://www.drkabongo.com/"],
        ["Doctorat à Hanovre", "https://research.uni-hannover.de/de/publications/scholarly-information-extraction-for-leaderboard-construction/"],
        ["Publications", "https://scholar.google.com/citations?user=BPDma7YAAAAJ"],
        ["LinkedIn", "https://www.linkedin.com/in/salomon-kabongo"],
        ["Africa AI 100", "https://www.oxfordthinktank.org/publications/africa-ai-100-2026"],
      ],
    },
    "semevo-arnaud-ahouandjinou": {
      name: "Sèmèvo Arnaud R. M. Ahouandjinou",
      affiliation: "Université d’Abomey-Calavi · LRSIA",
      hasPortrait: false,
      topics: ["Vision par ordinateur", "Apprentissage automatique", "Traitement d’images et de vidéos"],
      links: [
        ["Google Scholar", "https://scholar.google.com/citations?user=13DHnfkAAAAJ"],
      ],
    },
    "vincent-zossou": {
      name: "Vincent Zossou",
      affiliation: "Assistance publique – Hôpitaux de Paris (AP-HP)",
      bio: [
        "Vincent Zossou est ingénieur de recherche en bioinformatique à l’AP-HP. Il a effectué son doctorat entre l’Université Paris-Saclay et l’Université d’Abomey-Calavi, avec des travaux au Centre de recherche en épidémiologie et santé des populations. Sa thèse a étudié comment analyser les scanners et délimiter les lésions pour aider à détecter des cancers du foie.",
        "À l’AP-HP, il contribue à extraire des informations de comptes rendus d’oncologie, comme le stade d’un cancer, et à les structurer avec le standard FHIR pour faciliter leur échange entre systèmes de santé. Il étudie aussi comment l’IA générative peut documenter les étapes de ce traitement pour en faciliter la vérification. Auparavant, il a mené des projets d’analyse de données satellitaires et de modélisation prédictive au Bénin. Il intervient dans les échanges scientifiques du réseau AFRICAI sur l’IA et l’imagerie biomédicale.",
      ].join("\n\n"),
      topics: ["Imagerie médicale", "Traitement des textes cliniques", "IA pour la santé"],
      links: [
        ["Profil professionnel", "https://africai.org/2025/08/16/africai-journal-club-august-26-2025/"],
        ["Doctorat en imagerie médicale", "https://hal.science/tel-05016575"],
        ["Publications", "https://pubmed.ncbi.nlm.nih.gov/?term=Zossou+V%5BAuthor%5D+OR+Zossou+VBS%5BAuthor%5D"],
        ["LinkedIn", "https://fr.linkedin.com/in/vincent-zossou-8a4a48144"],
      ],
    },
  },
};
