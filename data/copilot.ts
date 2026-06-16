export type CopilotCategory = 'risk' | 'opportunity' | 'report' | 'procurement' | 'analysis';

export interface CopilotResponse {
  summary: string;
  risks: string[];
  opportunities: string[];
  recommendations: string[];
  financialImpact: string;
}

export interface CopilotEntry {
  id: string;
  category: CopilotCategory;
  icon: string;
  prompt: { en: string; fr: string };
  response: { en: CopilotResponse; fr: CopilotResponse };
}

export const copilotEntries: CopilotEntry[] = [
  // ─── RISK PROMPTS ────────────────────────────────────────────────────────────
  {
    id: 'risk-001',
    category: 'risk',
    icon: '⚠',
    prompt: {
      en: 'What products are at risk?',
      fr: 'Quels produits présentent un risque ?',
    },
    response: {
      en: {
        summary: 'AfriFoods currently has 3 products facing critical or near-critical stockout risk across 4 warehouses. Rice 25kg in Douala is the most urgent situation with only 8 days of stock remaining against a 34-day supplier lead time. Sugar 50kg faces concurrent shortages in both Douala (12 days) and Bafoussam (9 days). Tomato Paste Premium has been dead stock for 120 days, locking up 3.2M XAF in working capital.',
        risks: [
          'Rice 25kg — Douala Central: 8 days remaining, supplier lead time 34 days (CRITICAL)',
          'Sugar 50kg — Bafoussam: 9 days remaining (CRITICAL)',
          'Sugar 50kg — Douala: 12 days remaining (WARNING)',
          'Cooking Oil — Douala: 24 days, demand accelerating +35% (WATCH)',
          'Maize Flour — Garoua: 18 days, no transfer option available (WARNING)',
        ],
        opportunities: [
          'Palm Oil at 12% below historical average — favorable buying window',
          'Cooking Oil demand surge creates premium pricing opportunity',
        ],
        recommendations: [
          'Immediate: Place emergency rice order with Global Rice Imports — 3,000 bags via air freight',
          'Urgent: Order 1,500 bags Sugar 50kg from Agro Milling within 48 hours',
          'This week: Increase Cooking Oil buffer stock before demand peaks further',
          'Investigate: Tomato Paste Premium dead stock — initiate liquidation at -15% discount',
        ],
        financialImpact: 'Total at-risk revenue: 7.6M XAF. Immediate action on Rice and Sugar prevents an estimated 5.5M XAF in lost sales within the next 8 days.',
      },
      fr: {
        summary: 'AfriFoods dispose actuellement de 3 produits confrontés à un risque de rupture de stock critique ou quasi-critique dans 4 entrepôts. Le Riz 25kg à Douala est la situation la plus urgente avec seulement 8 jours de stock restant face à un délai fournisseur de 34 jours. Le Sucre 50kg fait face à des pénuries simultanées à Douala (12 jours) et Bafoussam (9 jours). Le Concentré de tomate Premium est un stock dormant depuis 120 jours, immobilisant 3,2M XAF de fonds de roulement.',
        risks: [
          'Riz 25kg — Douala Central : 8 jours restants, délai fournisseur 34 jours (CRITIQUE)',
          'Sucre 50kg — Bafoussam : 9 jours restants (CRITIQUE)',
          'Sucre 50kg — Douala : 12 jours restants (ATTENTION)',
          'Huile de cuisson — Douala : 24 jours, demande en accélération +35% (SURVEILLANCE)',
          'Farine de maïs — Garoua : 18 jours, pas d\'option de transfert disponible (ATTENTION)',
        ],
        opportunities: [
          'Huile de palme à 12% sous la moyenne historique — fenêtre d\'achat favorable',
          'La hausse de la demande d\'huile de cuisson crée une opportunité de prix premium',
        ],
        recommendations: [
          'Immédiat : Passer une commande d\'urgence de riz chez Global Rice Imports — 3 000 sacs par fret aérien',
          'Urgent : Commander 1 500 sacs de Sucre 50kg chez Agro Milling dans les 48 heures',
          'Cette semaine : Augmenter le stock tampon d\'huile de cuisson avant que la demande n\'augmente davantage',
          'Enquêter : Stock dormant de Concentré de tomate Premium — initier la liquidation à -15% de remise',
        ],
        financialImpact: 'Chiffre d\'affaires total à risque : 7,6M XAF. Une action immédiate sur le riz et le sucre prévient une perte estimée à 5,5M XAF de ventes dans les 8 prochains jours.',
      },
    },
  },
  {
    id: 'risk-002',
    category: 'risk',
    icon: '⚠',
    prompt: {
      en: 'What is our biggest supplier risk?',
      fr: 'Quel est notre plus grand risque fournisseur ?',
    },
    response: {
      en: {
        summary: 'AfriFoods faces a dual supplier crisis. Global Rice Imports, responsible for 85% of all rice purchases, has seen delivery times extend from 21 to 34 days — a 62% increase. Simultaneously, Fresh Harvest Farms (sole supplier of Tomato Paste) is delivering only 55% of orders on time, up from their normal 92%. This combination creates dangerous single points of failure across two critical product categories.',
        risks: [
          'Global Rice Imports: Lead time up 62% (21→34 days). 85% rice supply concentration — single point of failure',
          'Fresh Harvest Farms: On-time delivery dropped to 55% from 92%. Quality complaints in last 2 batches',
          'Prime Packaging: Nigeria supplier showing 2-day creep (30→32 days) — early warning signal',
        ],
        opportunities: [
          'Agro Milling (local) performing at 94% — explore expanding their product scope',
          'Palm Gold Industries at 97% reliability — consider them for additional product lines',
        ],
        recommendations: [
          'Immediately qualify a secondary rice supplier — target Saigon Rice Co. or Indian Ocean Grains',
          'Negotiate penalty clauses with Global Rice Imports for delays exceeding 25 days',
          'Place Fresh Harvest on probationary status — dual-source tomato paste within 60 days',
          'Increase safety stock for all delayed-supplier products by 30%',
        ],
        financialImpact: 'If Global Rice Imports fails to deliver, AfriFoods faces 22M XAF in annual rice revenue at risk. Qualifying a backup supplier costs approximately 800K XAF in setup but eliminates this exposure.',
      },
      fr: {
        summary: 'AfriFoods fait face à une double crise fournisseurs. Global Rice Imports, responsable de 85% de tous les achats de riz, a vu ses délais de livraison passer de 21 à 34 jours — une augmentation de 62%. Simultanément, Fresh Harvest Farms (seul fournisseur de Concentré de tomate) ne livre qu\'à temps que 55% des commandes, contre 92% habituellement. Cette combinaison crée des points de défaillance uniques et dangereux dans deux catégories de produits critiques.',
        risks: [
          'Global Rice Imports : Délai en hausse de 62% (21→34 jours). Concentration d\'approvisionnement en riz à 85% — point de défaillance unique',
          'Fresh Harvest Farms : Livraison à temps tombée à 55% contre 92%. Plaintes qualité sur les 2 derniers lots',
          'Prime Packaging : Fournisseur nigérian montrant une dérive de 2 jours (30→32 jours) — signal d\'alerte précoce',
        ],
        opportunities: [
          'Agro Milling (local) performant à 94% — explorer l\'extension de leur gamme de produits',
          'Palm Gold Industries à 97% de fiabilité — les considérer pour des lignes de produits supplémentaires',
        ],
        recommendations: [
          'Qualifier immédiatement un fournisseur de riz secondaire — cibler Saigon Rice Co. ou Indian Ocean Grains',
          'Négocier des clauses pénales avec Global Rice Imports pour les retards dépassant 25 jours',
          'Mettre Fresh Harvest en statut probatoire — dual-sourcing du concentré de tomate dans les 60 jours',
          'Augmenter le stock de sécurité de 30% pour tous les produits des fournisseurs en retard',
        ],
        financialImpact: 'Si Global Rice Imports ne livre pas, AfriFoods risque 22M XAF de chiffre d\'affaires annuel de riz. La qualification d\'un fournisseur de secours coûte environ 800K XAF en mise en place mais élimine cette exposition.',
      },
    },
  },
  {
    id: 'risk-003',
    category: 'risk',
    icon: '⚠',
    prompt: {
      en: 'Are any customers about to churn?',
      fr: 'Des clients sont-ils sur le point de partir ?',
    },
    response: {
      en: {
        summary: 'AfriFoods has two customers exhibiting high-probability churn signals. Regional Distributor A, previously the 3rd largest account at 10% of revenue, has reduced purchases by 45% over 90 days — a pattern consistent with either switching to a competitor or facing their own financial difficulties. North Star Trading in Garoua has declined 38%, correlated with the regional slowdown. Combined, these two accounts represent 1.6M XAF/month in revenue at risk.',
        risks: [
          'Regional Distributor A: -45% purchases, 3 missed weekly orders, no response to last 2 outreach attempts',
          'North Star Trading: -38% decline, last order 14 days ago vs normal 7-day frequency',
          'Revenue concentration: Top 3 customers = 65% of revenue — churn of any one is existential',
        ],
        opportunities: [
          'Marché Central Bafoussam up +12.5% — opportunity to deepen relationship',
          'Hotel & Restaurant Group X growing +8.3% — potential to expand product range sold',
        ],
        recommendations: [
          'Same-day: CEO-level call to Regional Distributor A — offer loyalty discount or payment terms extension',
          'This week: Sales visit to North Star Trading in Garoua — bring a targeted product promotion',
          'This month: Implement customer health scoring across all top-20 accounts',
          'Reduce top-3 revenue concentration below 55% within 6 months by acquiring 5 new mid-size accounts',
        ],
        financialImpact: 'Regional Distributor A churn = 7.2M XAF annual revenue lost. Retention cost (discounts, terms) estimated at 360K XAF annually. ROI on intervention: 20:1.',
      },
      fr: {
        summary: 'AfriFoods a deux clients présentant des signaux de churn à haute probabilité. Le Distributeur Régional A, auparavant le 3ème plus grand compte à 10% du chiffre d\'affaires, a réduit ses achats de 45% sur 90 jours — un schéma cohérent avec soit un passage à un concurrent soit des difficultés financières propres. North Star Trading à Garoua a diminué de 38%, corrélé au ralentissement régional. Au total, ces deux comptes représentent 1,6M XAF/mois de chiffre d\'affaires à risque.',
        risks: [
          'Distributeur Régional A : -45% d\'achats, 3 commandes hebdomadaires manquées, aucune réponse aux 2 dernières tentatives de contact',
          'North Star Trading : déclin de -38%, dernière commande il y a 14 jours vs fréquence normale de 7 jours',
          'Concentration du chiffre d\'affaires : Top 3 clients = 65% du chiffre d\'affaires — le churn de l\'un d\'eux est existentiel',
        ],
        opportunities: [
          'Marché Central Bafoussam en hausse de +12,5% — opportunité d\'approfondir la relation',
          'Hotel & Restaurant Group X en croissance de +8,3% — potentiel d\'élargissement de la gamme vendue',
        ],
        recommendations: [
          'Aujourd\'hui même : Appel au niveau PDG vers le Distributeur Régional A — offrir une remise de fidélité ou une extension des conditions de paiement',
          'Cette semaine : Visite commerciale chez North Star Trading à Garoua — apporter une promotion ciblée',
          'Ce mois : Mettre en place un score de santé client pour les 20 premiers comptes',
          'Réduire la concentration du CA des 3 premiers clients sous 55% en 6 mois en acquérant 5 nouveaux comptes de taille moyenne',
        ],
        financialImpact: 'Churn du Distributeur Régional A = 7,2M XAF de chiffre d\'affaires annuel perdu. Coût de rétention (remises, conditions) estimé à 360K XAF annuellement. ROI de l\'intervention : 20 pour 1.',
      },
    },
  },
  {
    id: 'risk-004',
    category: 'risk',
    icon: '⚠',
    prompt: {
      en: 'What is our working capital situation?',
      fr: 'Quelle est notre situation de fonds de roulement ?',
    },
    response: {
      en: {
        summary: 'AfriFoods is experiencing working capital stress. Inventory has grown 22% over the past quarter while revenue grew only 3%. This means capital is being absorbed into stock faster than it is being converted back to cash. The cash conversion cycle has worsened by approximately 8 days. The primary culprits are excess flour in Bafoussam (94 days coverage) and dead Tomato Paste Premium stock (120+ days no movement).',
        risks: [
          'Inventory growth +22% vs revenue growth +3% — capital efficiency deteriorating',
          'Cash conversion cycle estimated at 42 days vs target of 34 days',
          'Dead and excess stock combined: 34.6M XAF tied up in non-moving inventory',
          'Flour overstock alone: 18M XAF with 94 days coverage vs target 30 days',
        ],
        opportunities: [
          'Liquidating dead and excess stock could free 12–18M XAF in working capital',
          'Tightening procurement on slow-movers would improve cash conversion by 6–8 days',
        ],
        recommendations: [
          'Freeze flour procurement for 60 days — allow existing stock to draw down',
          'Launch Tomato Paste Premium liquidation campaign at 15% discount — recover 2.7M XAF',
          'Implement 30-day maximum coverage policy for all non-strategic SKUs',
          'Negotiate 45-day payment terms with top suppliers to extend payables cycle',
        ],
        financialImpact: 'Improving cash conversion cycle by 8 days would free approximately 19M XAF in working capital that could be redeployed to high-growth products like Cooking Oil.',
      },
      fr: {
        summary: 'AfriFoods connaît un stress de fonds de roulement. Les stocks ont augmenté de 22% au cours du dernier trimestre tandis que le chiffre d\'affaires n\'a progressé que de 3%. Le capital est donc absorbé dans les stocks plus rapidement qu\'il n\'est reconverti en liquidités. Le cycle de conversion de trésorerie s\'est dégradé d\'environ 8 jours. Les principaux responsables sont l\'excédent de farine à Bafoussam (94 jours de couverture) et le stock dormant de Concentré de tomate Premium (120+ jours sans mouvement).',
        risks: [
          'Croissance des stocks +22% vs croissance du CA +3% — efficacité du capital se détériorant',
          'Cycle de conversion de trésorerie estimé à 42 jours vs objectif de 34 jours',
          'Stock dormant et excédentaire combinés : 34,6M XAF immobilisés dans des stocks sans mouvement',
          'Surstockage de farine seul : 18M XAF avec 94 jours de couverture vs objectif 30 jours',
        ],
        opportunities: [
          'La liquidation des stocks dormants et excédentaires pourrait libérer 12 à 18M XAF de fonds de roulement',
          'Resserrer les achats sur les articles à rotation lente améliorerait la conversion de trésorerie de 6 à 8 jours',
        ],
        recommendations: [
          'Geler les achats de farine pendant 60 jours — laisser le stock existant se résorber',
          'Lancer une campagne de liquidation du Concentré de tomate Premium à -15% — récupérer 2,7M XAF',
          'Mettre en place une politique de couverture maximale de 30 jours pour tous les SKU non stratégiques',
          'Négocier des conditions de paiement à 45 jours avec les principaux fournisseurs pour allonger le cycle des créditeurs',
        ],
        financialImpact: 'Améliorer le cycle de conversion de trésorerie de 8 jours libérerait environ 19M XAF de fonds de roulement qui pourraient être redéployés vers des produits à forte croissance comme l\'huile de cuisson.',
      },
    },
  },
  {
    id: 'risk-005',
    category: 'risk',
    icon: '⚠',
    prompt: {
      en: 'Why are margins under pressure?',
      fr: 'Pourquoi les marges sont-elles sous pression ?',
    },
    response: {
      en: {
        summary: 'AfriFoods is experiencing margin compression on its highest-volume product: Rice 25kg. Despite volumes growing, gross margins on rice have declined from 15.2% to 12.4% over the past 6 months. The primary driver is supplier price increases from Global Rice Imports (+8%) combined with competitive pressure preventing equivalent retail price increases. The situation is further exacerbated by the supplier\'s monopolistic position — 85% share gives them negotiating leverage.',
        risks: [
          'Rice margins: 15.2% → 12.4% (-2.8pp) in 6 months, representing ~650K XAF/month in lost gross profit',
          'Global Rice Imports price increase of 8% not passed through to customers due to market competition',
          'Tomato Paste Premium margin: now negative (-5.2%) due to dead stock carrying costs',
          'Flour margins under pressure from Agro Milling renegotiation attempts',
        ],
        opportunities: [
          'Cooking Oil margins at 18.6% — highest in portfolio. Shift mix toward this product',
          'Palm Oil at 12% discount creates temporary margin improvement opportunity',
          'Premium Rice product growing — higher margin tier worth accelerating',
        ],
        recommendations: [
          'Renegotiate Global Rice Imports pricing — threaten to qualify secondary supplier',
          'Implement 3% price increase on rice for non-contracted customers immediately',
          'Accelerate Premium Rice launch — target 20% of rice volume at +4pp margin premium',
          'Exit Tomato Paste Premium SKU after liquidation — too small a category to justify complexity',
        ],
        financialImpact: 'Recovering 2pp of rice margin (to 14.4%) would add approximately 1.8M XAF to annual gross profit. Mix shift to Cooking Oil adds further 800K XAF annually.',
      },
      fr: {
        summary: 'AfriFoods connaît une compression des marges sur son produit le plus vendu : le Riz 25kg. Malgré la croissance des volumes, les marges brutes sur le riz ont décliné de 15,2% à 12,4% au cours des 6 derniers mois. Le principal facteur est l\'augmentation des prix du fournisseur Global Rice Imports (+8%) combinée à la pression concurrentielle qui empêche des augmentations de prix de vente équivalentes. La situation est aggravée par la position monopolistique du fournisseur — 85% de part lui donne un levier de négociation.',
        risks: [
          'Marges riz : 15,2% → 12,4% (-2,8pp) en 6 mois, représentant ~650K XAF/mois de profit brut perdu',
          'Augmentation de prix de 8% de Global Rice Imports non répercutée sur les clients en raison de la concurrence du marché',
          'Marge du Concentré de tomate Premium : maintenant négative (-5,2%) en raison des coûts de portage du stock dormant',
          'Marges farine sous pression suite aux tentatives de renégociation d\'Agro Milling',
        ],
        opportunities: [
          'Marges huile de cuisson à 18,6% — les plus élevées du portefeuille. Orienter le mix vers ce produit',
          'La remise de 12% sur l\'huile de palme crée une opportunité temporaire d\'amélioration des marges',
          'Le riz premium en croissance — segment de marge supérieure méritant d\'être accéléré',
        ],
        recommendations: [
          'Renégocier le prix de Global Rice Imports — menacer de qualifier un fournisseur secondaire',
          'Appliquer immédiatement une hausse de prix de 3% sur le riz pour les clients hors contrat',
          'Accélérer le lancement du Riz Premium — cibler 20% du volume de riz à +4pp de marge premium',
          'Sortir le SKU Concentré de tomate Premium après liquidation — catégorie trop petite pour justifier la complexité',
        ],
        financialImpact: 'Récupérer 2pp de marge riz (à 14,4%) ajouterait environ 1,8M XAF de profit brut annuel. La modification du mix vers l\'huile de cuisson ajoute encore 800K XAF annuellement.',
      },
    },
  },

  // ─── PROCUREMENT PROMPTS ────────────────────────────────────────────────────
  {
    id: 'proc-001',
    category: 'procurement',
    icon: '🛒',
    prompt: {
      en: 'What should I buy this week?',
      fr: 'Que dois-je acheter cette semaine ?',
    },
    response: {
      en: {
        summary: 'This week\'s procurement is dominated by two urgent stockout risks and one strategic opportunity. The total recommended spend is 35M XAF against a monthly budget of 40M XAF — leaving 5M XAF as buffer for the rest of the month. Rice is the most critical: a delay of even 2 days in placing this order will create a gap in supply given the 34-day lead time.',
        risks: [
          'Rice order delayed 2 more days = guaranteed stockout gap even with air freight',
          'Spending 35M of 40M budget in week 1 leaves limited flexibility for month-end surprises',
        ],
        opportunities: [
          'Palm Oil at 12% discount — this pricing window is available for approximately 2 more weeks',
          'Ordering Cooking Oil now locks in stock before demand peak drives up prices',
        ],
        recommendations: [
          '⚡ TODAY: Rice 25kg — 3,000 bags from Global Rice Imports, air freight — 18M XAF',
          '⚡ BY WEDNESDAY: Sugar 50kg — 1,500 bags from Agro Milling — 7M XAF',
          '📈 THIS WEEK: Cooking Oil 5L — 1,200 cartons from Palm Gold — 10M XAF',
          '💡 OPTIONAL: Palm Oil — 200 barrels from Palm Gold (price opportunity) — 5M XAF',
        ],
        financialImpact: 'Total week 1 spend: 35M–40M XAF. ROI on this procurement: prevents 5.5M XAF stockout loss, captures 3.2M XAF growth opportunity, saves 600K XAF on Palm Oil. Net benefit: +9.3M XAF.',
      },
      fr: {
        summary: 'Les achats de cette semaine sont dominés par deux risques urgents de rupture de stock et une opportunité stratégique. Le total des dépenses recommandées est de 35M XAF sur un budget mensuel de 40M XAF — laissant 5M XAF en réserve pour le reste du mois. Le riz est le plus critique : un délai de même 2 jours dans le passage de cette commande créera une rupture d\'approvisionnement compte tenu du délai de 34 jours.',
        risks: [
          'Commande de riz retardée de 2 jours de plus = rupture de stock garantie même par fret aérien',
          'Dépenser 35M des 40M de budget en semaine 1 laisse une flexibilité limitée pour les surprises de fin de mois',
        ],
        opportunities: [
          'Huile de palme à -12% — cette fenêtre de prix est disponible environ 2 semaines de plus',
          'Commander de l\'huile de cuisson maintenant bloque le stock avant que le pic de demande ne fasse monter les prix',
        ],
        recommendations: [
          '⚡ AUJOURD\'HUI : Riz 25kg — 3 000 sacs chez Global Rice Imports, fret aérien — 18M XAF',
          '⚡ AVANT MERCREDI : Sucre 50kg — 1 500 sacs chez Agro Milling — 7M XAF',
          '📈 CETTE SEMAINE : Huile de cuisson 5L — 1 200 cartons chez Palm Gold — 10M XAF',
          '💡 OPTIONNEL : Huile de palme — 200 barils chez Palm Gold (opportunité de prix) — 5M XAF',
        ],
        financialImpact: 'Total dépenses semaine 1 : 35M–40M XAF. ROI de cet approvisionnement : prévient 5,5M XAF de perte due à la rupture, capture 3,2M XAF d\'opportunité de croissance, économise 600K XAF sur l\'huile de palme. Bénéfice net : +9,3M XAF.',
      },
    },
  },
  {
    id: 'proc-002',
    category: 'procurement',
    icon: '🛒',
    prompt: {
      en: 'What is the optimal procurement plan for 40M XAF?',
      fr: 'Quel est le plan d\'approvisionnement optimal pour 40M XAF ?',
    },
    response: {
      en: {
        summary: 'With a 40M XAF monthly budget, the AI-optimized allocation prioritizes by risk-adjusted ROI: preventing stockout losses first, then capturing growth opportunities, then building strategic reserves. The plan covers all critical and high-priority needs within budget while leaving a 2.4M XAF operational reserve.',
        risks: [
          'Rice and Sugar combined take 62.5% of budget — reflects actual urgency',
          'No buffer for surprise disruptions if a 6th product hits critical status this month',
        ],
        opportunities: [
          'Cooking Oil allocation captures the demand surge at current pricing',
          'Palm Oil tactical buy at current discount improves COGS for Q3',
        ],
        recommendations: [
          'Rice 25kg: 18M XAF (45% of budget) — emergency restock, 3,000 bags',
          'Sugar 50kg: 7M XAF (17.5%) — combined Douala + Bafoussam reorder',
          'Cooking Oil 5L: 10M XAF (25%) — demand surge response, 1,200 cartons',
          'Palm Oil: 5M XAF (12.5%) — price opportunity buy, 200 barrels',
          'Buffer reserve: 0M (all allocated to critical needs)',
        ],
        financialImpact: 'This 40M XAF deployment is projected to protect 7.6M XAF in at-risk revenue, generate 3.2M XAF in growth revenue from Cooking Oil, and save 600K XAF in procurement costs. Total value created: 11.4M XAF, a 28.5% return on procurement spend.',
      },
      fr: {
        summary: 'Avec un budget mensuel de 40M XAF, l\'allocation optimisée par IA priorise par ROI ajusté au risque : prévenir les pertes de rupture en premier, puis capturer les opportunités de croissance, puis constituer des réserves stratégiques. Le plan couvre tous les besoins critiques et prioritaires dans le budget tout en laissant une réserve opérationnelle de 2,4M XAF.',
        risks: [
          'Le riz et le sucre combinés représentent 62,5% du budget — reflète l\'urgence réelle',
          'Pas de tampon pour des perturbations surprises si un 6ème produit atteint le statut critique ce mois',
        ],
        opportunities: [
          'L\'allocation d\'huile de cuisson capture la hausse de la demande aux prix actuels',
          'L\'achat tactique d\'huile de palme à la remise actuelle améliore le coût des marchandises vendues pour le T3',
        ],
        recommendations: [
          'Riz 25kg : 18M XAF (45% du budget) — réapprovisionnement d\'urgence, 3 000 sacs',
          'Sucre 50kg : 7M XAF (17,5%) — réapprovisionnement combiné Douala + Bafoussam',
          'Huile de cuisson 5L : 10M XAF (25%) — réponse à la hausse de la demande, 1 200 cartons',
          'Huile de palme : 5M XAF (12,5%) — achat opportuniste sur remise de prix, 200 barils',
          'Réserve tampon : 0M (tout alloué aux besoins critiques)',
        ],
        financialImpact: 'Ce déploiement de 40M XAF devrait protéger 7,6M XAF de chiffre d\'affaires à risque, générer 3,2M XAF de croissance grâce à l\'huile de cuisson et économiser 600K XAF en coûts d\'approvisionnement. Valeur totale créée : 11,4M XAF, soit un rendement de 28,5% sur les dépenses d\'approvisionnement.',
      },
    },
  },

  // ─── ANALYSIS PROMPTS ───────────────────────────────────────────────────────
  {
    id: 'analysis-001',
    category: 'analysis',
    icon: '📊',
    prompt: {
      en: 'Why are sales down in Yaoundé?',
      fr: 'Pourquoi les ventes baissent-elles à Yaoundé ?',
    },
    response: {
      en: {
        summary: 'Yaoundé revenue has declined 18% over the past 90 days while all other regions remain stable or growing. Root cause analysis identifies three contributing factors: Regional Distributor A (based in Yaoundé) is in churn — down 45%, representing the largest single driver. Inventory shortages in the Yaoundé warehouse during March–April likely pushed some customers to alternative suppliers. Additionally, Santa Lucia Supermarché (Yaoundé\'s largest account) has held flat, masking a deteriorating mid-market.',
        risks: [
          '-18% Yaoundé revenue = approximately 4.1M XAF monthly shortfall vs prior period',
          'Regional Distributor A churn accounts for ~60% of the Yaoundé decline',
          'Yaoundé warehouse at 62% utilization — possible mismatch between product mix and local demand',
        ],
        opportunities: [
          'Santa Lucia stable — opportunity to expand SKUs sold through this account',
          'Yaoundé is the capital city — higher-income demographics suit premium product expansion',
          'Low warehouse utilization creates capacity for new product lines',
        ],
        recommendations: [
          'Retain Regional Distributor A with immediate commercial intervention',
          'Conduct Yaoundé customer discovery: which 3 products did customers switch to competitors for?',
          'Test Premium Rice and higher-value Cooking Oil sizes in Yaoundé market',
          'Assign dedicated sales rep to Yaoundé region for 90-day recovery plan',
        ],
        financialImpact: 'Recovering Yaoundé to prior performance = +4.1M XAF/month. At full recovery this represents +50M XAF annually in restored revenue.',
      },
      fr: {
        summary: 'Le chiffre d\'affaires de Yaoundé a diminué de 18% au cours des 90 derniers jours tandis que toutes les autres régions restent stables ou en croissance. L\'analyse des causes identifie trois facteurs contributifs : le Distributeur Régional A (basé à Yaoundé) est en train de partir — en baisse de 45%, représentant le principal moteur. Les pénuries de stocks dans l\'entrepôt de Yaoundé entre mars et avril ont probablement poussé certains clients vers des fournisseurs alternatifs. De plus, Santa Lucia Supermarché (le plus grand compte de Yaoundé) est stable, masquant une détérioration du marché intermédiaire.',
        risks: [
          '-18% de chiffre d\'affaires à Yaoundé = environ 4,1M XAF de déficit mensuel par rapport à la période précédente',
          'Le churn du Distributeur Régional A représente ~60% du déclin de Yaoundé',
          'Entrepôt de Yaoundé à 62% d\'utilisation — possible inadéquation entre le mix produit et la demande locale',
        ],
        opportunities: [
          'Santa Lucia stable — opportunité d\'élargir les SKUs vendus via ce compte',
          'Yaoundé est la capitale — les données démographiques à revenus plus élevés conviennent à l\'expansion de produits premium',
          'La faible utilisation de l\'entrepôt crée de la capacité pour de nouvelles lignes de produits',
        ],
        recommendations: [
          'Retenir le Distributeur Régional A avec une intervention commerciale immédiate',
          'Mener une découverte client à Yaoundé : pour quels 3 produits les clients ont-ils basculé vers les concurrents ?',
          'Tester le Riz Premium et les formats à plus forte valeur d\'huile de cuisson sur le marché de Yaoundé',
          'Affecter un commercial dédié à la région de Yaoundé pour un plan de redressement sur 90 jours',
        ],
        financialImpact: 'Ramener Yaoundé aux performances précédentes = +4,1M XAF/mois. À plein rétablissement, cela représente +50M XAF annuellement de chiffre d\'affaires restauré.',
      },
    },
  },
  {
    id: 'analysis-002',
    category: 'analysis',
    icon: '📊',
    prompt: {
      en: 'Which regions are growing and which are declining?',
      fr: 'Quelles régions sont en croissance et lesquelles déclinent ?',
    },
    response: {
      en: {
        summary: 'AfriFoods\' regional performance shows a clear bifurcation. Douala and Bafoussam are growing, driven by strong retail accounts. Yaoundé and Garoua are in decline — Yaoundé from customer churn, Garoua from structural underinvestment and product-market mismatch. The North region (Garoua) at -40% turnover is the most severe underperformer despite having the second-largest warehouse.',
        risks: [
          'Garoua: -40% inventory turnover, 41% warehouse utilization — capital trapped in slow-moving stock',
          'Yaoundé: -18% revenue, key customer churning, product mix misaligned with local demand',
          'Combined Yaoundé + Garoua = 33% of revenue base — both declining simultaneously',
        ],
        opportunities: [
          'Douala: +3.2%, stable growth — expand product depth with premium SKUs',
          'Bafoussam: +5.1% — growing food processing hub, opportunity for B2B bulk sales',
          'Garoua: Low competition in North — fix product mix before a competitor does',
        ],
        recommendations: [
          'Garoua: Conduct market research on which 3 products have strongest demand in North region',
          'Yaoundé: 90-day recovery plan with commercial and product mix interventions',
          'Douala: Premium product pilot — test 2 new SKUs to capture wallet share',
          'Bafoussam: Develop food processor accounts — higher volume, different product needs',
        ],
        financialImpact: 'Stabilizing Garoua at flat (vs -40% decline) recovers 2M XAF/quarter. Yaoundé recovery to prior levels = 12.3M XAF/quarter. Combined opportunity: +14.3M XAF quarterly.',
      },
      fr: {
        summary: 'La performance régionale d\'AfriFoods montre une bifurcation claire. Douala et Bafoussam sont en croissance, portées par de solides comptes retail. Yaoundé et Garoua sont en déclin — Yaoundé à cause du churn client, Garoua à cause d\'un sous-investissement structurel et d\'une inadéquation produit-marché. La région Nord (Garoua) à -40% de rotation des stocks est la plus mauvaise performeuse malgré le fait d\'avoir le deuxième plus grand entrepôt.',
        risks: [
          'Garoua : -40% de rotation des stocks, 41% d\'utilisation de l\'entrepôt — capital bloqué dans des stocks à rotation lente',
          'Yaoundé : -18% de chiffre d\'affaires, client clé en train de partir, mix produit mal aligné avec la demande locale',
          'Yaoundé + Garoua combinés = 33% de la base de chiffre d\'affaires — tous deux en déclin simultané',
        ],
        opportunities: [
          'Douala : +3,2%, croissance stable — élargir la profondeur de produit avec des SKU premium',
          'Bafoussam : +5,1% — hub de transformation alimentaire en croissance, opportunité pour les ventes en gros B2B',
          'Garoua : Faible concurrence au Nord — corriger le mix produit avant qu\'un concurrent ne le fasse',
        ],
        recommendations: [
          'Garoua : Mener une étude de marché sur les 3 produits ayant la demande la plus forte dans la région Nord',
          'Yaoundé : Plan de redressement sur 90 jours avec des interventions commerciales et de mix produit',
          'Douala : Pilote de produits premium — tester 2 nouveaux SKU pour capter la part de portefeuille',
          'Bafoussam : Développer les comptes de transformateurs alimentaires — volumes plus élevés, besoins en produits différents',
        ],
        financialImpact: 'Stabiliser Garoua à plat (vs -40% de déclin) récupère 2M XAF/trimestre. Retour de Yaoundé aux niveaux précédents = 12,3M XAF/trimestre. Opportunité combinée : +14,3M XAF trimestriels.',
      },
    },
  },

  // ─── OPPORTUNITY PROMPTS ─────────────────────────────────────────────────────
  {
    id: 'opp-001',
    category: 'opportunity',
    icon: '✦',
    prompt: {
      en: 'What are our hidden growth opportunities?',
      fr: 'Quelles sont nos opportunités de croissance cachées ?',
    },
    response: {
      en: {
        summary: 'AI analysis of AfriFoods\' operational data reveals 4 under-exploited growth vectors. Cooking Oil is growing 35% with pricing power intact. Bafoussam has untapped food processor demand. The Ramadan seasonal surge (30 days away) is not yet provisioned for. And Premium Rice is cannibalizing Standard Rice in a way that suggests customers are willing to trade up.',
        risks: [
          'Cooking Oil stock may be insufficient for the accelerating demand curve if procurement is delayed',
          'Ramadan preparation window is closing — need to act in next 15 days',
        ],
        opportunities: [
          '🔥 Cooking Oil: +35% demand growth, 18.6% margin (highest in portfolio) — double down immediately',
          '📈 Premium Rice: growing while standard declines — customers trading up, margin +4pp',
          '🌙 Ramadan surge: +25% historical demand increase in 30 days — stock now at favorable prices',
          '🏭 Bafoussam food processors: bulk buyers, predictable demand, 3 prospects identified',
        ],
        recommendations: [
          'Double Cooking Oil monthly procurement target from 10M to 18M XAF',
          'Launch Premium Rice marketing push — position as the quality option in your portfolio',
          'Execute Ramadan pre-buy: +25% inventory on Rice, Sugar, Cooking Oil by June 1st',
          'Sales team to visit 3 identified food processor prospects in Bafoussam this month',
        ],
        financialImpact: 'Fully capturing these 4 opportunities adds an estimated 12.8M XAF in monthly revenue within 90 days — a 17.8% uplift from current 72M XAF baseline. Margin mix improvement adds a further 1.2M XAF in gross profit.',
      },
      fr: {
        summary: 'L\'analyse IA des données opérationnelles d\'AfriFoods révèle 4 vecteurs de croissance sous-exploités. L\'huile de cuisson croît de 35% avec un pouvoir de fixation des prix intact. Bafoussam a une demande de transformateurs alimentaires non exploitée. La pointe saisonnière du Ramadan (dans 30 jours) n\'est pas encore provisionnée. Et le Riz Premium cannibalise le Riz Standard d\'une manière qui suggère que les clients sont prêts à monter en gamme.',
        risks: [
          'Le stock d\'huile de cuisson pourrait être insuffisant pour la courbe de demande accélérante si les achats sont retardés',
          'La fenêtre de préparation au Ramadan se referme — besoin d\'agir dans les 15 prochains jours',
        ],
        opportunities: [
          '🔥 Huile de cuisson : +35% de croissance de la demande, marge de 18,6% (la plus haute du portefeuille) — doubler immédiatement',
          '📈 Riz Premium : en croissance alors que le standard décline — les clients montent en gamme, marge +4pp',
          '🌙 Pointe Ramadan : +25% de hausse historique de la demande dans 30 jours — stocker maintenant aux prix favorables',
          '🏭 Transformateurs alimentaires Bafoussam : acheteurs en gros, demande prévisible, 3 prospects identifiés',
        ],
        recommendations: [
          'Doubler l\'objectif mensuel d\'approvisionnement en huile de cuisson de 10M à 18M XAF',
          'Lancer la promotion du Riz Premium — le positionner comme l\'option qualité dans votre portefeuille',
          'Exécuter le pré-achat Ramadan : +25% d\'inventaire sur riz, sucre, huile de cuisson avant le 1er juin',
          'L\'équipe commerciale doit visiter les 3 prospects transformateurs alimentaires identifiés à Bafoussam ce mois',
        ],
        financialImpact: 'Capturer pleinement ces 4 opportunités ajoute un estimé de 12,8M XAF de chiffre d\'affaires mensuel dans les 90 jours — une hausse de 17,8% par rapport à la base actuelle de 72M XAF. L\'amélioration du mix de marges ajoute encore 1,2M XAF de profit brut.',
      },
    },
  },
  {
    id: 'opp-002',
    category: 'opportunity',
    icon: '✦',
    prompt: {
      en: 'Should we prepare for Ramadan demand?',
      fr: 'Devons-nous nous préparer pour la demande du Ramadan ?',
    },
    response: {
      en: {
        summary: 'Based on 3 years of historical data, AfriFoods consistently sees a 25% demand surge during Ramadan across Rice, Sugar, Cooking Oil and Palm Oil. With Ramadan approximately 30 days away, the procurement window to build adequate inventory is closing rapidly. Supplier lead times for Rice (34 days) mean orders placed today will arrive just in time. Sugar and Cooking Oil can be secured with Agro Milling and Palm Gold within 10–14 days.',
        risks: [
          'Rice lead time (34 days) means today is effectively the last day to order for Ramadan stock',
          'Cooking Oil demand may accelerate faster than +25% if competitor stockouts occur',
          'Budget constraint: Ramadan pre-buy requires ~60M XAF vs. standard 40M monthly budget',
        ],
        opportunities: [
          'Ramadan premium pricing historically allows +3-5% price increases accepted by market',
          'Customers who experience zero stockouts during Ramadan show +40% loyalty in following 6 months',
          'Opportunity to acquire 15-20 new HoReCa customers during peak demand season',
        ],
        recommendations: [
          'TODAY: Place emergency Rice order — add 2,000 bags beyond standard reorder for Ramadan buffer',
          'By end of week: Order +25% Sugar above normal replenishment level',
          'By end of week: Order +30% Cooking Oil — demand often exceeds historical average',
          'Brief sales team: Proactively contact all HoReCa customers with Ramadan availability guarantee',
        ],
        financialImpact: 'Historical Ramadan uplift: +18M XAF over 30-day period vs standard month. Additional procurement investment needed: ~15M XAF above standard budget. Expected ROI: +3M XAF net additional gross profit.',
      },
      fr: {
        summary: 'Sur la base de 3 années de données historiques, AfriFoods constate systématiquement une hausse de la demande de 25% pendant le Ramadan pour le riz, le sucre, l\'huile de cuisson et l\'huile de palme. Avec le Ramadan à environ 30 jours, la fenêtre d\'approvisionnement pour constituer un stock adéquat se referme rapidement. Les délais fournisseur pour le riz (34 jours) signifient que les commandes passées aujourd\'hui arriveront tout juste à temps. Le sucre et l\'huile de cuisson peuvent être sécurisés chez Agro Milling et Palm Gold en 10 à 14 jours.',
        risks: [
          'Le délai riz (34 jours) signifie qu\'aujourd\'hui est effectivement le dernier jour pour commander du stock Ramadan',
          'La demande d\'huile de cuisson pourrait s\'accélérer au-delà de +25% si des ruptures de stock se produisent chez les concurrents',
          'Contrainte budgétaire : le pré-achat Ramadan nécessite ~60M XAF vs budget mensuel standard de 40M XAF',
        ],
        opportunities: [
          'La tarification premium Ramadan permet historiquement des hausses de prix de +3 à 5% acceptées par le marché',
          'Les clients qui n\'expérimentent aucune rupture de stock pendant le Ramadan montrent +40% de fidélité dans les 6 mois suivants',
          'Opportunité d\'acquérir 15 à 20 nouveaux clients HoReCa pendant la haute saison',
        ],
        recommendations: [
          'AUJOURD\'HUI : Passer une commande urgente de riz — ajouter 2 000 sacs au-delà du réapprovisionnement standard pour le tampon Ramadan',
          'D\'ici fin de semaine : Commander +25% de sucre au-dessus du niveau normal de réapprovisionnement',
          'D\'ici fin de semaine : Commander +30% d\'huile de cuisson — la demande dépasse souvent la moyenne historique',
          'Briefer l\'équipe commerciale : contacter proactivement tous les clients HoReCa avec une garantie de disponibilité Ramadan',
        ],
        financialImpact: 'Hausse historique Ramadan : +18M XAF sur une période de 30 jours vs mois standard. Investissement d\'approvisionnement supplémentaire nécessaire : ~15M XAF au-dessus du budget standard. ROI attendu : +3M XAF de profit brut net supplémentaire.',
      },
    },
  },

  // ─── REPORT PROMPTS ─────────────────────────────────────────────────────────
  {
    id: 'report-001',
    category: 'report',
    icon: '📋',
    prompt: {
      en: 'Generate a board report for this month',
      fr: 'Générer un rapport pour le conseil d\'administration ce mois',
    },
    response: {
      en: {
        summary: 'AfriFoods Group — Board Summary | May 2025\n\nRevenue: 72M XAF (+3.2% MoM). Inventory value: 240M XAF. Gross margin: 14.8% (declining from 16.1% in Nov 2024). This month is operationally characterized by a critical Rice stockout risk, a deteriorating supplier relationship with Global Rice Imports, and the first confirmed customer churn (Regional Distributor A, -45%).',
        risks: [
          '🔴 CRITICAL: Rice 25kg stockout in 8 days — supplier lead time exceeds remaining stock days',
          '🔴 CRITICAL: Regional Distributor A churning — 10% of revenue at risk',
          '🟡 HIGH: Supplier concentration — 85% of rice from single supplier now 62% late',
          '🟡 HIGH: Working capital stress — inventory +22% vs revenue +3%',
          '🟡 MEDIUM: Yaoundé regional decline -18% — investigation underway',
        ],
        opportunities: [
          '✅ Cooking Oil +35% growth — highest-margin product accelerating',
          '✅ Ramadan demand surge in 30 days — procurement pre-buy in progress',
          '✅ Palm Oil 12% below average — favorable forward-buying opportunity',
          '✅ Bafoussam food processor segment — 3 prospects identified',
        ],
        recommendations: [
          'Board resolution: Authorize 60M XAF procurement budget for May (vs standard 40M) to cover Ramadan pre-buy',
          'Management action: Qualify secondary rice supplier within 30 days',
          'CEO action: Direct engagement with Regional Distributor A this week',
          'CFO action: Review and approve working capital optimization program',
        ],
        financialImpact: 'Total risk exposure this month: 13.1M XAF (stockout losses + churn risk). Total opportunity value: 21.4M XAF (growth + Ramadan + procurement savings). Net opportunity position: +8.3M XAF if all actions executed.',
      },
      fr: {
        summary: 'AfriFoods Group — Résumé Conseil d\'Administration | Mai 2025\n\nChiffre d\'affaires : 72M XAF (+3,2% MoM). Valeur des stocks : 240M XAF. Marge brute : 14,8% (en baisse depuis 16,1% en novembre 2024). Ce mois est opérationnellement caractérisé par un risque critique de rupture de stock de riz, une relation fournisseur qui se détériore avec Global Rice Imports, et le premier churn client confirmé (Distributeur Régional A, -45%).',
        risks: [
          '🔴 CRITIQUE : Rupture de stock Riz 25kg dans 8 jours — délai fournisseur dépasse les jours de stock restants',
          '🔴 CRITIQUE : Distributeur Régional A en churn — 10% du chiffre d\'affaires à risque',
          '🟡 ÉLEVÉ : Concentration fournisseur — 85% du riz d\'un seul fournisseur maintenant en retard à 62%',
          '🟡 ÉLEVÉ : Stress de fonds de roulement — stocks +22% vs chiffre d\'affaires +3%',
          '🟡 MOYEN : Déclin régional Yaoundé -18% — enquête en cours',
        ],
        opportunities: [
          '✅ Huile de cuisson +35% de croissance — produit à plus forte marge en accélération',
          '✅ Hausse de la demande Ramadan dans 30 jours — pré-achat d\'approvisionnement en cours',
          '✅ Huile de palme 12% sous la moyenne — opportunité d\'achat à terme favorable',
          '✅ Segment transformateurs alimentaires Bafoussam — 3 prospects identifiés',
        ],
        recommendations: [
          'Résolution du conseil : Autoriser un budget d\'approvisionnement de 60M XAF pour mai (vs standard 40M) pour couvrir le pré-achat Ramadan',
          'Action de direction : Qualifier un fournisseur de riz secondaire dans les 30 jours',
          'Action PDG : Engagement direct avec le Distributeur Régional A cette semaine',
          'Action DG Finance : Examiner et approuver le programme d\'optimisation du fonds de roulement',
        ],
        financialImpact: 'Exposition totale au risque ce mois : 13,1M XAF (pertes de rupture + risque de churn). Valeur totale des opportunités : 21,4M XAF (croissance + Ramadan + économies d\'approvisionnement). Position nette d\'opportunité : +8,3M XAF si toutes les actions sont exécutées.',
      },
    },
  },
  {
    id: 'report-002',
    category: 'report',
    icon: '📋',
    prompt: {
      en: 'What should management focus on this week?',
      fr: 'Sur quoi la direction devrait-elle se concentrer cette semaine ?',
    },
    response: {
      en: {
        summary: 'This week\'s management priority list has 2 fire-fighting items and 2 strategic moves. The rice stockout is a today problem — every hour of delay closes the window for air freight. Regional Distributor A needs a CEO-level intervention before the account is permanently lost. The two strategic moves (Cooking Oil procurement + Ramadan pre-buy) are high-ROI actions with a closing window.',
        risks: [
          'Rice stockout: 8 days to action. Air freight option closes in approximately 2 days',
          'Customer churn: Regional Distributor A has not placed an order in 18 days',
        ],
        opportunities: [
          'Ramadan pre-buy window: 15 days before optimal pricing window closes',
          'Cooking Oil demand running ahead of stock — first-mover advantage in next 2 weeks',
        ],
        recommendations: [
          '🔥 MONDAY AM: CEO calls Regional Distributor A + authorizes emergency rice order',
          '🔥 MONDAY PM: Operations places rice order with Global Rice Imports (air freight)',
          '📈 TUESDAY: Procurement team executes Cooking Oil and Sugar reorders',
          '📊 WEDNESDAY: Management review of Yaoundé recovery plan (with sales team)',
          '💡 THURSDAY: Palm Oil forward-buy decision (12% discount window)',
          '📋 FRIDAY: Board update brief prepared for next week',
        ],
        financialImpact: 'Successfully executing this week\'s priorities prevents 5.5M XAF in losses (rice, churn) and captures 3.8M XAF in opportunities (Cooking Oil, Ramadan pre-positioning). Net weekly management ROI: 9.3M XAF.',
      },
      fr: {
        summary: 'La liste des priorités de direction de cette semaine comporte 2 actions d\'urgence et 2 mouvements stratégiques. La rupture de stock de riz est un problème d\'aujourd\'hui — chaque heure de retard ferme la fenêtre du fret aérien. Le Distributeur Régional A a besoin d\'une intervention au niveau PDG avant que le compte ne soit définitivement perdu. Les deux mouvements stratégiques (approvisionnement en huile de cuisson + pré-achat Ramadan) sont des actions à ROI élevé avec une fenêtre qui se referme.',
        risks: [
          'Rupture de stock riz : 8 jours pour agir. L\'option fret aérien se ferme dans environ 2 jours',
          'Churn client : le Distributeur Régional A n\'a pas passé de commande depuis 18 jours',
        ],
        opportunities: [
          'Fenêtre de pré-achat Ramadan : 15 jours avant que la fenêtre de prix optimale ne se ferme',
          'Demande d\'huile de cuisson en avance sur le stock — avantage du premier entrant dans les 2 prochaines semaines',
        ],
        recommendations: [
          '🔥 LUNDI MATIN : Le PDG appelle le Distributeur Régional A + autorise la commande urgente de riz',
          '🔥 LUNDI APRÈS-MIDI : Les opérations passent la commande de riz chez Global Rice Imports (fret aérien)',
          '📈 MARDI : L\'équipe achats exécute les réapprovisionnements en huile de cuisson et sucre',
          '📊 MERCREDI : Revue de direction du plan de redressement Yaoundé (avec l\'équipe commerciale)',
          '💡 JEUDI : Décision d\'achat à terme d\'huile de palme (fenêtre de remise de 12%)',
          '📋 VENDREDI : Brief de mise à jour du conseil préparé pour la semaine prochaine',
        ],
        financialImpact: 'L\'exécution réussie des priorités de cette semaine prévient 5,5M XAF de pertes (riz, churn) et capture 3,8M XAF d\'opportunités (huile de cuisson, pré-positionnement Ramadan). ROI de gestion hebdomadaire net : 9,3M XAF.',
      },
    },
  },
  // Additional shorter prompts for variety
  {
    id: 'analysis-003',
    category: 'analysis',
    icon: '📊',
    prompt: {
      en: 'How healthy is our inventory overall?',
      fr: 'Quelle est la santé globale de nos stocks ?',
    },
    response: {
      en: {
        summary: 'Overall inventory health score: 62/100 (Poor). Of 240M XAF in inventory value, 21% is in problematic categories: 6.9% dead/excess stock, 6.9% critical stockout risk, 13.3% in warning zone. The remaining 72.8% is healthy.',
        risks: ['2 products at critical stockout risk', 'Dead stock: 3.2M XAF not moving for 120+ days', 'Excess stock: 31.4M XAF over-invested in Flour'],
        opportunities: ['Cooking Oil and Palm Oil showing strong turnover metrics', 'Douala Central warehouse most efficient at 88% utilization'],
        recommendations: ['Emergency reorder for Rice and Sugar', 'Freeze Flour procurement for 60 days', 'Liquidate Tomato Paste Premium at discount'],
        financialImpact: 'Optimization of current inventory could improve working capital position by 18–22M XAF within 90 days.',
      },
      fr: {
        summary: 'Score de santé global des stocks : 62/100 (Mauvais). Sur 240M XAF de valeur de stocks, 21% se trouvent dans des catégories problématiques : 6,9% de stocks dormants/excédentaires, 6,9% de risque de rupture critique, 13,3% en zone d\'alerte. Les 72,8% restants sont sains.',
        risks: ['2 produits en risque critique de rupture', 'Stock dormant : 3,2M XAF sans mouvement depuis 120+ jours', 'Stock excédentaire : 31,4M XAF surinvestis en Farine'],
        opportunities: ['L\'huile de cuisson et l\'huile de palme montrent de solides indicateurs de rotation', 'L\'entrepôt Douala Central le plus efficace à 88% d\'utilisation'],
        recommendations: ['Réapprovisionnement d\'urgence pour le riz et le sucre', 'Geler les achats de farine pendant 60 jours', 'Liquider le Concentré de tomate Premium avec remise'],
        financialImpact: 'L\'optimisation des stocks actuels pourrait améliorer le fonds de roulement de 18 à 22M XAF dans les 90 jours.',
      },
    },
  },
  {
    id: 'opp-003',
    category: 'opportunity',
    icon: '✦',
    prompt: {
      en: 'Which product should we double down on?',
      fr: 'Sur quel produit devrions-nous miser davantage ?',
    },
    response: {
      en: {
        summary: 'The clear answer is Cooking Oil 5L. It is the highest-margin product at 18.6%, growing fastest at +35%, well-supplied by a reliable local supplier (Palm Gold Industries, 97% on-time), and has unmet demand in Douala and Yaoundé. Every XAF invested in Cooking Oil inventory returns more than any other SKU.',
        risks: ['Single supplier dependence on Palm Gold Industries', 'Storage requirements for oil products (temperature, leakage risk)'],
        opportunities: ['Premium 10L and 20L sizes for HoReCa segment', 'Bulk palm oil blending opportunity for food processors'],
        recommendations: ['Double Cooking Oil monthly procurement target immediately', 'Negotiate volume pricing with Palm Gold for +50% order increase', 'Test 10L size in Douala wholesale market this month'],
        financialImpact: 'Doubling Cooking Oil volumes would add 14.4M XAF/month in revenue at 18.6% margin = 2.7M XAF additional gross profit monthly.',
      },
      fr: {
        summary: 'La réponse claire est l\'Huile de cuisson 5L. C\'est le produit à la marge la plus élevée à 18,6%, en plus forte croissance à +35%, bien approvisionné par un fournisseur local fiable (Palm Gold Industries, 97% à l\'heure), et il y a une demande non satisfaite à Douala et Yaoundé. Chaque XAF investi dans le stock d\'huile de cuisson rapporte plus que tout autre SKU.',
        risks: ['Dépendance envers un seul fournisseur Palm Gold Industries', 'Exigences de stockage pour les produits pétroliers (température, risque de fuite)'],
        opportunities: ['Formats premium 10L et 20L pour le segment HoReCa', 'Opportunité de mélange d\'huile de palme en vrac pour les transformateurs alimentaires'],
        recommendations: ['Doubler immédiatement l\'objectif mensuel d\'approvisionnement en huile de cuisson', 'Négocier des prix de volume avec Palm Gold pour une augmentation de commande de +50%', 'Tester le format 10L sur le marché de gros de Douala ce mois'],
        financialImpact: 'Doubler les volumes d\'huile de cuisson ajouterait 14,4M XAF/mois de chiffre d\'affaires à une marge de 18,6% = 2,7M XAF de profit brut mensuel supplémentaire.',
      },
    },
  },
];

