export type Language = 'en' | 'te';

export interface Translations {
  announcement: string;
  nav: {
    shopAll: string;
    podis: string;
    ourStory: string;
    pairingGuide: string;
    bulkGifting: string;
    cart: string;
    searchAria: string;
    switchLangAria: string;
    switchLangLabel: string;
  };
  hero: {
    kickerLeft: string;
    kickerRight: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    proof1: string;
    proof2: string;
    proof3: string;
    badgeTitle: string;
    badgeSubtitle: string;
  };
  trust: {
    pillars: { title: string; description: string }[];
  };
  shop: {
    kicker: string;
    heading: string;
    showingCount: (visible: number, total: number) => string;
    searchPlaceholder: string;
    pairingNoticePrefix: string;
    clearPairing: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    selectWeight: string;
    addToCart: string;
    addedToBag: string;
    showAllButton: (remaining: number) => string;
    showLessButton: string;
    nonVegBadge: string;
    freshOrderNote: string;
  };
  pairing: {
    kicker: string;
    heading: string;
    subtitle: string;
    recommendedCount: (n: number) => string;
    filteredLabel: string;
    matchLabel: string;
    chefLabel: string;
    topPicklesFor: (meal: string) => string;
    viewFiltered: string;
    quickAdd: string;
  };
  story: {
    kicker: string;
    heading: string;
    body: string;
    batchLabel: string;
    batchStat: string;
    batchNote: string;
    steps: { number: string; title: string; detail: string }[];
    ctaExplore: string;
    ctaGifting: string;
  };
  reviews: {
    kicker: string;
    heading: string;
    verifiedOrders: string;
    verifiedBuyer: string;
  };
  footer: {
    clubKicker: string;
    clubHeading: string;
    clubBody: string;
    emailPlaceholder: string;
    getOffButton: string;
    welcomeTitle: string;
    welcomeDescPrefix: string;
    welcomeDescSuffix: string;
    applyCodeButton: string;
    brandDesc: string;
    madeIn: string;
    quickLinksTitle: string;
    shippingTitle: string;
    kitchenDeskTitle: string;
    advanceNotice: string;
    shippingBullets: string[];
    rights: string;
    bottomTagline: string;
  };
  cart: {
    titleCart: string;
    titleCheckout: string;
    titleConfirmed: string;
    itemsSelected: (n: number) => string;
    freeShippingUnlocked: string;
    addMoreForFree: (amount: string) => string;
    emptyTitle: string;
    emptySubtitle: string;
    upsellHeader: string;
    addedCheck: string;
    addUpsell: (price: string) => string;
    promoLabel: string;
    apply: string;
    promoError: string;
    subtotal: string;
    shipping: string;
    free: string;
    total: string;
    proceedCheckout: string;
    placeOrder: string;
    advanceReminder: string;
    fullName: string;
    mobileNumber: string;
    pincode: string;
    deliveryAddress: string;
    paymentMethod: string;
    upiCards: string;
    cod: string;
    orderConfirmedTag: (id: string) => string;
    thankYou: (name: string) => string;
    confirmedNote: string;
    itemsLabel: string;
    paymentLabel: string;
    orderTotalLabel: string;
    continueBrowsing: string;
  };
  tastingBox: {
    kicker: string;
    heading: string;
    selectedCount: (n: number) => string;
    youSave: (amount: string) => string;
    selectThree: string;
    addBoxButton: string;
  };
  searchModal: {
    placeholder: string;
    noResults: (q: string) => string;
    tryHint: string;
    add: string;
  };
  bulkModal: {
    kicker: string;
    heading: string;
    body: string;
    nameLabel: string;
    contactLabel: string;
    occasionLabel: string;
    qtyLabel: string;
    submitButton: string;
    errorMissing: string;
    receivedTitle: (name: string) => string;
    receivedBody: (qty: string, occasion: string) => string;
    done: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    announcement:
      'Free Shipping Above ₹599 | Orders Placed 1–2 Days in Advance · Call / WhatsApp: 8317627821',
    nav: {
      shopAll: 'Shop All',
      podis: 'Podis',
      ourStory: 'Our Story',
      pairingGuide: 'Pairing Guide',
      bulkGifting: 'Bulk & Gifting',
      cart: 'Cart',
      searchAria: 'Search pickles, podis, and snacks',
      switchLangAria: 'Switch language to Telugu',
      switchLangLabel: 'తెలుగు',
    },
    hero: {
      kickerLeft: 'Made in Small Batches',
      kickerRight: 'Freshly Prepared · 1–2 Days Advance Order',
      headline: 'Tradition in Every Tangy Spoonful',
      subheadline:
        '100% homemade Telugu pickles, aromatic spice podis, leafy herb chutneys, non-veg pickles, and crispy snacks—sun-cured and freshly prepared to order with zero preservatives.',
      ctaPrimary: 'Explore Full Menu',
      ctaSecondary: 'Build a Tasting Box',
      proof1: '47 Homemade Varieties',
      proof2: 'Cold-Pressed Oils Only',
      proof3: 'Freshly Prepared to Order',
      badgeTitle: '4.9★ Rated by 2,000+ Pickle Lovers',
      badgeSubtitle: 'Pickles · Podis · Leafy Chutneys · Non-Veg · Snacks',
    },
    trust: {
      pillars: [
        {
          title: '100% Homemade',
          description: 'Traditional Andhra & Telangana family recipes prepared in-house.',
        },
        {
          title: 'Zero Preservatives',
          description: 'No synthetic vinegar, citric acid, or artificial colours.',
        },
        {
          title: 'Cold-Pressed Oils',
          description: 'Pure wood-pressed gingelly and groundnut oils for authentic aroma.',
        },
        {
          title: 'Prepared Fresh to Order',
          description: 'Place orders 1–2 days in advance for peak homemade freshness.',
        },
      ],
    },
    shop: {
      kicker: 'Complete Homemade Kitchen Menu',
      heading: 'Pickles, Podis, Chutneys & More',
      showingCount: (visible, total) =>
        visible < total
          ? `Showing ${visible} of ${total} items`
          : `Showing ${total} ${total === 1 ? 'item' : 'items'}`,
      searchPlaceholder: 'Search mango, gongura, podi, prawns, బూంది...',
      pairingNoticePrefix: 'Showing varieties best paired with',
      clearPairing: 'Clear pairing',
      emptyTitle: 'No items match this filter',
      emptySubtitle: 'Try clearing the search or switching categories to view our full 47-item menu.',
      resetFilters: 'Show Full Menu',
      selectWeight: 'Select pack weight',
      addToCart: 'Add to Cart',
      addedToBag: 'Added to Bag',
      showAllButton: (remaining) => `View All Menu Items (+${remaining} more)`,
      showLessButton: 'Show Fewer Items',
      nonVegBadge: 'Non-Veg',
      freshOrderNote: 'Prepared fresh · 1–2 days advance order',
    },
    pairing: {
      kicker: 'Interactive Pairing Guide',
      heading: 'Best Paired With Your Everyday Meals',
      subtitle:
        'Tap any meal below to discover Druvika’s recommended pickles and podis and filter the menu instantly.',
      recommendedCount: (n) => `${n} recommended jars`,
      filteredLabel: 'Filtered ✓',
      matchLabel: 'Match →',
      chefLabel: 'Chef Druvika’s Recommendation',
      topPicklesFor: (meal) => `Top Picks for ${meal}`,
      viewFiltered: 'View filtered in menu',
      quickAdd: '+ Quick Add 250g',
    },
    story: {
      kicker: 'Our Story',
      heading: 'From Druvika’s Kitchen to Yours',
      body: 'What began as summer afternoon pickle-making sessions beside our grandmother’s sunlit verandah has grown into a dedicated small-batch kitchen keeping real Telugu flavours alive. Every pickle, podi, leafy chutney, and crispy snack is prepared fresh upon order—using hand-sorted produce, dry-roasted whole spices, and cold-pressed oils.',
      batchLabel: 'Made in Small Batches',
      batchStat: '1–2 Days',
      batchNote:
        'Orders are freshly prepared 1–2 days in advance so every jar arrives bursting with homemade aroma.',
      steps: [
        {
          number: '01.',
          title: 'Dawn-Sorted Ingredients',
          detail:
            'Farm-fresh mangoes, gongura, drumstick leaves, country chicken, and crisp herbs selected daily.',
        },
        {
          number: '02.',
          title: 'Hand-Pounded Masalas & Podis',
          detail:
            'Guntur chillies, sesame, roasted peanuts, curry leaves, and ajwain slow-roasted and stone-ground.',
        },
        {
          number: '03.',
          title: 'Sun-Cured & Freshly Packed',
          detail:
            'Never stored on warehouse shelves—packed hygienically in sealed glass jars and airtight pouches.',
        },
      ],
      ctaExplore: 'Browse All 47 Items',
      ctaGifting: 'Wedding & Festive Gifting',
    },
    reviews: {
      kicker: 'Loved Across Telugu Homes',
      heading: 'Words From 2,000+ Dining Tables',
      verifiedOrders: '2,140+ Verified Orders',
      verifiedBuyer: 'Verified Buyer',
    },
    footer: {
      clubKicker: 'Join the Spice Club · 10% Off Your First Order',
      clubHeading: 'First Dibs on Fresh Seasonal Pickles & Podis',
      clubBody:
        'Sign up for early access to fresh summer mango batches, winter specials, and an instant 10% welcome code.',
      emailPlaceholder: 'Enter your email address',
      getOffButton: 'Get 10% Off',
      welcomeTitle: 'Welcome to Druvika’s Spice Club!',
      welcomeDescPrefix: 'Use code',
      welcomeDescSuffix: 'at checkout for 10% off your first order.',
      applyCodeButton: 'Apply SPICE10 to Cart',
      brandDesc:
        'Homemade goodness and traditional taste—small-batch Telugu pickles, aromatic podis, leafy herb chutneys, non-veg pickles, and crispy snacks made with love.',
      madeIn: 'Freshly Prepared · Made with Love',
      quickLinksTitle: 'Quick Links',
      shippingTitle: 'Ordering & Quality',
      kitchenDeskTitle: 'Order Desk',
      advanceNotice: 'Orders must be placed 1–2 days in advance',
      shippingBullets: [
        'Orders must be placed 1–2 days in advance',
        'Free delivery above ₹599',
        'Leak-proof glass jars & airtight packs',
        'FSSAI Lic. No. 13624012000849',
      ],
      rights: 'Druvika’s Kitchen. All rights reserved.',
      bottomTagline: 'Homemade Goodness · Traditional Taste · Made with Love',
    },
    cart: {
      titleCart: 'Your Kitchen Bag',
      titleCheckout: 'Delivery Details',
      titleConfirmed: 'Order Confirmed',
      itemsSelected: (n) => `${n} ${n === 1 ? 'pack' : 'packs'} selected`,
      freeShippingUnlocked: 'You’ve unlocked Free Shipping!',
      addMoreForFree: (amount) => `Add ${amount} more for Free Shipping`,
      emptyTitle: 'Your kitchen bag is empty',
      emptySubtitle:
        'Explore our 47 homemade pickles, podis, chutneys, and snacks—or add a 100g Mini Tasting Jar below.',
      upsellHeader: '1-Click Mini Tasting Add-On',
      addedCheck: 'Added ✓',
      addUpsell: (price) => `+ Add ${price}`,
      promoLabel: 'Promo Code (try SPICE10)',
      apply: 'Apply',
      promoError: 'Try code SPICE10 for 10% off your order.',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      free: 'Free',
      total: 'Total',
      proceedCheckout: 'Proceed to Checkout',
      placeOrder: 'Place Order',
      advanceReminder: 'Freshly prepared to order — please allow 1–2 days before dispatch.',
      fullName: 'Full Name',
      mobileNumber: 'Mobile Number',
      pincode: 'PIN Code',
      deliveryAddress: 'Delivery Address',
      paymentMethod: 'Payment Method',
      upiCards: 'UPI / Cards',
      cod: 'Cash on Delivery',
      orderConfirmedTag: (id) => `Order #${id} Confirmed`,
      thankYou: (name) => `Thank you, ${name}!`,
      confirmedNote:
        'Your freshly prepared order is scheduled in our kitchen (1–2 days preparation). For quick updates, call or WhatsApp 8317627821.',
      itemsLabel: 'Items',
      paymentLabel: 'Payment',
      orderTotalLabel: 'Order Total',
      continueBrowsing: 'Continue Browsing',
    },
    tastingBox: {
      kicker: 'Pick Any 3 Jars (250g Each) · Save 15% + Free Shipping',
      heading: 'Build Your Tasting Box',
      selectedCount: (n) => `${n} of 3 jars selected`,
      youSave: (amount) => `You save ${amount}`,
      selectThree: 'Select 3 varieties',
      addBoxButton: 'Add Tasting Box to Cart',
    },
    searchModal: {
      placeholder: 'Search in English or తెలుగు (e.g. Gongura, Podi, Prawns, మామిడికాయ)...',
      noResults: (q) => `No items found for “${q}”`,
      tryHint: 'Try searching for Mango, Gongura, Curry Leaves Podi, Mutton, or Boondi.',
      add: 'Add',
    },
    bulkModal: {
      kicker: 'Custom Gift Hampers · Bulk Family & Event Orders',
      heading: 'Bulk & Festive Gifting',
      body: 'Planning wedding favours, festive hampers, or large family orders? Place bulk inquiries at least 3–5 days in advance or WhatsApp us on 8317627821.',
      nameLabel: 'Your Name',
      contactLabel: 'Phone or Email',
      occasionLabel: 'Occasion',
      qtyLabel: 'Estimated Quantity',
      submitButton: 'Request Custom Quote',
      errorMissing: 'Please enter your name and email or phone number.',
      receivedTitle: (name) => `Inquiry Received, ${name}!`,
      receivedBody: (qty, occasion) =>
        `Our kitchen team will reach out within 24 hours with custom pricing for ${qty} (${occasion}).`,
      done: 'Done',
    },
  },
  te: {
    announcement:
      '₹599 పై ఆర్డర్లకు ఉచిత డెలివరీ | ఆర్డర్లు 1–2 రోజులు ముందుగా ఇవ్వాలి · కాల్ / వాట్సాప్: 8317627821',
    nav: {
      shopAll: 'మెనూ',
      podis: 'పొడులు',
      ourStory: 'మా కథ',
      pairingGuide: 'జోడీ గైడ్',
      bulkGifting: 'బల్క్ & గిఫ్టింగ్',
      cart: 'కార్ట్',
      searchAria: 'పచ్చళ్ళు, పొడులు మరియు స్నాక్స్ వెతకండి',
      switchLangAria: 'Switch language to English',
      switchLangLabel: 'English',
    },
    hero: {
      kickerLeft: 'చిన్న బ్యాచ్‌లలో తయారీ',
      kickerRight: 'తాజాగా తయారీ · 1–2 రోజులు ముందుగా ఆర్డర్',
      headline: 'ప్రతి ముద్దలో అమ్మమ్మ చేతి సంప్రదాయ రుచి',
      subheadline:
        '100% ఇంట్లో తయారుచేసిన తెలుగు పచ్చళ్ళు, కమ్మని పొడులు, ఆకు కూరల పచ్చళ్ళు, నాన్-వెజ్ పచ్చళ్ళు మరియు కరకరలాడే స్నాక్స్—ఎలాంటి ప్రిజర్వేటివ్స్ లేకుండా తాజాగా మీ ఇంటికి.',
      ctaPrimary: 'పూర్తి మెనూ చూడండి',
      ctaSecondary: 'టేస్టింగ్ బాక్స్ ఎంచుకోండి',
      proof1: '47 ఇంట్లో తయారుచేసిన రకాలు',
      proof2: 'గానుగ నూనెలు మాత్రమే',
      proof3: 'ఆర్డర్‌పై తాజాగా తయారీ',
      badgeTitle: '4.9★ 2,000+ రుచి ప్రియుల ఆదరణ',
      badgeSubtitle: 'పచ్చళ్ళు · పొడులు · ఆకు కూరల పచ్చళ్ళు · నాన్-వెజ్ · స్నాక్స్',
    },
    trust: {
      pillars: [
        {
          title: '100% ఇంటి వంట',
          description: 'సంప్రదాయ తెలుగు కుటుంబ వంటకాల ప్రకారం ఇంట్లోనే తయారీ.',
        },
        {
          title: 'ప్రిజర్వేటివ్స్ లేవు',
          description: 'కృత్రిమ రంగులు, వెనిగర్ లేదా రసాయనాలు అస్సలు వాడము.',
        },
        {
          title: 'స్వచ్ఛమైన గానుగ నూనెలు',
          description: 'అసలైన రుచి కోసం స్వచ్ఛమైన నువ్వుల మరియు వేరుశెనగ నూనె.',
        },
        {
          title: 'ఆర్డర్‌పై తాజాగా తయారీ',
          description: 'తాజాదనం కోసం ఆర్డర్లు 1–2 రోజులు ముందుగా ఇవ్వండి.',
        },
      ],
    },
    shop: {
      kicker: 'సంపూర్ణ ఇంటి వంటకాల మెనూ',
      heading: 'పచ్చళ్ళు, పొడులు, ఆకు కూరలు & స్నాక్స్',
      showingCount: (visible, total) =>
        visible < total
          ? `${total} రకాలలో ${visible} చూపిస్తున్నాము`
          : `మొత్తం ${total} రకాలు`,
      searchPlaceholder: 'మామిడికాయ, గోంగూర, పొడి, రొయ్యలు, బూంది వెతకండి...',
      pairingNoticePrefix: 'వీటికి సరిపోయే ప్రత్యేక రకాలు:',
      clearPairing: 'ఫిల్టర్ తొలగించు',
      emptyTitle: 'ఈ శోధనకు రకాలు కనుగొనబడలేదు',
      emptySubtitle: 'మొత్తం 47 రకాలను చూడటానికి ఫిల్టర్ తొలగించండి.',
      resetFilters: 'పూర్తి మెనూ చూడండి',
      selectWeight: 'బరువు ఎంచుకోండి',
      addToCart: 'కార్ట్‌లో వేయండి',
      addedToBag: 'కార్ట్‌లో చేరింది',
      showAllButton: (remaining) => `అన్ని మెనూ రకాలు చూడండి (+${remaining} ఇంకా)`,
      showLessButton: 'తక్కువ రకాలు చూపించు',
      nonVegBadge: 'నాన్ వెజ్',
      freshOrderNote: 'తాజాగా తయారీ · 1–2 రోజులు ముందుగా ఆర్డర్',
    },
    pairing: {
      kicker: 'భోజన జోడీ గైడ్',
      heading: 'మీ రోజువారీ భోజనానికి సరైన జోడీ',
      subtitle:
        'క్రింది భోజనంపై క్లిక్ చేసి దానికి సరిపోయే పచ్చళ్ళు మరియు పొడులను వెంటనే చూడండి.',
      recommendedCount: (n) => `${n} సూచించిన రకాలు`,
      filteredLabel: 'ఎంచుకున్నారు ✓',
      matchLabel: 'చూడండి →',
      chefLabel: 'ద్రువిక కిచెన్ ప్రత్యేక సూచన',
      topPicklesFor: (meal) => `${meal} కోసం బెస్ట్ జోడీలు`,
      viewFiltered: 'మెనూలో ఫిల్టర్ చూడండి',
      quickAdd: '+ 250g వేయండి',
    },
    story: {
      kicker: 'మా కథ',
      heading: 'ద్రువిక కిచెన్ నుండి మీ భోజన బల్ల వరకు',
      body: 'అమ్మమ్మ ఇంట్లో ఎండాకాలం పచ్చళ్ళు పట్టే మధుర జ్ఞాపకాలతో మొదలైన మా ప్రయాణం, నేడు అసలైన తెలుగు రుచులను ప్రతి ఇంటికి చేర్చే చిన్న బ్యాచ్ కిచెన్‌గా ఎదిగింది. ప్రతి పచ్చడి, పొడి, ఆకు కూరల పచ్చడి మరియు స్నాక్స్—మీ ఆర్డర్ తర్వాతే తాజాగా, ప్రేమతో తయారుచేస్తాము.',
      batchLabel: 'ప్రేమతో చిన్న బ్యాచ్‌లలో',
      batchStat: '1–2 రోజులు',
      batchNote:
        'అసలైన తాజాదనం కోసం ప్రతి ఆర్డర్ 1–2 రోజులు ముందుగా స్వీకరించి తాజాగా తయారుచేస్తాము.',
      steps: [
        {
          number: '01.',
          title: 'తాజా నాణ్యమైన పదార్థాలు',
          detail:
            'ఉదయాన్నే ఏరిన తాజా మామిడికాయలు, గోంగూర, మునగాకు, నాటుకోడి మరియు తాజా కూరగాయలు.',
        },
        {
          number: '02.',
          title: 'ఇంట్లో దంచిన మసాలాలు & పొడులు',
          detail:
            'గుంటూరు మిర్చి, నువ్వులు, వేరుశెనగ, కరివేపాకు మరియు వాము దోరగా వేయించి పొడి చేస్తాము.',
        },
        {
          number: '03.',
          title: 'శుభ్రమైన ప్యాకింగ్',
          detail:
            'నిల్వ ఉంచకుండా, ఆర్డర్ చేసిన వెంటనే తాజాగా తయారు చేసి లీక్-ప్రూఫ్ జాడీలలో పంపుతాము.',
        },
      ],
      ctaExplore: 'అన్ని 47 రకాలు చూడండి',
      ctaGifting: 'పెళ్ళి & పండుగ గిఫ్టింగ్',
    },
    reviews: {
      kicker: 'తెలుగు కుటుంబాల ఆదరణ',
      heading: '2,000+ భోజన బల్లల నుండి మాటలు',
      verifiedOrders: '2,140+ ధృవీకరించిన ఆర్డర్లు',
      verifiedBuyer: 'ధృవీకరించిన కొనుగోలుదారు',
    },
    footer: {
      clubKicker: 'స్పైస్ క్లబ్‌లో చేరండి · మొదటి ఆర్డర్‌పై 10% తగ్గింపు',
      clubHeading: 'సీజనల్ పచ్చళ్ళు & తాజా బ్యాచ్‌ల వివరాలు ముందుగా పొందండి',
      clubBody:
        'తాజా మామిడికాయ పచ్చళ్ళు, పొడులు మరియు 10% తగ్గింపు కోడ్ కోసం ఇప్పుడే చేరండి.',
      emailPlaceholder: 'మీ ఇమెయిల్ నమోదు చేయండి',
      getOffButton: '10% తగ్గింపు పొందండి',
      welcomeTitle: 'ద్రువిక స్పైస్ క్లబ్‌కు స్వాగతం!',
      welcomeDescPrefix: 'మొదటి ఆర్డర్‌పై 10% తగ్గింపు కోసం కోడ్',
      welcomeDescSuffix: 'వాడండి.',
      applyCodeButton: 'SPICE10 కార్ట్‌లో వర్తించు',
      brandDesc:
        'ఇంటి వంట రుచి మరియు సంప్రదాయ నాణ్యత—తెలుగు పచ్చళ్ళు, పొడులు, ఆకు కూరల పచ్చళ్ళు, నాన్-వెజ్ పచ్చళ్ళు మరియు స్నాక్స్ ప్రేమతో తయారు చేయబడినవి.',
      madeIn: 'తాజాగా తయారు చేయబడినవి · ప్రేమతో చేసినవి',
      quickLinksTitle: 'త్వరిత లింకులు',
      shippingTitle: 'ఆర్డర్ & నాణ్యత',
      kitchenDeskTitle: 'ఆర్డర్ డెస్క్',
      advanceNotice: 'ఆర్డర్లు 1–2 రోజులు ముందుగా ఇవ్వాలి',
      shippingBullets: [
        'ఆర్డర్లు 1–2 రోజులు ముందుగా ఇవ్వాలి',
        '₹599 పై ఆర్డర్లకు ఉచిత డెలివరీ',
        'లీక్-ప్రూఫ్ జాడీలు & ఎయిర్-టైట్ ప్యాకింగ్',
        'FSSAI Lic. No. 13624012000849',
      ],
      rights: 'ద్రువిక కిచెన్. అన్ని హక్కులు ప్రత్యేకించబడినవి.',
      bottomTagline: 'ఇంటి వంట · సంప్రదాయ రుచి · ప్రేమతో తయారీ',
    },
    cart: {
      titleCart: 'మీ కిచెన్ బ్యాగ్',
      titleCheckout: 'డెలివరీ వివరాలు',
      titleConfirmed: 'ఆర్డర్ నిర్ధారించబడింది',
      itemsSelected: (n) => `${n} ప్యాక్‌లు ఎంచుకున్నారు`,
      freeShippingUnlocked: 'మీరు ఉచిత డెలివరీని పొందారు!',
      addMoreForFree: (amount) => `ఉచిత డెలివరీ కోసం ఇంకా ${amount} జత చేయండి`,
      emptyTitle: 'మీ బ్యాగ్ ఖాళీగా ఉంది',
      emptySubtitle:
        'మా 47 రకాల పచ్చళ్ళు, పొడులు మరియు స్నాక్స్ చూడండి—లేదా క్రింద ఉన్న 100g మినీ జార్ జత చేయండి.',
      upsellHeader: '1-క్లిక్ మినీ టేస్టింగ్ జార్',
      addedCheck: 'చేరింది ✓',
      addUpsell: (price) => `+ ${price} వేయండి`,
      promoLabel: 'ప్రోమో కోడ్ (SPICE10 ప్రయత్నించండి)',
      apply: 'వర్తించు',
      promoError: '10% తగ్గింపు కోసం SPICE10 కోడ్ నమోదు చేయండి.',
      subtotal: 'మొత్తం విలువ',
      shipping: 'డెలివరీ',
      free: 'ఉచితం',
      total: 'చెల్లించాల్సిన మొత్తం',
      proceedCheckout: 'చెక్అవుట్‌కు వెళ్ళండి',
      placeOrder: 'ఆర్డర్ ఖరారు చేయండి',
      advanceReminder: 'తాజాగా తయారీ — దయచేసి 1–2 రోజులు ముందుగా ఆర్డర్ చేయండి.',
      fullName: 'పూర్తి పేరు',
      mobileNumber: 'మొబైల్ నంబర్',
      pincode: 'పిన్ కోడ్',
      deliveryAddress: 'డెలివరీ చిరునామా',
      paymentMethod: 'చెల్లింపు విధానం',
      upiCards: 'UPI / కార్డులు',
      cod: 'క్యాష్ ఆన్ డెలివరీ',
      orderConfirmedTag: (id) => `ఆర్డర్ #${id} ఖరారైంది`,
      thankYou: (name) => `ధన్యవాదాలు, ${name}!`,
      confirmedNote:
        'మీ ఆర్డర్ మా కిచెన్‌లో తాజాగా తయారీకి షెడ్యూల్ చేయబడింది (1–2 రోజులు). వివరాల కోసం 8317627821 కు కాల్ లేదా వాట్సాప్ చేయండి.',
      itemsLabel: 'రకాలు',
      paymentLabel: 'చెల్లింపు',
      orderTotalLabel: 'మొత్తం',
      continueBrowsing: 'షాపింగ్ కొనసాగించండి',
    },
    tastingBox: {
      kicker: 'ఏవైనా 3 జార్లు ఎంచుకోండి (250g) · 15% తగ్గింపు + ఉచిత డెలివరీ',
      heading: 'మీ టేస్టింగ్ బాక్స్ తయారు చేయండి',
      selectedCount: (n) => `3 లో ${n} జార్లు ఎంచుకున్నారు`,
      youSave: (amount) => `మీకు ${amount} ఆదా`,
      selectThree: '3 రకాలు ఎంచుకోండి',
      addBoxButton: 'టేస్టింగ్ బాక్స్ కార్ట్‌లో వేయండి',
    },
    searchModal: {
      placeholder: 'తెలుగు లేదా ఇంగ్లీష్‌లో వెతకండి (ఉదా. గోంగూర, పొడి, రొయ్యలు, Mango)...',
      noResults: (q) => `“${q}” కోసం ఏమీ దొరకలేదు`,
      tryHint: 'మామిడికాయ, గోంగూర, కరివేపాకు పొడి, మటన్ లేదా బూంది వెతకండి.',
      add: 'వేయండి',
    },
    bulkModal: {
      kicker: 'ప్రత్యేక గిఫ్ట్ హ్యాంపర్లు · పెళ్ళి & పండుగ బల్క్ ఆర్డర్లు',
      heading: 'బల్క్ & పండుగ గిఫ్టింగ్',
      body: 'పెళ్ళి రిటర్న్ గిఫ్ట్‌లు, పండుగ హ్యాంపర్లు లేదా కుటుంబ బల్క్ ఆర్డర్ల కోసం కనీసం 3–5 రోజులు ముందుగా తెలియజేయండి లేదా 8317627821 కు వాట్సాప్ చేయండి.',
      nameLabel: 'మీ పేరు',
      contactLabel: 'ఫోన్ లేదా ఇమెయిల్',
      occasionLabel: 'సందర్భం',
      qtyLabel: 'అంచనా పరిమాణం',
      submitButton: 'ప్రత్యేక ధర అడగండి',
      errorMissing: 'దయచేసి మీ పేరు మరియు ఫోన్ లేదా ఇమెయిల్ నమోదు చేయండి.',
      receivedTitle: (name) => `మీ అభ్యర్థన అందింది, ${name}!`,
      receivedBody: (qty, occasion) =>
        `${qty} (${occasion}) కోసం ప్రత్యేక ధర వివరాలతో 24 గంటల్లో మా బృందం మిమ్మల్ని సంప్రదిస్తుంది.`,
      done: 'పూర్తయింది',
    },
  },
};
