export type Locale = 'fr' | 'ar' | 'en';

export type CategoryKey =
  | 'fertilizers'
  | 'seeds'
  | 'phytosanitary'
  | 'solar_panels'
  | 'solar_pumps'
  | 'irrigation'
  | 'equipment';

export type FilterGroup = 'all' | 'inputs' | 'solar_water' | 'equipment';

export type ProductCatalogFilter =
  | 'all'
  | 'fertilizers'
  | 'seeds'
  | 'phytosanitary'
  | 'solar'
  | 'irrigation_equipment';

export interface ProductCategoryItem {
  id: CategoryKey;
  group: Exclude<FilterGroup, 'all'>;
  image: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  applications: string[];
  complianceNote?: string;
}

export interface AgriculturalProductItem {
  id: string;
  categoryKey: CategoryKey;
  catalogFilter: Exclude<ProductCatalogFilter, 'all'>;
  categoryLabel: string;
  formType: string;
  image: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  specs: string[];
  usage: string;
  complianceNote?: string;
}

export interface TranslationBundle {
  meta: {
    langName: string;
    dir: 'ltr' | 'rtl';
  };
  nav: {
    about: string;
    products: string;
    solar: string;
    whyUs: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: {
      label: string;
      value: string;
    }[];
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    valuesTitle: string;
    values: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      id: FilterGroup;
      label: string;
    }[];
    learnMore: string;
    modalClose: string;
    modalApplicationsTitle: string;
    modalHighlightsTitle: string;
    modalRequestInfo: string;
    modalNoteNoPrice: string;
    categories: ProductCategoryItem[];
    catalogEyebrow: string;
    catalogTitle: string;
    catalogSubtitle: string;
    catalogFilters: {
      id: ProductCatalogFilter;
      label: string;
    }[];
    productDetailsBtn: string;
    productQuoteBtn: string;
    productUsageLabel: string;
    productSpecsLabel: string;
    catalogProducts: AgriculturalProductItem[];
  };
  solar: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: {
      index: string;
      title: string;
      description: string;
    }[];
    benefitsTitle: string;
    benefits: string[];
    cta: string;
  };
  whyUs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    placeholderHint: string;
    whatsappCta: string;
    whatsappUnconfigured: string;
    mapTitle: string;
    mapPlaceholderTitle: string;
    mapPlaceholderDesc: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      referenceLabel: string;
      sendAnother: string;
      errors: {
        name: string;
        phone: string;
        email: string;
        subject: string;
        message: string;
        server: string;
      };
    };
  };
  footer: {
    description: string;
    navTitle: string;
    categoriesTitle: string;
    contactTitle: string;
    socialTitle: string;
    socialPlaceholder: string;
    copyright: string;
  };
}