// Suggested prompts displayed as cards on the copilot screen
export const suggestedPrompts = [
  { id: 'risk-001', icon: '⚠', label: { en: 'Products at risk?', fr: 'Produits à risque ?' }, category: 'risk' as CopilotCategory },
  { id: 'proc-001', icon: '🛒', label: { en: 'What to buy this week?', fr: 'Quoi acheter cette semaine ?' }, category: 'procurement' as CopilotCategory },
  { id: 'report-002', icon: '📋', label: { en: 'Management focus?', fr: 'Focus direction ?' }, category: 'report' as CopilotCategory },
  { id: 'report-001', icon: '📊', label: { en: 'Board report', fr: 'Rapport CA' }, category: 'report' as CopilotCategory },
  { id: 'analysis-001', icon: '📍', label: { en: 'Why Yaoundé down?', fr: 'Pourquoi Yaoundé baisse ?' }, category: 'analysis' as CopilotCategory },
  { id: 'opp-001', icon: '✦', label: { en: 'Growth opportunities?', fr: 'Opportunités de croissance ?' }, category: 'opportunity' as CopilotCategory },
  { id: 'risk-002', icon: '🚚', label: { en: 'Supplier risks?', fr: 'Risques fournisseurs ?' }, category: 'risk' as CopilotCategory },
  { id: 'opp-002', icon: '🌙', label: { en: 'Ramadan prep?', fr: 'Préparer le Ramadan ?' }, category: 'opportunity' as CopilotCategory },
  { id: 'risk-004', icon: '💰', label: { en: 'Working capital?', fr: 'Fonds de roulement ?' }, category: 'risk' as CopilotCategory },
  { id: 'risk-005', icon: '📉', label: { en: 'Margin pressure?', fr: 'Pression sur les marges ?' }, category: 'risk' as CopilotCategory },
  { id: 'proc-002', icon: '🎯', label: { en: 'Optimal 40M plan?', fr: 'Plan optimal 40M ?' }, category: 'procurement' as CopilotCategory },
  { id: 'risk-003', icon: '👤', label: { en: 'Customer churn risk?', fr: 'Risque churn client ?' }, category: 'risk' as CopilotCategory },
];