export const translations: Record<Locale, TranslationBundle> = {
  fr: {
    meta: {
      langName: 'Français',
      dir: 'ltr',
    },
    nav: {
      about: 'À propos',
      products: 'Produits',
      solar: 'Énergie solaire',
      whyUs: 'Engagements',
      contact: 'Contact',
      cta: 'Contactez-nous',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      eyebrow: 'AROC AGRI SARL · Maroc',
      headline: 'Des solutions innovantes pour une agriculture durable.',
      subtitle:
        "AROC AGRI SARL accompagne les exploitants agricoles au Maroc avec une offre complète d'engrais, semences, produits de protection autorisés, équipements d'irrigation et systèmes d'énergie solaire.",
      primaryCta: 'Découvrir nos produits',
      secondaryCta: 'Contactez-nous',
      highlights: [
        { label: 'Structure juridique', value: 'AROC AGRI SARL' },
        { label: 'Couverture territoriale', value: 'Marché marocain' },
        { label: 'Pôles d’activité', value: 'Intrants & Énergie solaire' },
        { label: 'Engagement', value: 'Agriculture durable' },
      ],
    },
    about: {
      eyebrow: 'À propos de nous',
      title: 'Un partenaire marocain dédié à la performance et à la durabilité des exploitations.',
      intro:
        "AROC AGRI SARL est une entreprise marocaine spécialisée dans la vente et la distribution d'intrants agricoles, de matériel technique et de solutions d'énergie renouvelable. Nous œuvrons aux côtés des agriculteurs et des professionnels du secteur pour conjuguer rendement agronomique, maîtrise de l'eau et transition énergétique.",
      missionTitle: 'Notre Mission',
      missionText:
        "Fournir aux exploitations agricoles des produits fiables, des technologies d'irrigation efficientes et des solutions solaires adaptées aux conditions climatiques du Maroc.",
      visionTitle: 'Notre Vision',
      visionText:
        "Contribuer activement à une agriculture marocaine moderne, autonome en énergie propre, respectueuse des sols et durablement productive.",
      valuesTitle: 'Nos valeurs fondamentales',
      values: [
        {
          index: '01',
          title: 'Fiabilité & Conformité',
          description:
            'Sélection rigoureuse des fournisseurs et distribution responsable dans le strict respect des réglementations en vigueur.',
        },
        {
          index: '02',
          title: 'Proximité terrain',
          description:
            'Une écoute attentive des besoins réels de chaque exploitation, des petites parcelles aux grands domaines.',
        },
        {
          index: '03',
          title: 'Innovation utile',
          description:
            'Intégration de solutions solaires et d’irrigation localisée conçues pour réduire les coûts d’exploitation.',
        },
        {
          index: '04',
          title: 'Durabilité',
          description:
            'Préservation des ressources hydriques et promotion de pratiques agricoles économes en énergie.',
        },
      ],
    },
    products: {
      eyebrow: 'Produits & Services',
      title: 'Une gamme complète au service de votre exploitation.',
      subtitle:
        'Découvrez nos sept familles de produits et équipements sélectionnés pour répondre aux exigences de l’agriculture moderne au Maroc.',
      filters: [
        { id: 'all', label: 'Toutes les catégories' },
        { id: 'inputs', label: 'Intrants & Semences' },
        { id: 'solar_water', label: 'Solaire & Irrigation' },
        { id: 'equipment', label: 'Matériel agricole' },
      ],
      learnMore: 'En savoir plus',
      modalClose: 'Fermer',
      modalApplicationsTitle: 'Domaines d’application',
      modalHighlightsTitle: 'Solutions proposées',
      modalRequestInfo: 'Demander des renseignements',
      modalNoteNoPrice:
        'Les spécifications, références disponibles et devis personnalisés sont communiqués sur demande auprès de notre équipe.',
      categories: [
        {
          id: 'fertilizers',
          group: 'inputs',
          image: '/src/assets/images/product_fertilizers_1796747698524.jpg',
          title: 'Engrais agricoles',
          shortDesc:
            'Formules minérales, organo-minérales et oligo-éléments pour nourrir les sols et soutenir la croissance des cultures.',
          fullDesc:
            "Nous distribuons une gamme complète d'engrais de fond, de couverture et de fertigation adaptés aux différents types de sols marocains et aux besoins nutritionnels de chaque stade cultural.",
          highlights: [
            'Engrais NPK granulés et solubles pour fertigation',
            'Amendements organiques et améliorants de structure du sol',
            'Oligo-éléments et biostimulants racinaires ou foliaires',
          ],
          applications: ['Céréales & grandes cultures', 'Arboriculture fruitière', 'Maraîchage sous serre et plein champ'],
        },
        {
          id: 'seeds',
          group: 'inputs',
          image: '/src/assets/images/product_seeds_1796747699518.jpg',
          title: 'Semences',
          shortDesc:
            'Semences sélectionnées adaptées aux conditions pédoclimatiques marocaines pour un démarrage homogène.',
          fullDesc:
            'Notre sélection de semences privilégie la vigueur germinative, la régularité de levée et l’adaptation aux cycles culturaux régionaux afin de sécuriser vos mises en culture.',
          highlights: [
            'Semences potagères et maraîchères de plein champ et sous abri',
            'Semences fourragères et de grandes cultures',
            'Variétés sélectionnées pour leur tolérance au stress hydrique',
          ],
          applications: ['Cultures maraîchères', 'Fourrages et élevage', 'Exploitations céréalières'],
        },
        {
          id: 'phytosanitary',
          group: 'inputs',
          image: '/src/assets/images/product_phytosanitary_1796748893198.jpg',
          title: 'Produits phytosanitaires',
          shortDesc:
            'Solutions de protection des cultures distribuées exclusivement dans le cadre légal et réglementaire autorisé.',
          fullDesc:
            "AROC AGRI SARL propose des spécialités phytosanitaires destinées à la protection raisonnée des cultures contre les bioagresseurs, commercialisées uniquement lorsqu'elles disposent des autorisations légales requises au Maroc.",
          highlights: [
            'Fongicides, insecticides et herbicides autorisés',
            'Solutions de biocontrôle et protection intégrée',
            'Conseil sur les bonnes pratiques d’application et délais de sécurité',
          ],
          applications: ['Protection du verger', 'Cultures maraîchères', 'Grandes cultures'],
          complianceNote:
            'Distribution strictement encadrée : uniquement les produits légalement autorisés et homologués conformément à la réglementation marocaine.',
        },
        {
          id: 'solar_panels',
          group: 'solar_water',
          image: '/src/assets/images/product_solar_panels_1796748894177.jpg',
          title: 'Panneaux solaires',
          shortDesc:
            'Modules photovoltaïques haute efficacité conçus pour alimenter durablement vos installations agricoles.',
          fullDesc:
            'Nos panneaux photovoltaïques sont sélectionnés pour leur robustesse face aux fortes chaleurs, à l’ensoleillement intense et à l’empoussièrement fréquent en milieu rural.',
          highlights: [
            'Modules monocristallins à haut rendement énergétique',
            'Structures de montage galvanisées résistantes à la corrosion',
            'Dimensionnement adapté aux besoins électriques de la ferme',
          ],
          applications: ['Alimentation de stations de pompage', 'Hangars et chambres froides', 'Autonomie énergétique rurale'],
        },
        {
          id: 'solar_pumps',
          group: 'solar_water',
          image: '/src/assets/images/product_solar_pump_1796748894099.jpg',
          title: 'Pompes solaires',
          shortDesc:
            'Systèmes de pompage solaire immergés et de surface pour l’exhaure fiable de l’eau sans dépendance réseau.',
          fullDesc:
            'Les kits de pompage solaire permettent d’exploiter puits, forages et bassins de stockage en convertissant directement l’énergie solaire en débit d’eau régulier tout au long de la journée.',
          highlights: [
            'Pompes immergées pour forages profonds et puits',
            'Pompes de surface pour reprise depuis bassins et retenues',
            'Variateurs et régulateurs solaires MPPT avec protections intégrées',
          ],
          applications: ['Forages agricoles', 'Remplissage de bassins', 'Alimentation directe de réseaux goutte-à-goutte'],
        },
        {
          id: 'irrigation',
          group: 'solar_water',
          image: '/src/assets/images/product_irrigation_1796747698684.jpg',
          title: "Systèmes d'irrigation",
          shortDesc:
            'Équipements d’irrigation localisée et de filtration pour optimiser chaque mètre cube d’eau apporté aux cultures.',
          fullDesc:
            "Nous fournissons les composants essentiels à la mise en place de réseaux d'irrigation performants : gaines et rampes goutte-à-goutte, filtration, vannes et raccords haute durabilité.",
          highlights: [
            'Gaines et tubes goutte-à-goutte autorégulants ou standards',
            'Stations de filtration à disques, sable ou tamis',
            'Vannes, collecteurs, injecteurs d’engrais et raccords PEHD',
          ],
          applications: ['Irrigation goutte-à-goutte', 'Micro-aspersion arboricole', 'Stations de tête et fertigation'],
        },
        {
          id: 'equipment',
          group: 'equipment',
          image: '/src/assets/images/product_equipment_1796747700411.jpg',
          title: 'Matériel agricole',
          shortDesc:
            'Outillage professionnel, pulvérisateurs et équipements robustes pour les travaux quotidiens de l’exploitation.',
          fullDesc:
            'Une gamme d’équipements fiables et d’accessoires techniques pensés pour faciliter la préparation du sol, l’entretien des vergers, les traitements et la maintenance des réseaux agricoles.',
          highlights: [
            'Pulvérisateurs à dos, portés et équipements d’épandage',
            'Outillage de taille, greffage et entretien des cultures',
            'Accessoires techniques, pièces d’usure et fournitures diverses',
          ],
          applications: ['Entretien des parcelles', 'Travaux d’arboriculture', 'Maintenance quotidienne des exploitations'],
        },
      ],
      catalogEyebrow: 'Catalogue détaillé',
      catalogTitle: 'Nos produits agricoles & engrais en détail',
      catalogSubtitle:
        'Parcourez une sélection représentative de nos engrais agricoles, intrants et équipements professionnels disponibles sur devis.',
      catalogFilters: [
        { id: 'all', label: 'Tous les produits' },
        { id: 'fertilizers', label: 'Engrais agricoles' },
        { id: 'seeds', label: 'Semences' },
        { id: 'phytosanitary', label: 'Phytosanitaires' },
        { id: 'solar', label: 'Solaire & Pompage' },
        { id: 'irrigation_equipment', label: 'Irrigation & Matériel' },
      ],
      productDetailsBtn: 'Fiche produit',
      productQuoteBtn: 'Demander un devis',
      productUsageLabel: 'Usage recommandé',
      productSpecsLabel: 'Caractéristiques techniques',
      catalogProducts: [
        {
          id: 'npk-granule',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'Engrais agricoles',
          formType: 'Granulés de fond',
          image: '/src/assets/images/product_fertilizer_npk_1796748893893.jpg',
          name: 'Engrais NPK Composés Granulés (15-15-15 / Formules de fond)',
          shortDesc:
            'Nutrition minérale équilibrée azote-phosphore-potassium pour la fertilisation de fond des céréales, oliveraies et cultures maraîchères.',
          fullDesc:
            'Les engrais composés NPK granulés assurent une libération progressive et homogène des éléments majeurs dès le semis ou la reprise végétative, favorisant l’enracinement et la vigueur initiale des cultures.',
          specs: [
            'Granulométrie régulière adaptée à l’épandage mécanique ou manuel',
            'Formulations équilibrées pour fertilisation de fond et de couverture',
            'Conditionnement en sacs agricoles protégés contre l’humidité',
          ],
          usage: 'Grandes cultures, arboriculture fruitière, maraîchage de plein champ.',
        },
        {
          id: 'soluble-fertigation',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'Engrais agricoles',
          formType: 'Soluble & Fertigation',
          image: '/src/assets/images/product_fertilizer_soluble_1796748894750.jpg',
          name: 'Engrais Solubles Cristallins & Acides Humiques',
          shortDesc:
            'Engrais hydrosolubles haute pureté et solutions humiques liquides conçus pour l’injection directe dans les réseaux goutte-à-goutte.',
          fullDesc:
            'Formulés pour une dissolution rapide et totale sans colmatage des goutteurs, nos engrais solubles et amendements humiques liquides permettent d’ajuster précisément les apports nutritifs à chaque stade phénologique.',
          specs: [
            'Solubilité complète dans l’eau d’irrigation sans résidus insolubles',
            'Formules riches en phosphore (démarrage), équilibrées ou potassiques (grossissement)',
            'Acides humiques et fulviques liquides stimulant la zone racinaire',
          ],
          usage: 'Fertigation sous serre, vergers irrigués au goutte-à-goutte, cultures maraîchères intensives.',
        },
        {
          id: 'organic-pellet',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'Engrais agricoles',
          formType: 'Amendement organique',
          image: '/src/assets/images/product_fertilizer_organic_1796748895308.jpg',
          name: 'Amendements Organiques Granulés & Humus du Sol',
          shortDesc:
            'Matière organique stabilisée en bouchons pour enrichir les sols pauvres, améliorer la rétention en eau et activer la vie microbienne.',
          fullDesc:
            'Adaptés aux sols marocains soumis à la sécheresse ou à l’intensification culturale, nos amendements organiques renforcent le complexe argilo-humique et optimisent l’assimilation des engrais minéraux.',
          specs: [
            'Bouchons organiques déshydratés faciles à enfouir ou localiser',
            'Apport durable en matière organique humifiée et oligo-éléments naturels',
            'Amélioration de la structure du sol et de la capacité de rétention hydrique',
          ],
          usage: 'Préparation des sols, plantations arboricoles, cultures maraîchères et biologiques.',
        },
        {
          id: 'mineral-trace',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'Engrais agricoles',
          formType: 'Minéraux & Oligo-éléments',
          image: '/src/assets/images/product_fertilizers_1796747698524.jpg',
          name: 'Engrais Minéraux Spécifiques & Correcteurs de Carences',
          shortDesc:
            'Gamme de minéraux ciblés (azote, calcium, magnésium, fer chélaté, bore, zinc) pour corriger rapidement les carences foliaires et racinaires.',
          fullDesc:
            'Une nutrition complète exige un équilibre entre macronutriments et oligo-éléments. Nos spécialités minérales et chélates préviennent les blocages d’absorption liés au pH calcaire des sols.',
          specs: [
            'Formes chélatées stables en sols alcalins et calcaires',
            'Application possible en fertigation ou en pulvérisation foliaire',
            'Soutien de la floraison, de la nouaison et de la qualité des fruits',
          ],
          usage: 'Agrumes, oliviers, rosacées fruitières et cultures sous serre.',
        },
        {
          id: 'selected-seeds',
          categoryKey: 'seeds',
          catalogFilter: 'seeds',
          categoryLabel: 'Semences',
          formType: 'Semences sélectionnées',
          image: '/src/assets/images/product_seeds_1796747699518.jpg',
          name: 'Semences Maraîchères, Céréalières & Fourragères',
          shortDesc:
            'Lots de semences triées et conditionnées à haut pouvoir germinatif pour le maraîchage, les céréales et l’alimentation fourragère.',
          fullDesc:
            'Sélectionnées pour leur adaptation aux terroirs marocains, nos semences offrent une levée régulière, une bonne vigueur de départ et une tolérance accrue aux aléas climatiques.',
          specs: [
            'Taux de germination contrôlé et pureté variétale rigoureuse',
            'Variétés adaptées aux semis d’automne et de printemps',
            'Disponibilité pour cultures potagères, luzerne, maïs et céréales',
          ],
          usage: 'Semis de plein champ, pépinières maraîchères et parcelles fourragères.',
        },
        {
          id: 'authorized-phyto',
          categoryKey: 'phytosanitary',
          catalogFilter: 'phytosanitary',
          categoryLabel: 'Produits phytosanitaires',
          formType: 'Protection homologuée',
          image: '/src/assets/images/product_phytosanitary_1796748893198.jpg',
          name: 'Spécialités Phytosanitaires & Biocontrôle Autorisés',
          shortDesc:
            'Fongicides, insecticides et solutions de protection intégrée distribués exclusivement avec homologation légale au Maroc.',
          fullDesc:
            'AROC AGRI SARL veille au respect strict de la réglementation phytosanitaire en ne distribuant que des produits dûment autorisés, accompagnés de recommandations de dosage et de sécurité.',
          specs: [
            'Conditionnements étanches avec étiquetage réglementaire complet',
            'Solutions adaptées aux programmes de protection raisonnée des vergers et cultures',
            'Respect rigoureux des délais avant récolte (DAR) et équipements de protection',
          ],
          usage: 'Protection phytosanitaire raisonnée des agrumes, oliviers, légumes et céréales.',
          complianceNote:
            'Commercialisation réservée exclusivement aux spécialités phytosanitaires légalement autorisées et homologuées au Maroc.',
        },
        {
          id: 'mono-solar-panel',
          categoryKey: 'solar_panels',
          catalogFilter: 'solar',
          categoryLabel: 'Panneaux solaires',
          formType: 'Photovoltaïque agricole',
          image: '/src/assets/images/product_solar_panels_1796748894177.jpg',
          name: 'Modules Photovoltaïques Monocristallins Haute Puissance',
          shortDesc:
            'Panneaux solaires conçus pour résister aux températures élevées et alimenter les stations de pompage et bâtiments agricoles.',
          fullDesc:
            'Dotés de cellules monocristallines à haut rendement et d’un cadre en aluminium anodisé robuste, ces modules optimisent la production électrique tout au long de la journée.',
          specs: [
            'Verre trempé antireflet résistant aux poussières et intempéries',
            'Cadre en aluminium anodisé adapté aux structures galvanisées au sol',
            'Haute performance par fort ensoleillement et en début/fin de journée',
          ],
          usage: 'Champs solaires de pompage agricole, hangars, stations de tête.',
        },
        {
          id: 'solar-pump-kit',
          categoryKey: 'solar_pumps',
          catalogFilter: 'solar',
          categoryLabel: 'Pompes solaires',
          formType: 'Pompage & MPPT',
          image: '/src/assets/images/product_solar_pump_1796748894099.jpg',
          name: 'Pompes Solaires Immergées Inox & Variateurs MPPT',
          shortDesc:
            'Groupes de pompage en acier inoxydable couplés à un contrôleur solaire MPPT avec protection manque d’eau pour puits et forages.',
          fullDesc:
            'Conçues pour puiser l’eau directement grâce à l’énergie solaire sans batterie, ces pompes associent moteurs durables, hydraulique inox et pilotage électronique intelligent.',
          specs: [
            'Corps de pompe en acier inoxydable résistant à la corrosion',
            'Contrôleur MPPT optimisant le débit selon l’ensoleillement instantané',
            'Sondes intégrées de protection contre le fonctionnement à sec et les surtensions',
          ],
          usage: 'Exhaure depuis forages profonds, puits agricoles et remplissage de bassins.',
        },
        {
          id: 'drip-irrigation-kit',
          categoryKey: 'irrigation',
          catalogFilter: 'irrigation_equipment',
          categoryLabel: "Systèmes d'irrigation",
          formType: 'Irrigation localisée',
          image: '/src/assets/images/product_irrigation_1796747698684.jpg',
          name: 'Gaines Goutte-à-Goutte, Goutteurs & Filtration',
          shortDesc:
            'Réseaux complets de micro-irrigation avec goutteurs intégrés, filtres à disques ou à sable et raccords PEHD étanches.',
          fullDesc:
            'L’irrigation localisée réduit les pertes par évaporation et permet d’apporter l’eau et les engrais solubles directement au niveau des racines avec une uniformité maximale.',
          specs: [
            'Gaines et rampes en polyéthylène traité anti-UV',
            'Options goutteurs turbulents ou autorégulants pour terrains en pente',
            'Stations de filtration et vannes assurant la longévité du réseau',
          ],
          usage: 'Maraîchage, vergers d’oliviers, agrumes et cultures sous serre.',
        },
        {
          id: 'agri-sprayers-tools',
          categoryKey: 'equipment',
          catalogFilter: 'irrigation_equipment',
          categoryLabel: 'Matériel agricole',
          formType: 'Équipement & Outillage',
          image: '/src/assets/images/product_equipment_1796747700411.jpg',
          name: 'Pulvérisateurs Inox, Outillage & Raccords Laiton',
          shortDesc:
            'Matériel professionnel de pulvérisation, sécateurs d’arboriculture, outils de travail manuel et raccords techniques durables.',
          fullDesc:
            'Des équipements sélectionnés pour leur ergonomie et leur longévité afin d’accompagner les équipes agricoles dans l’entretien quotidien des cultures et des installations.',
          specs: [
            'Pulvérisateurs sous pression à cuve inox ou polyéthylène renforcé',
            'Outillage de taille, greffage et préparation manuelle des parcelles',
            'Vannes et raccords en laiton et PEHD pour réseaux hydrauliques',
          ],
          usage: 'Entretien quotidien des exploitations, traitements localisés et plomberie agricole.',
        },
      ],
    },
    solar: {
      eyebrow: 'Transition énergétique agricole',
      title: "L'énergie solaire au cœur de l'autonomie des exploitations.",
      subtitle:
        "Réduisez durablement vos charges d'énergie et sécurisez l'approvisionnement en eau de vos cultures grâce à des installations solaires dimensionnées pour le terrain marocain.",
      pillars: [
        {
          index: '01',
          title: 'Panneaux photovoltaïques agricoles',
          description:
            'Captage solaire haute performance adapté aux conditions d’ensoleillement et de température des régions agricoles marocaines.',
        },
        {
          index: '02',
          title: 'Pompage solaire performant',
          description:
            'Extraction fiable de l’eau depuis vos forages, puits ou bassins sans facture d’électricité ni consommation de carburant.',
        },
        {
          index: '03',
          title: 'Couplage irrigation localisée',
          description:
            'Association directe entre production solaire et réseaux goutte-à-goutte pour irriguer au bon moment avec précision.',
        },
        {
          index: '04',
          title: 'Solutions renouvelables durables',
          description:
            'Architecture modulaire évolutive permettant d’alimenter stations de tête, éclairage et équipements de la ferme.',
        },
      ],
      benefitsTitle: 'Bénéfices concrets pour les agriculteurs',
      benefits: [
        'Baisse significative des coûts opérationnels liés au gasoil et à l’électricité réseau',
        'Autonomie hydrique et énergétique même dans les zones rurales isolées',
        'Maintenance simplifiée avec des équipements robustes à longue durée de vie',
        'Réduction de l’empreinte carbone de l’exploitation agricole',
      ],
      cta: 'Étudier un projet solaire',
    },
    whyUs: {
      eyebrow: 'Pourquoi choisir AROC AGRI',
      title: 'Des engagements clairs pour bâtir une relation de confiance.',
      subtitle:
        'Nous plaçons la qualité des solutions distribuées et l’accompagnement professionnel au centre de chaque collaboration.',
      items: [
        {
          index: '01',
          title: 'Produits de qualité',
          description:
            'Des intrants et équipements sélectionnés pour leur fiabilité, leur traçabilité et leur tenue en conditions réelles.',
        },
        {
          index: '02',
          title: 'Support client professionnel',
          description:
            'Une équipe réactive à votre écoute pour orienter vos choix techniques et préparer vos commandes avec rigueur.',
        },
        {
          index: '03',
          title: 'Expertise agricole',
          description:
            'Une compréhension concrète des calendriers culturaux, des sols et des contraintes hydriques au Maroc.',
        },
        {
          index: '04',
          title: 'Solutions innovantes',
          description:
            'Convergence entre agronomie moderne, irrigation de précision et énergie solaire photovoltaïque.',
        },
        {
          index: '05',
          title: 'Développement durable',
          description:
            'Engagement constant pour une utilisation responsable des intrants, de l’eau et des ressources naturelles.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact & Devis',
      title: 'Parlons des besoins de votre exploitation.',
      subtitle:
        'Contactez notre équipe pour toute demande d’information sur nos produits agricoles, équipements d’irrigation ou solutions solaires.',
      infoTitle: 'Coordonnées de contact',
      phoneLabel: 'Téléphone',
      emailLabel: 'Email',
      addressLabel: 'Adresse',
      placeholderHint: 'Coordonnée modifiable dans la configuration du site',
      whatsappCta: 'Contacter sur WhatsApp',
      whatsappUnconfigured:
        'Numéro WhatsApp à configurer : renseignez le numéro dans le fichier de configuration de l’entreprise pour activer le lien direct.',
      mapTitle: 'Localisation Google Maps',
      mapPlaceholderTitle: 'Emplacement Google Maps prêt à être intégré',
      mapPlaceholderDesc:
        'La carte interactive Google Maps s’affichera automatiquement ici dès que l’adresse physique et le lien d’intégration seront renseignés.',
      form: {
        nameLabel: 'Nom complet',
        namePlaceholder: 'Votre nom et prénom',
        phoneLabel: 'Téléphone',
        phonePlaceholder: '+212 6XX XX XX XX',
        emailLabel: 'Adresse email',
        emailPlaceholder: 'vous@exemple.ma',
        subjectLabel: 'Objet de la demande',
        subjectPlaceholder: 'Ex. Engrais, Pompage solaire, Irrigation...',
        messageLabel: 'Message',
        messagePlaceholder: 'Décrivez votre besoin, la surface ou les équipements souhaités...',
        submit: 'Envoyer la demande',
        submitting: 'Envoi en cours...',
        successTitle: 'Votre message a bien été enregistré',
        successBody:
          'Nous vous remercions pour votre demande. Notre équipe examinera votre message et vous répondra dans les meilleurs délais.',
        referenceLabel: 'Référence',
        sendAnother: 'Envoyer un autre message',
        errors: {
          name: 'Veuillez saisir votre nom complet (au moins 2 caractères).',
          phone: 'Veuillez saisir un numéro de téléphone valide.',
          email: 'Veuillez saisir une adresse email valide.',
          subject: 'Veuillez préciser l’objet de votre demande.',
          message: 'Veuillez rédiger un message d’au moins 10 caractères.',
          server: 'Une erreur est survenue lors de l’envoi. Veuillez vérifier vos champs et réessayer.',
        },
      },
    },
    footer: {
      description:
        'AROC AGRI SARL accompagne les professionnels de l’agriculture au Maroc avec des fournitures agricoles, systèmes d’irrigation et solutions d’énergie solaire durables.',
      navTitle: 'Navigation',
      categoriesTitle: 'Catégories',
      contactTitle: 'Contact',
      socialTitle: 'Réseaux sociaux',
      socialPlaceholder: 'Liens officiels à renseigner',
      copyright: '© 2026 AROC AGRI SARL. Tous droits réservés.',
    },
  },

  ar: {
    meta: {
      langName: 'العربية',
      dir: 'rtl',
    },
    nav: {
      about: 'من نحن',
      products: 'المنتجات',
      solar: 'الطاقة الشمسية',
      whyUs: 'التزاماتنا',
      contact: 'اتصل بنا',
      cta: 'تواصل معنا',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      eyebrow: 'أروك أغري ش.ذ.م.م · المغرب',
      headline: 'حلول مبتكرة من أجل فلاحة مستدامة.',
      subtitle:
        'تواكب شركة AROC AGRI SARL الفلاحين في المغرب بتشكيلة متكاملة من الأسمدة الفلاحية، البذور، مواد حماية النباتات المرخصة، معدات السقي وأنظمة الطاقة الشمسية.',
      primaryCta: 'اكتشف منتجاتنا',
      secondaryCta: 'اتصل بنا',
      highlights: [
        { label: 'الإطار القانوني', value: 'AROC AGRI SARL' },
        { label: 'التغطية', value: 'السوق المغربي' },
        { label: 'مجالات النشاط', value: 'المستلزمات الفلاحية والطاقة الشمسية' },
        { label: 'الالتزام', value: 'فلاحة مستدامة' },
      ],
    },
    about: {
      eyebrow: 'من نحن',
      title: 'شريك مغربي ملتزم بدعم مردودية واستدامة الضيعات الفلاحية.',
      intro:
        'شركة AROC AGRI SARL هي مؤسسة مغربية متخصصة في بيع وتوزيع المستلزمات الفلاحية، المعدات التقنية وحلول الطاقة المتجددة. نعمل إلى جانب الفلاحين والمهنيين لتحقيق التوازن بين الإنتاجية الزراعية، ترشيد المياه والانتقال الطاقي.',
      missionTitle: 'مهمتنا',
      missionText:
        'تزويد الضيعات الفلاحية بمنتجات موثوقة، تقنيات سقي فعالة وحلول طاقة شمسية ملائمة للمناخ المغربي.',
      visionTitle: 'رؤيتنا',
      visionText:
        'المساهمة الفعالة في تطوير فلاحة مغربية عصرية، مستقلة طاقياً، محافظة على التربة ومنتجة على المدى الطويل.',
      valuesTitle: 'قيمنا الأساسية',
      values: [
        {
          index: '01',
          title: 'الموثوقية والامتثال',
          description: 'انتقاء دقيق للموردين وتوزيع مسؤول في احترام تام للقوانين والمعايير المعمول بها.',
        },
        {
          index: '02',
          title: 'القرب الميداني',
          description: 'الإنصات المستمر للاحتياجات الفعلية لكل ضيعة فلاحية بمختلف مساحاتها.',
        },
        {
          index: '03',
          title: 'الابتكار العملي',
          description: 'توفير حلول شمسية وأنظمة ري موضعي مصممة لتقليص تكاليف التشغيل.',
        },
        {
          index: '04',
          title: 'الاستدامة',
          description: 'الحفاظ على الموارد المائية وتشجيع الممارسات الفلاحية الموفرة للطاقة.',
        },
      ],
    },
    products: {
      eyebrow: 'المنتجات والخدمات',
      title: 'تشكيلة شاملة في خدمة ضيعتكم الفلاحية.',
      subtitle:
        'اكتشفوا فئاتنا السبع من المنتجات والمعدات المختارة لتلبية متطلبات الفلاحة الحديثة بالمغرب.',
      filters: [
        { id: 'all', label: 'جميع الفئات' },
        { id: 'inputs', label: 'الأسمدة والبذور' },
        { id: 'solar_water', label: 'الطاقة الشمسية والسقي' },
        { id: 'equipment', label: 'المعدات الفلاحية' },
      ],
      learnMore: 'المزيد من التفاصيل',
      modalClose: 'إغلاق',
      modalApplicationsTitle: 'مجالات الاستعمال',
      modalHighlightsTitle: 'الحلول المتوفرة',
      modalRequestInfo: 'طلب معلومات إضافية',
      modalNoteNoPrice:
        'تُقدَّم المواصفات التقنية، المراجع المتوفرة وعروض الأسعار حسب الطلب عبر التواصل مع فريقنا.',
      categories: [
        {
          id: 'fertilizers',
          group: 'inputs',
          image: '/src/assets/images/product_fertilizers_1796747698524.jpg',
          title: 'الأسمدة الفلاحية',
          shortDesc: 'تركيبات معدنية وعضوية وعناصر صغرى لتغذية التربة ودعم نمو المزروعات.',
          fullDesc:
            'نوزع تشكيلة متنوعة من أسمدة التسميد الأساسي والتسميد عبر السقي الملائمة لمختلف أنواع التربة بالمغرب ومراحل نمو المحاصيل.',
          highlights: [
            'أسمدة NPK محببة وقابلة للذوبان لأنظمة التسميد بالسقي',
            'مخصبات عضوية ومحسنات لبنية التربة',
            'عناصر صغرى ومحفزات حيوية للجذور والأوراق',
          ],
          applications: ['الحبوب والزراعات الكبرى', 'الأشجار المثمرة', 'زراعة الخضروات'],
        },
        {
          id: 'seeds',
          group: 'inputs',
          image: '/src/assets/images/product_seeds_1796747699518.jpg',
          title: 'البذور',
          shortDesc: 'بذور منتقاة متكيفة مع الظروف المناخية والتربة المغربية لضمان إنبات متجانس.',
          fullDesc:
            'تركز تشكيلتنا من البذور على قوة الإنبات، تجانس النمو والتكيف مع الدورات الزراعية الجهوية لتأمين انطلاقة ناجحة لمحاصيلكم.',
          highlights: [
            'بذور الخضروات للحقول المكشوفة والبيوت المغطاة',
            'بذور الأعلاف والزراعات الكبرى',
            'أصناف مختارة لتحمل الإجهاد المائي',
          ],
          applications: ['زراعة الخضروات', 'الأعلاف وتربية الماشية', 'الضيعات الفلاحية المتنوعة'],
        },
        {
          id: 'phytosanitary',
          group: 'inputs',
          image: '/src/assets/images/product_phytosanitary_1796748893198.jpg',
          title: 'مواد حماية النباتات',
          shortDesc: 'حلول وقاية المزروعات الموزعة حصرياً وفق الإطار القانوني والترخيص الرسمي.',
          fullDesc:
            'تقدم AROC AGRI SARL حلولاً لوقاية النباتات من الآفات والأمراض الزراعية، ويتم تسويقها حصرياً للمنتجات المرخصة قانونياً والمطابقة للتشريعات المغربية.',
          highlights: [
            'مبيدات فطرية وحشرية وعشبية مرخصة قانونياً',
            'حلول المكافحة المندمجة والوقاية المعقلنة',
            'إرشادات حول شروط الاستعمال الآمن واحترام فترات ما قبل الجني',
          ],
          applications: ['وقاية البساتين', 'الخضروات', 'الزراعات الكبرى'],
          complianceNote:
            'توزيع مؤطر قانونياً: يتم تسويق المنتجات المصادق عليها والمرخصة رسمياً فقط وفق القوانين المغربية.',
        },
        {
          id: 'solar_panels',
          group: 'solar_water',
          image: '/src/assets/images/product_solar_panels_1796748894177.jpg',
          title: 'الألواح الشمسية',
          shortDesc: 'ألواح كهروضوئية عالية الكفاءة مصممة لتزويد التجهيزات الفلاحية بطاقة مستدامة.',
          fullDesc:
            'ألواحنا الشمسية مختارة لصلابتها وقدرتها على تحمل درجات الحرارة المرتفعة والإشعاع الشمسي القوي والغبار في الوسط القروي.',
          highlights: [
            'ألواح أحادية البلورة بمردودية طاقية عالية',
            'هياكل تثبيت مجلفنة مقاومة للتآكل',
            'تصميم مدروس حسب الاحتياجات الكهربائية للضيعة',
          ],
          applications: ['تشغيل محطات الضخ', 'المستودعات وغرف التبريد', 'الاستقلالية الطاقية القروية'],
        },
        {
          id: 'solar_pumps',
          group: 'solar_water',
          image: '/src/assets/images/product_solar_pump_1796748894099.jpg',
          title: 'المضخات الشمسية',
          shortDesc: 'أنظمة ضخ شمسية غاطسة وسطحية لضخ المياه بانتظام دون الاعتماد على الشبكة.',
          fullDesc:
            'تتيح أنظمة الضخ الشمسي استغلال الآبار والأثقاب والأحواض المائية عبر تحويل الطاقة الشمسية مباشرة إلى تدفق مائي مستقر طوال اليوم.',
          highlights: [
            'مضخات غاطسة للأثقاب العميقة والآبار',
            'مضخات سطحية للضخ من الأحواض والصهاريج',
            'محولات ومنظمات شمسية MPPT مزودة بأنظمة حماية مدمجة',
          ],
          applications: ['الأثقاب الفلاحية', 'ملء الأحواض المائية', 'تزويد شبكات السقي بالتنقيط مباشرة'],
        },
        {
          id: 'irrigation',
          group: 'solar_water',
          image: '/src/assets/images/product_irrigation_1796747698684.jpg',
          title: 'أنظمة السقي',
          shortDesc: 'تجهيزات السقي الموضعي والترشيح لتثمين كل قطرة ماء تصل إلى المزروعات.',
          fullDesc:
            'نوفر المكونات الأساسية لتركيب شبكات سقي عالية الفعالية: أنابيب السقي بالتنقيط، محطات الترشيح، الصمامات والوصلات المتينة.',
          highlights: [
            'أنابيب السقي بالتنقيط العادية والمنظمة للضغط',
            'محطات الترشيح بالأقراص أو الرمل أو المصافي',
            'صمامات، مجمعات، حاقنات الأسمدة ولوازم PEHD',
          ],
          applications: ['السقي بالتنقيط', 'السقي الموضعي للأشجار المثمرة', 'محطات التسميد بالسقي'],
        },
        {
          id: 'equipment',
          group: 'equipment',
          image: '/src/assets/images/product_equipment_1796747700411.jpg',
          title: 'المعدات الفلاحية',
          shortDesc: 'أدوات مهنية، مرشات ومعدات متينة لمواكبة الأشغال اليومية داخل الضيعة.',
          fullDesc:
            'مجموعة موثوقة من الآلات والأدوات التقنية المصممة لتسهيل تهيئة التربة، صيانة البساتين، عمليات الرش وصيانة شبكات الضيعة.',
          highlights: [
            'مرشات ظهرية ومحمولة ومعدات النثر',
            'أدوات التقليم والتطعيم والعناية بالمزروعات',
            'مستلزمات الصيانة الفلاحية المتنوعة',
          ],
          applications: ['صيانة الحقول', 'أشغال الأشجار المثمرة', 'الاستخدام اليومي بالضيعة'],
        },
      ],
      catalogEyebrow: 'الكتالوج التفصيلي',
      catalogTitle: 'منتجاتنا الفلاحية والأسمدة بالتفصيل',
      catalogSubtitle:
        'تصفحوا تشكيلة حقيقية من الأسمدة الفلاحية، البذور والمعدات المهنية المتوفرة عند الطلب.',
      catalogFilters: [
        { id: 'all', label: 'جميع المنتجات' },
        { id: 'fertilizers', label: 'الأسمدة الفلاحية' },
        { id: 'seeds', label: 'البذور' },
        { id: 'phytosanitary', label: 'حماية النباتات' },
        { id: 'solar', label: 'الطاقة الشمسية والضخ' },
        { id: 'irrigation_equipment', label: 'السقي والمعدات' },
      ],
      productDetailsBtn: 'بطاقة المنتج',
      productQuoteBtn: 'طلب عرض سعر',
      productUsageLabel: 'الاستعمال الموصى به',
      productSpecsLabel: 'المواصفات التقنية',
      catalogProducts: [
        {
          id: 'npk-granule',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'الأسمدة الفلاحية',
          formType: 'سماد محبب أساسي',
          image: '/src/assets/images/product_fertilizer_npk_1796748893893.jpg',
          name: 'أسمدة NPK المركبة المحببة (15-15-15 / تسميد أساسي)',
          shortDesc:
            'تغذية معدنية متوازنة بالآزوت والفوسفور والبوتاسيوم للتسميد الأساسي للحبوب وبساتين الزيتون والخضروات.',
          fullDesc:
            'توفر أسمدة NPK المحببة تحرراً تدريجياً ومتجانساً للعناصر المغذية الرئيسية منذ الزرع أو بداية النمو الخضري، مما يقوي الجذور ويعزز انطلاقة المحصول.',
          specs: [
            'حبيبات متجانسة ملائمة للنثر الآلي أو اليدوي',
            'تركيبات متوازنة للتسميد الأساسي وتسميد التغطية',
            'تعبئة في أكياس محكمة لحماية السماد من الرطوبة',
          ],
          usage: 'الزراعات الكبرى، الأشجار المثمرة وزراعة الخضروات في الحقول المكشوفة.',
        },
        {
          id: 'soluble-fertigation',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'الأسمدة الفلاحية',
          formType: 'سماد ذواب للتسميد بالسقي',
          image: '/src/assets/images/product_fertilizer_soluble_1796748894750.jpg',
          name: 'الأسمدة الذوابة البلورية والأحماض الهيومية',
          shortDesc:
            'أسمدة عالية النقاء سريعة الذوبان ومحاليل هيومية سائلة مخصصة للحقن المباشر في شبكات السقي بالتنقيط.',
          fullDesc:
            'مصممة للذوبان الكامل دون التسبب في انسداد النقاطات، وتسمح بضبط التغذية بدقة حسب كل مرحلة من مراحل نمو النبات.',
          specs: [
            'ذوبان كامل في مياه السقي دون رواسب',
            'تركيبات غنية بالفوسفور أو متوازنة أو غنية بالبوتاسيوم حسب المرحلة',
            'أحماض هيومية وفولفيك سائلة لتحفيز نمو الجذور',
          ],
          usage: 'البيوت المغطاة، البساتين المسقية بالتنقيط وزراعة الخضروات المكثفة.',
        },
        {
          id: 'organic-pellet',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'الأسمدة الفلاحية',
          formType: 'مخصب عضوي للتربة',
          image: '/src/assets/images/product_fertilizer_organic_1796748895308.jpg',
          name: 'المخصبات العضوية المحببة ومحسنات التربة',
          shortDesc:
            'مادة عضوية مستقرة لإغناء التربة، تحسين قدرتها على الاحتفاظ بالماء وتنشيط الكائنات الدقيقة المفيدة.',
          fullDesc:
            'ملائمة للتربة المغربية المعرضة للإجهاد المائي، حيث تقوي البنية العضوية للتربة وتزيد من فعالية امتصاص الأسمدة المعدنية.',
          specs: [
            'حبيبات عضوية سهلة الخلط في التربة أو عند الغرس',
            'غنية بالمادة العضوية الدبالية والعناصر الطبيعية',
            'تحسن تهوية التربة وقدرتها على الاحتفاظ بالرطوبة',
          ],
          usage: 'تهيئة التربة، غرس الأشجار المثمرة وزراعة الخضروات.',
        },
        {
          id: 'mineral-trace',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'الأسمدة الفلاحية',
          formType: 'معادن وعناصر صغرى',
          image: '/src/assets/images/product_fertilizers_1796747698524.jpg',
          name: 'الأسمدة المعدنية المتخصصة ومصححات النقص الغذائي',
          shortDesc:
            'عناصر مغذية مستهدفة (الحديد المخلبي، الكالسيوم، المغنيسيوم، البورون والزنك) لتصحيح نقص التغذية بسرعة.',
          fullDesc:
            'تساعد العناصر الصغرى والمركبات المخلبية على تجاوز مشاكل تثبيت المعادن في التربة الكلسية وضمان إزهار وعقد جيدين.',
          specs: [
            'عناصر مخلبية مستقرة في التربة القلوية والكلسية',
            'قابلة للاستعمال عبر السقي أو الرش الورقي',
            'تدعم الإزهار وجودة الثمار ومقاومة الإجهاد',
          ],
          usage: 'الحوامض، الزيتون، الأشجار المثمرة والبيوت المغطاة.',
        },
        {
          id: 'selected-seeds',
          categoryKey: 'seeds',
          catalogFilter: 'seeds',
          categoryLabel: 'البذور',
          formType: 'بذور منتقاة',
          image: '/src/assets/images/product_seeds_1796747699518.jpg',
          name: 'بذور الخضروات، الحبوب والأعلاف المنتقاة',
          shortDesc:
            'بذور منتقاة ذات قدرة إنبات عالية مخصصة لزراعة الخضروات، الحبوب والمحاصيل العلفية.',
          fullDesc:
            'مختارة لتلاؤمها مع المناخ المغربي، وتوفر إنباتاً منتظماً وانطلاقة قوية تساعد على استقرار المردودية.',
          specs: [
            'نسبة إنبات مراقبة ونقاوة صنفية عالية',
            'أصناف ملائمة للزراعات الخريفية والربيعية',
            'تشكيلة تشمل الخضروات، الفصة، الذرة والحبوب',
          ],
          usage: 'المشاتل، الحقول المكشوفة والضيعات العلفية.',
        },
        {
          id: 'authorized-phyto',
          categoryKey: 'phytosanitary',
          catalogFilter: 'phytosanitary',
          categoryLabel: 'مواد حماية النباتات',
          formType: 'وقاية مرخصة',
          image: '/src/assets/images/product_phytosanitary_1796748893198.jpg',
          name: 'مواد وقاية النباتات والمكافحة المندمجة المرخصة',
          shortDesc:
            'مبيدات فطرية وحشرية وحلول وقاية موزعة حصرياً ضمن المنتجات المصادق عليها قانونياً بالمغرب.',
          fullDesc:
            'تلتزم AROC AGRI SARL بتسويق المواد المرخصة رسمياً فقط مع توجيهات واضحة حول الجرعات وفترة الأمان قبل الجني.',
          specs: [
            'عبوات محكمة الإغلاق ببيانات تقنية وقانونية كاملة',
            'حلول متكاملة لحماية البساتين والمزروعات',
            'احترام شروط الاستعمال الآمن والسلامة المهنية',
          ],
          usage: 'الحماية المعقلنة للحوامض، الزيتون، الخضروات والحبوب.',
          complianceNote:
            'يقتصر التوزيع حصرياً على المنتجات الفلاحية المرخصة والمصادق عليها وفق القوانين المغربية.',
        },
        {
          id: 'mono-solar-panel',
          categoryKey: 'solar_panels',
          catalogFilter: 'solar',
          categoryLabel: 'الألواح الشمسية',
          formType: 'طاقة شمسية فلاحية',
          image: '/src/assets/images/product_solar_panels_1796748894177.jpg',
          name: 'ألواح شمسية أحادية البلورة عالية القدرة',
          shortDesc:
            'ألواح كهروضوئية مقاومة للحرارة العالية والغبار لتشغيل محطات الضخ وتجهيزات الضيعة.',
          fullDesc:
            'تتميز بخلايا أحادية البلورة ذات مردودية مرتفعة وإطار ألومنيوم متين يضمن إنتاجاً كهربائياً مستقراً طوال اليوم.',
          specs: [
            'زجاج مقوى مقاوم للغبار والظروف المناخية القاسية',
            'إطار ألومنيوم مؤكسد ملائم للهياكل المعدنية المجلفنة',
            'أداء مستقر في ساعات الذروة الشمسية وبداية ونهاية اليوم',
          ],
          usage: 'محطات الضخ الفلاحية والمستودعات والتجهيزات القروية.',
        },
        {
          id: 'solar-pump-kit',
          categoryKey: 'solar_pumps',
          catalogFilter: 'solar',
          categoryLabel: 'المضخات الشمسية',
          formType: 'ضخ ومنظم MPPT',
          image: '/src/assets/images/product_solar_pump_1796748894099.jpg',
          name: 'مضخات شمسية غاطسة من الفولاذ المقاوم للصدأ ومنظمات MPPT',
          shortDesc:
            'مضخات غاطسة مزودة بوحدة تحكم شمسية MPPT وحماية ضد التشغيل الجاف للآبار والأثقاب.',
          fullDesc:
            'تتيح ضخ المياه مباشرة بالطاقة الشمسية دون الحاجة لبطاريات، مع تدفق منتظم وحماية إلكترونية متكاملة للمحرك.',
          specs: [
            'هيكل مضخة من الفولاذ المقاوم للصدأ 304',
            'وحدة تحكم MPPT لتحسين تدفق المياه حسب شدة الإشعاع',
            'حساسات لحماية المضخة عند انخفاض مستوى الماء أو تقلب الجهد',
          ],
          usage: 'الأثقاب الفلاحية العميقة، الآبار وملء الأحواض المائية.',
        },
        {
          id: 'drip-irrigation-kit',
          categoryKey: 'irrigation',
          catalogFilter: 'irrigation_equipment',
          categoryLabel: 'أنظمة السقي',
          formType: 'السقي بالتنقيط',
          image: '/src/assets/images/product_irrigation_1796747698684.jpg',
          name: 'أنابيب التنقيط، النقاطات ومحطات الترشيح',
          shortDesc:
            'تجهيزات السقي الموضعي والترشيح لتوزيع المياه والأسمدة الذوابة بدقة حول جذور النباتات.',
          fullDesc:
            'تقلل شبكات السقي بالتنقيط من ضياع المياه بالتبخر وتضمن وصول الماء والمغذيات بانتظام إلى كل شتلة أو شجرة.',
          specs: [
            'أنابيب بولي إيثيلين معالجة ضد الأشعة فوق البنفسجية',
            'خيارات نقاطات عادية أو منظمة للضغط للأراضي المنحدرة',
            'محطات ترشيح وصمامات لحماية الشبكة من الانسداد',
          ],
          usage: 'زراعة الخضروات، الزيتون، الحوامض والبيوت المغطاة.',
        },
        {
          id: 'agri-sprayers-tools',
          categoryKey: 'equipment',
          catalogFilter: 'irrigation_equipment',
          categoryLabel: 'المعدات الفلاحية',
          formType: 'معدات وأدوات',
          image: '/src/assets/images/product_equipment_1796747700411.jpg',
          name: 'مرشات فلاحية، أدوات التقليم ولوازم النحاس وPEHD',
          shortDesc:
            'مرشات ضغط متينة، مقصات تقليم مهنية ولوازم تركيب وصيانة شبكات الضيعة.',
          fullDesc:
            'أدوات عملية ومعدات صيانة مختارة لمتانتها لتسهيل أشغال البساتين والمعالجات الموضعية اليومية.',
          specs: [
            'مرشات ضغط بخزانات من الفولاذ المقاوم للصدأ أو البلاستيك المقوى',
            'مقصات ومناشير تقليم وتطعيم مهنية',
            'صمامات ووصلات نحاسية ولوازم شبكات السقي',
          ],
          usage: 'صيانة الضيعات، أشغال البساتين والرش الموضعي.',
        },
      ],
    },
    solar: {
      eyebrow: 'الانتقال الطاقي الفلاحي',
      title: 'الطاقة الشمسية في قلب استقلالية الضيعات الفلاحية.',
      subtitle:
        'قلصوا تكاليف الطاقة بشكل مستدام وأمّنوا تزويد مزروعاتكم بالمياه عبر حلول شمسية مصممة خصيصاً للمجال الفلاحي المغربي.',
      pillars: [
        {
          index: '01',
          title: 'ألواح شمسية فلاحية',
          description: 'التقاط شمسي عالي الكفاءة يتلاءم مع ظروف الإشعاع والحرارة بمختلف الجهات الفلاحية.',
        },
        {
          index: '02',
          title: 'ضخ مائي بالطاقة الشمسية',
          description: 'استخراج منتظم للمياه من الآبار أو الأحواض دون فواتير كهرباء أو استهلاك للوقود.',
        },
        {
          index: '03',
          title: 'تكامل مع السقي الموضعي',
          description: 'ربط مباشر بين الإنتاج الشمسي وشبكات التنقيط لتوزيع المياه بدقة عالية.',
        },
        {
          index: '04',
          title: 'حلول طاقة متجددة مستدامة',
          description: 'أنظمة قابلة للتطوير لتشغيل محطات السقي، الإنارة وتجهيزات الضيعة الأساسية.',
        },
      ],
      benefitsTitle: 'مزايا ملموسة للفلاحين',
      benefits: [
        'تخفيض ملموس في مصاريف المحروقات وفواتير الكهرباء',
        'استقلالية في الماء والطاقة حتى في المناطق القروية البعيدة',
        'صيانة مبسطة بفضل تجهيزات متينة ذات عمر تشغيلي طويل',
        'تقليص الأثر البيئي والانبعاثات داخل الضيعة الفلاحية',
      ],
      cta: 'دراسة مشروع طاقة شمسية',
    },
    whyUs: {
      eyebrow: 'لماذا تختارون AROC AGRI',
      title: 'التزامات واضحة لبناء شراكة مهنية مبنية على الثقة.',
      subtitle: 'نضع جودة المنتجات والمواكبة التقنية الجادة في صميم كل تعاون مع عملائنا.',
      items: [
        {
          index: '01',
          title: 'منتجات عالية الجودة',
          description: 'مستلزمات ومعدات مختارة بعناية من حيث الاعتمادية، الجودة والفعالية الميدانية.',
        },
        {
          index: '02',
          title: 'دعم مهني للعملاء',
          description: 'فريق متجاوب لتوجيه اختياراتكم التقنية ومعالجة طلباتكم بكل جدية ودقة.',
        },
        {
          index: '03',
          title: 'خبرة فلاحية',
          description: 'فهم عملي للمواسم الزراعية، طبيعة التربة وتحديات الموارد المائية في المغرب.',
        },
        {
          index: '04',
          title: 'حلول مبتكرة',
          description: 'دمج متكامل بين التقنيات الزراعية الحديثة، السقي الدقيق والطاقة الشمسية.',
        },
        {
          index: '05',
          title: 'تنمية مستدامة',
          description: 'التزام دائم بالاستغلال الرشيد للمدخلات الفلاحية والمياه والطاقات المتجددة.',
        },
      ],
    },
    contact: {
      eyebrow: 'التواصل وطلب المعلومات',
      title: 'لنتحدث عن احتياجات ضيعتكم الفلاحية.',
      subtitle:
        'تواصلوا مع فريقنا لأي استفسار حول المنتجات الفلاحية، تجهيزات السقي أو حلول الطاقة الشمسية.',
      infoTitle: 'معلومات التواصل',
      phoneLabel: 'الهاتف',
      emailLabel: 'البريد الإلكتروني',
      addressLabel: 'العنوان',
      placeholderHint: 'بيانات قابلة للتعديل في إعدادات الموقع',
      whatsappCta: 'تواصل عبر واتساب',
      whatsappUnconfigured:
        'رقم الواتساب غير مفعّل بعد: يرجى إدخال الرقم الرسمي في ملف إعدادات الشركة لتفعيل الربط المباشر.',
      mapTitle: 'الموقع على خرائط Google',
      mapPlaceholderTitle: 'مساحة خريطة Google Maps جاهزة للربط',
      mapPlaceholderDesc:
        'ستظهر الخريطة التفاعلية تلقائياً هنا فور إضافة العنوان الفعلي ورابط التضمين في الإعدادات.',
      form: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'الاسم والنسب',
        phoneLabel: 'رقم الهاتف',
        phonePlaceholder: '+212 6XX XX XX XX',
        emailLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'name@example.ma',
        subjectLabel: 'موضوع الطلب',
        subjectPlaceholder: 'مثال: أسمدة، ضخ شمسي، نظام سقي...',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'اذكروا احتياجاتكم، نوع الزراعة أو المعدات المطلوبة...',
        submit: 'إرسال الطلب',
        submitting: 'جارٍ الإرسال...',
        successTitle: 'تم تسجيل رسالتكم بنجاح',
        successBody: 'شكراً لتواصلكم مع AROC AGRI SARL. سيقوم فريقنا بدراسة طلبكم والرد عليكم في أقرب وقت.',
        referenceLabel: 'المرجع',
        sendAnother: 'إرسال رسالة أخرى',
        errors: {
          name: 'يرجى إدخال الاسم الكامل (حرفين على الأقل).',
          phone: 'يرجى إدخال رقم هاتف صحيح.',
          email: 'يرجى إدخال بريد إلكتروني صحيح.',
          subject: 'يرجى تحديد موضوع الطلب.',
          message: 'يرجى كتابة رسالة لا تقل عن 10 أحرف.',
          server: 'حدث خطأ أثناء الإرسال. يرجى التحقق من البيانات والمحاولة مرة أخرى.',
        },
      },
    },
    footer: {
      description:
        'تواكب شركة AROC AGRI SARL المهنيين والفلاحين في المغرب بتوفير المستلزمات الفلاحية، أنظمة السقي وحلول الطاقة الشمسية المستدامة.',
      navTitle: 'روابط الموقع',
      categoriesTitle: 'فئات المنتجات',
      contactTitle: 'التواصل',
      socialTitle: 'التواصل الاجتماعي',
      socialPlaceholder: 'تُضاف الروابط الرسمية لاحقاً',
      copyright: '© 2026 AROC AGRI SARL. جميع الحقوق محفوظة.',
    },
  },

  en: {
    meta: {
      langName: 'English',
      dir: 'ltr',
    },
    nav: {
      about: 'About',
      products: 'Products',
      solar: 'Solar Energy',
      whyUs: 'Why Us',
      contact: 'Contact',
      cta: 'Contact Us',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: 'AROC AGRI SARL · Morocco',
      headline: 'Innovative solutions for sustainable agriculture.',
      subtitle:
        'AROC AGRI SARL supports Moroccan farmers with a complete range of agricultural fertilizers, certified seeds, authorized crop protection, precision irrigation systems, and solar energy equipment.',
      primaryCta: 'Explore our products',
      secondaryCta: 'Contact Us',
      highlights: [
        { label: 'Legal Entity', value: 'AROC AGRI SARL' },
        { label: 'Market Focus', value: 'Morocco' },
        { label: 'Core Divisions', value: 'Agri Inputs & Solar Energy' },
        { label: 'Commitment', value: 'Sustainable Farming' },
      ],
    },
    about: {
      eyebrow: 'About Us',
      title: 'A Moroccan partner committed to farm performance and long-term sustainability.',
      intro:
        'AROC AGRI SARL is a Moroccan company specializing in the supply and distribution of agricultural inputs, technical equipment, and renewable energy systems. We work alongside growers to unite agronomic yield, water efficiency, and clean energy adoption.',
      missionTitle: 'Our Mission',
      missionText:
        'To supply farms with dependable agricultural inputs, efficient irrigation technologies, and solar solutions tailored to Moroccan climate conditions.',
      visionTitle: 'Our Vision',
      visionText:
        'To actively support a modern Moroccan agricultural sector powered by clean energy, healthy soils, and resource-efficient productivity.',
      valuesTitle: 'Core Values',
      values: [
        {
          index: '01',
          title: 'Reliability & Compliance',
          description:
            'Careful supplier vetting and responsible distribution strictly aligned with Moroccan agricultural regulations.',
        },
        {
          index: '02',
          title: 'Field Proximity',
          description:
            'Attentive understanding of practical operational needs across smallholdings and large commercial estates.',
        },
        {
          index: '03',
          title: 'Applied Innovation',
          description:
            'Deploying solar pumping and localized irrigation technologies engineered to lower ongoing farm operating costs.',
        },
        {
          index: '04',
          title: 'Sustainability',
          description:
            'Protecting water tables and promoting energy-efficient farming practices across every region.',
        },
      ],
    },
    products: {
      eyebrow: 'Products & Services',
      title: 'A comprehensive catalog built for modern farming.',
      subtitle:
        'Explore our seven core product and equipment categories selected to meet the practical demands of Moroccan agriculture.',
      filters: [
        { id: 'all', label: 'All Categories' },
        { id: 'inputs', label: 'Fertilizers & Seeds' },
        { id: 'solar_water', label: 'Solar & Irrigation' },
        { id: 'equipment', label: 'Equipment' },
      ],
      learnMore: 'Learn more',
      modalClose: 'Close',
      modalApplicationsTitle: 'Key Applications',
      modalHighlightsTitle: 'Available Solutions',
      modalRequestInfo: 'Request product information',
      modalNoteNoPrice:
        'Detailed technical specifications, stock references, and tailored quotations are provided directly upon request.',
      categories: [
        {
          id: 'fertilizers',
          group: 'inputs',
          image: '/src/assets/images/product_fertilizers_1796747698524.jpg',
          title: 'Agricultural Fertilizers',
          shortDesc:
            'Mineral, organo-mineral, and micronutrient formulations to nourish soils and support healthy crop development.',
          fullDesc:
            'We distribute a complete line of base, top-dressing, and water-soluble fertigation fertilizers tailored to Moroccan soil profiles and crop growth stages.',
          highlights: [
            'Granular and water-soluble NPK formulations for fertigation',
            'Organic soil amendments and structure conditioners',
            'Chelated micronutrients and root/foliar biostimulants',
          ],
          applications: ['Cereals & field crops', 'Fruit orchards', 'Open-field and greenhouse vegetables'],
        },
        {
          id: 'seeds',
          group: 'inputs',
          image: '/src/assets/images/product_seeds_1796747699518.jpg',
          title: 'Agricultural Seeds',
          shortDesc:
            'Selected seeds suited to Moroccan soil and climate conditions for uniform germination and vigorous stands.',
          fullDesc:
            'Our seed range prioritizes germination vigor, uniform emergence, and adaptation to regional growing calendars to help secure seasonal harvests.',
          highlights: [
            'Vegetable seeds for greenhouse and open-field cultivation',
            'Forage and arable field crop seeds',
            'Varieties selected for resilience under water stress',
          ],
          applications: ['Market gardening', 'Forage & livestock farms', 'Arable crop production'],
        },
        {
          id: 'phytosanitary',
          group: 'inputs',
          image: '/src/assets/images/product_phytosanitary_1796748893198.jpg',
          title: 'Phytosanitary Products',
          shortDesc:
            'Crop protection solutions distributed strictly within legally authorized and regulated frameworks.',
          fullDesc:
            'AROC AGRI SARL distributes crop protection products designed to safeguard yields against pests and diseases, supplied exclusively where legally authorized in Morocco.',
          highlights: [
            'Legally authorized fungicides, insecticides, and herbicides',
            'Integrated pest management and biocontrol options',
            'Guidance on responsible application and pre-harvest intervals',
          ],
          applications: ['Orchard protection', 'Vegetable crops', 'Field crops'],
          complianceNote:
            'Regulated distribution: only products holding valid legal authorization and registration in Morocco are supplied.',
        },
        {
          id: 'solar_panels',
          group: 'solar_water',
          image: '/src/assets/images/product_solar_panels_1796748894177.jpg',
          title: 'Solar Panels',
          shortDesc:
            'High-efficiency photovoltaic modules engineered for reliable power generation in agricultural environments.',
          fullDesc:
            'Our photovoltaic panels are selected for high thermal tolerance, strong solar yield, and durability against dust and rural weather exposure.',
          highlights: [
            'High-efficiency monocrystalline photovoltaic modules',
            'Corrosion-resistant galvanized steel mounting structures',
            'System sizing matched to farm electrical loads',
          ],
          applications: ['Water pumping stations', 'Cold storage & packing sheds', 'Off-grid rural power'],
        },
        {
          id: 'solar_pumps',
          group: 'solar_water',
          image: '/src/assets/images/product_solar_pump_1796748894099.jpg',
          title: 'Solar Water Pumps',
          shortDesc:
            'Submersible and surface solar pumping systems delivering reliable water flow without grid dependency.',
          fullDesc:
            'Solar pumping kits draw water from wells, boreholes, and reservoirs by converting sunlight directly into steady irrigation flow throughout the day.',
          highlights: [
            'Submersible pumps for deep boreholes and wells',
            'Surface pumps for basin and reservoir transfer',
            'MPPT solar inverters and controllers with dry-run protection',
          ],
          applications: ['Agricultural boreholes', 'Storage basin filling', 'Direct drip-network feed'],
        },
        {
          id: 'irrigation',
          group: 'solar_water',
          image: '/src/assets/images/product_irrigation_1796747698684.jpg',
          title: 'Irrigation Systems',
          shortDesc:
            'Precision drip irrigation lines and filtration hardware designed to maximize every cubic meter of water.',
          fullDesc:
            'We supply the core components needed to build dependable irrigation networks: drip lines, filtration stations, valves, and heavy-duty fittings.',
          highlights: [
            'Pressure-compensating and standard drip lines and emitters',
            'Disc, sand-media, and screen filtration stations',
            'Manifolds, valves, fertigation injectors, and HDPE fittings',
          ],
          applications: ['Drip irrigation', 'Orchard micro-sprinklers', 'Head-station fertigation'],
        },
        {
          id: 'equipment',
          group: 'equipment',
          image: '/src/assets/images/product_equipment_1796747700411.jpg',
          title: 'Agricultural Equipment',
          shortDesc:
            'Durable farm tools, sprayers, and technical hardware built for everyday agricultural operations.',
          fullDesc:
            'A dependable range of agricultural tools and field hardware supporting soil preparation, orchard pruning, spraying, and network maintenance.',
          highlights: [
            'Knapsack and mounted sprayers and spreading tools',
            'Pruning, grafting, and crop care hand tools',
            'Field maintenance hardware and replacement parts',
          ],
          applications: ['Field preparation', 'Orchard management', 'Daily farm maintenance'],
        },
      ],
      catalogEyebrow: 'Detailed Catalog',
      catalogTitle: 'Agricultural products & fertilizer range',
      catalogSubtitle:
        'Browse real agricultural fertilizers, seeds, crop protection, solar equipment, and irrigation hardware available on request.',
      catalogFilters: [
        { id: 'all', label: 'All Products' },
        { id: 'fertilizers', label: 'Fertilizers' },
        { id: 'seeds', label: 'Seeds' },
        { id: 'phytosanitary', label: 'Crop Protection' },
        { id: 'solar', label: 'Solar & Pumping' },
        { id: 'irrigation_equipment', label: 'Irrigation & Tools' },
      ],
      productDetailsBtn: 'Product details',
      productQuoteBtn: 'Request quote',
      productUsageLabel: 'Recommended Use',
      productSpecsLabel: 'Technical Highlights',
      catalogProducts: [
        {
          id: 'npk-granule',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'Agricultural Fertilizers',
          formType: 'Granular Base',
          image: '/src/assets/images/product_fertilizer_npk_1796748893893.jpg',
          name: 'Granular Compound NPK Fertilizers (15-15-15 / Base Formulas)',
          shortDesc:
            'Balanced nitrogen, phosphorus, and potassium mineral nutrition for base fertilization of cereals, olive groves, and vegetables.',
          fullDesc:
            'Granular compound NPK fertilizers deliver steady, uniform macronutrient release from seeding or early growth onward, supporting strong root establishment and uniform stands.',
          specs: [
            'Uniform granule size suited to mechanical or manual spreading',
            'Balanced grades for basal application and top-dressing',
            'Moisture-protected agricultural woven packaging',
          ],
          usage: 'Field crops, fruit orchards, and open-field vegetable production.',
        },
        {
          id: 'soluble-fertigation',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'Agricultural Fertilizers',
          formType: 'Soluble & Fertigation',
          image: '/src/assets/images/product_fertilizer_soluble_1796748894750.jpg',
          name: 'Water-Soluble Crystalline NPK & Liquid Humic Acids',
          shortDesc:
            'High-purity soluble fertilizers and humic liquid concentrates formulated for direct injection into drip irrigation lines.',
          fullDesc:
            'Engineered for rapid, complete dissolution without emitter clogging, enabling precise nutrient scheduling matched to every crop growth stage.',
          specs: [
            '100% water-soluble crystalline grades leaving zero insoluble residue',
            'Starter phosphorus, balanced, and high-potassium finishing formulas',
            'Liquid humic and fulvic acids supporting active root development',
          ],
          usage: 'Greenhouse fertigation, drip-irrigated orchards, and intensive vegetable crops.',
        },
        {
          id: 'organic-pellet',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'Agricultural Fertilizers',
          formType: 'Organic Amendment',
          image: '/src/assets/images/product_fertilizer_organic_1796748895308.jpg',
          name: 'Pelleted Organic Soil Amendments & Humic Matter',
          shortDesc:
            'Stabilized organic pellets to enrich low-humus soils, boost water retention, and support beneficial soil microbiology.',
          fullDesc:
            'Designed for Moroccan soils exposed to dry spells and intensive cropping, organic amendments rebuild soil structure and improve mineral fertilizer uptake.',
          specs: [
            'Dehydrated uniform pellets for clean incorporation or banding',
            'Sustained supply of humified organic matter and trace minerals',
            'Improves soil aeration and moisture-holding capacity',
          ],
          usage: 'Soil preparation, young orchard planting, and market gardening.',
        },
        {
          id: 'mineral-trace',
          categoryKey: 'fertilizers',
          catalogFilter: 'fertilizers',
          categoryLabel: 'Agricultural Fertilizers',
          formType: 'Minerals & Micronutrients',
          image: '/src/assets/images/product_fertilizers_1796747698524.jpg',
          name: 'Specialty Mineral Fertilizers & Deficiency Correctors',
          shortDesc:
            'Targeted nutrients (chelated iron, calcium, magnesium, boron, zinc) to rapidly prevent and correct foliar or root deficiencies.',
          fullDesc:
            'Balanced crop nutrition requires pairing macronutrients with available trace elements. Chelated correctors remain soluble even in alkaline calcareous soils.',
          specs: [
            'Stable chelated forms suited to high-pH calcareous soils',
            'Flexible application via fertigation or foliar spraying',
            'Supports flowering, fruit set, and harvest quality',
          ],
          usage: 'Citrus, olive groves, stone fruit orchards, and protected crops.',
        },
        {
          id: 'selected-seeds',
          categoryKey: 'seeds',
          catalogFilter: 'seeds',
          categoryLabel: 'Agricultural Seeds',
          formType: 'Selected Seeds',
          image: '/src/assets/images/product_seeds_1796747699518.jpg',
          name: 'Vegetable, Cereal & Forage Seed Range',
          shortDesc:
            'Cleaned, high-germination seed lots tailored for market gardening, arable cereals, and livestock forage.',
          fullDesc:
            'Chosen for adaptation to Moroccan climates, our seeds promote uniform emergence, strong early vigor, and dependable seasonal performance.',
          specs: [
            'Verified germination rates and strict varietal purity',
            'Options adapted to autumn and spring planting windows',
            'Includes vegetable varieties, alfalfa, corn, and cereals',
          ],
          usage: 'Nursery trays, open-field vegetable rows, and forage plots.',
        },
        {
          id: 'authorized-phyto',
          categoryKey: 'phytosanitary',
          catalogFilter: 'phytosanitary',
          categoryLabel: 'Phytosanitary Products',
          formType: 'Authorized Protection',
          image: '/src/assets/images/product_phytosanitary_1796748893198.jpg',
          name: 'Legally Authorized Crop Protection & Biocontrol Products',
          shortDesc:
            'Fungicides, insecticides, and integrated pest management formulations supplied strictly under valid Moroccan registration.',
          fullDesc:
            'AROC AGRI SARL strictly supplies legally authorized crop protection products accompanied by safe application guidance and pre-harvest interval compliance.',
          specs: [
            'Sealed containers with full regulatory labeling',
            'Targeted solutions for orchard and vegetable crop protection',
            'Guidance on dosage accuracy and operator protective gear',
          ],
          usage: 'Integrated crop protection for citrus, olives, vegetables, and cereals.',
          complianceNote:
            'Distribution is strictly limited to phytosanitary products legally authorized and registered in Morocco.',
        },
        {
          id: 'mono-solar-panel',
          categoryKey: 'solar_panels',
          catalogFilter: 'solar',
          categoryLabel: 'Solar Panels',
          formType: 'Agricultural PV',
          image: '/src/assets/images/product_solar_panels_1796748894177.jpg',
          name: 'High-Efficiency Monocrystalline Solar Modules',
          shortDesc:
            'Photovoltaic panels engineered for high ambient heat resistance to power agricultural pumping stations and farm buildings.',
          fullDesc:
            'Built with high-efficiency monocrystalline cells and anodized aluminum frames for dependable daytime power output in rural environments.',
          specs: [
            'Anti-reflective tempered glass built for dusty rural conditions',
            'Anodized aluminum frame compatible with galvanized ground mounts',
            'High energy yield across peak sun and shoulder hours',
          ],
          usage: 'Solar pumping arrays, packing houses, and off-grid farm power.',
        },
        {
          id: 'solar-pump-kit',
          categoryKey: 'solar_pumps',
          catalogFilter: 'solar',
          categoryLabel: 'Solar Water Pumps',
          formType: 'Submersible & MPPT',
          image: '/src/assets/images/product_solar_pump_1796748894099.jpg',
          name: 'Stainless Steel Submersible Solar Pumps & MPPT Controllers',
          shortDesc:
            '304 stainless steel borehole pumps paired with MPPT solar controllers and dry-run protection for wells and deep boreholes.',
          fullDesc:
            'Designed to pump water directly from sunlight without batteries, combining corrosion-resistant hydraulics with smart MPPT speed regulation.',
          specs: [
            'Corrosion-resistant 304 stainless steel pump housing',
            'MPPT controller maximizing water output across changing sunlight',
            'Integrated sensors for dry-run and over-voltage protection',
          ],
          usage: 'Deep agricultural boreholes, farm wells, and reservoir filling.',
        },
        {
          id: 'drip-irrigation-kit',
          categoryKey: 'irrigation',
          catalogFilter: 'irrigation_equipment',
          categoryLabel: 'Irrigation Systems',
          formType: 'Drip Irrigation',
          image: '/src/assets/images/product_irrigation_1796747698684.jpg',
          name: 'Drip Tape, Emitters & Filtration Stations',
          shortDesc:
            'Complete micro-irrigation lines with integrated emitters, disc or media filters, and heavy-duty HDPE fittings.',
          fullDesc:
            'Drip irrigation reduces evaporation loss and delivers water plus soluble nutrients directly to the active root zone with uniform flow.',
          specs: [
            'UV-stabilized polyethylene drip lines and emitter tubing',
            'Turbulent and pressure-compensating options for sloped terrain',
            'Disc and sand filtration stations preventing emitter clogging',
          ],
          usage: 'Vegetable rows, olive and citrus orchards, and greenhouse bays.',
        },
        {
          id: 'agri-sprayers-tools',
          categoryKey: 'equipment',
          catalogFilter: 'irrigation_equipment',
          categoryLabel: 'Agricultural Equipment',
          formType: 'Sprayers & Tools',
          image: '/src/assets/images/product_equipment_1796747700411.jpg',
          name: 'Stainless Pressure Sprayers, Pruning Tools & Brass Fittings',
          shortDesc:
            'Heavy-duty crop sprayers, orchard pruning tools, hand implements, and brass hydraulic valves for daily farm maintenance.',
          fullDesc:
            'Selected for ergonomics and durability to support farm teams across pruning, targeted spraying, and irrigation network upkeep.',
          specs: [
            'Stainless steel and reinforced polymer pressure sprayers',
            'Orchard pruning shears, grafting tools, and hand cultivators',
            'Brass valves and compression fittings for farm water lines',
          ],
          usage: 'Daily field upkeep, orchard pruning, and hydraulic maintenance.',
        },
      ],
    },
    solar: {
      eyebrow: 'Agricultural Energy Transition',
      title: 'Solar energy powering farm autonomy across Morocco.',
      subtitle:
        'Lower recurring energy expenses and secure water delivery for your crops with solar systems engineered for Moroccan field conditions.',
      pillars: [
        {
          index: '01',
          title: 'Agricultural Solar Arrays',
          description:
            'High-yield photovoltaic generation sized for intense solar irradiation and ambient field temperatures.',
        },
        {
          index: '02',
          title: 'Solar Water Pumping',
          description:
            'Consistent water extraction from boreholes, wells, and basins without diesel fuel or grid utility bills.',
        },
        {
          index: '03',
          title: 'Solar-Powered Irrigation',
          description:
            'Direct integration between solar pumping and drip irrigation networks for precise daytime watering.',
        },
        {
          index: '04',
          title: 'Scalable Clean Energy',
          description:
            'Modular renewable architectures capable of supporting head stations, farm lighting, and auxiliary equipment.',
        },
      ],
      benefitsTitle: 'Practical Benefits for Growers',
      benefits: [
        'Substantial reduction in ongoing diesel and grid electricity costs',
        'Reliable water and energy autonomy in remote agricultural zones',
        'Low maintenance requirements with durable, long-life components',
        'Lower carbon footprint across daily agricultural operations',
      ],
      cta: 'Discuss a solar project',
    },
    whyUs: {
      eyebrow: 'Why Choose AROC AGRI',
      title: 'Clear commitments built for lasting professional partnerships.',
      subtitle:
        'We put product dependability and responsive technical support at the center of every farmer relationship.',
      items: [
        {
          index: '01',
          title: 'Quality Products',
          description:
            'Carefully vetted agricultural inputs and solar hardware built for real-world field durability.',
        },
        {
          index: '02',
          title: 'Professional Customer Support',
          description:
            'Attentive guidance to help specify the right equipment and fulfill orders accurately.',
        },
        {
          index: '03',
          title: 'Agricultural Expertise',
          description:
            'Grounded understanding of Moroccan crop cycles, soil needs, and water management challenges.',
        },
        {
          index: '04',
          title: 'Innovative Solutions',
          description:
            'Bridging modern agronomy, precision irrigation, and photovoltaic renewable energy.',
        },
        {
          index: '05',
          title: 'Sustainable Development',
          description:
            'Ongoing dedication to responsible input use, water conservation, and clean energy adoption.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact & Inquiries',
      title: 'Let’s discuss your farm’s requirements.',
      subtitle:
        'Reach out to our team for information on agricultural supplies, irrigation systems, or solar energy solutions.',
      infoTitle: 'Contact Details',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      addressLabel: 'Address',
      placeholderHint: 'Editable in company configuration',
      whatsappCta: 'Message on WhatsApp',
      whatsappUnconfigured:
        'WhatsApp number pending configuration: add your official WhatsApp number in the company config file to enable direct chat.',
      mapTitle: 'Google Maps Location',
      mapPlaceholderTitle: 'Google Maps embed ready',
      mapPlaceholderDesc:
        'The interactive Google Maps view will appear here automatically once your physical address and embed URL are configured.',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Your full name',
        phoneLabel: 'Phone Number',
        phonePlaceholder: '+212 6XX XX XX XX',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.ma',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'e.g. Fertilizers, Solar pumping, Irrigation...',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell us about your farm, crop type, or equipment inquiry...',
        submit: 'Send inquiry',
        submitting: 'Sending...',
        successTitle: 'Your inquiry has been received',
        successBody:
          'Thank you for contacting AROC AGRI SARL. Our team will review your request and respond promptly.',
        referenceLabel: 'Reference',
        sendAnother: 'Send another message',
        errors: {
          name: 'Please enter your full name (at least 2 characters).',
          phone: 'Please enter a valid phone number.',
          email: 'Please enter a valid email address.',
          subject: 'Please enter a subject for your inquiry.',
          message: 'Please write a message of at least 10 characters.',
          server: 'Unable to submit your inquiry right now. Please check your entries and try again.',
        },
      },
    },
    footer: {
      description:
        'AROC AGRI SARL supports Moroccan agricultural professionals with crop inputs, irrigation equipment, and sustainable solar energy solutions.',
      navTitle: 'Navigation',
      categoriesTitle: 'Product Categories',
      contactTitle: 'Contact',
      socialTitle: 'Social Media',
      socialPlaceholder: 'Official links to be added',
      copyright: '© 2026 AROC AGRI SARL. All rights reserved.',
    },
  },
};
