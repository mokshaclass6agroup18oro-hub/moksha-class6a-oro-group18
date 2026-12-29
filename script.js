/* ==========================================================================
   Traditional Telangana Festivals Hub — Vanilla JavaScript Interactions
   No frameworks, no build tools, relative URLs only.
   Features:
   - Mobile navigation drawer toggle
   - Smooth fading accessible tab groups (Home, Archive, Dossier, Trivia, About)
   - Festivals archive filtering + saved reading list (localStorage)
   - Festival dossier modal with inner fading tabs
   - Interactive Trivia Quiz with fading transitions, scoring & review
   - Field notes flipper on trivia page
   - Image fallback resilience
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_SAVED_KEY = 'tgh_saved_festivals_v1';
  var STORAGE_BEST_SCORE_KEY = 'tgh_trivia_best_v1';

  var FESTIVAL_DOSSIERS = {
    bathukamma: {
      title: 'Bathukamma',
      kicker: 'Autumn Floral Festival',
      meta: 'Ashwayuja month (Sept–Oct) · Nine Days · All Telangana Districts',
      image: 'images/hero-bathukamma.jpg',
      imageAlt: 'Conical floral Bathukamma stacks glowing beside stone steps and oil lamps at dusk',
      overview: [
        'Bathukamma — literally meaning "Mother Goddess, come alive" — is the defining floral celebration of Telangana. Celebrated during the second half of the monsoon as lakes brim and meadows bloom, women and girls gather wild seasonal flowers such as tangedu, gunugu, banthi, and chamanti to arrange seven-tiered conical towers upon brass plates.',
        'At dusk each evening, neighbours meet near village ponds (cheruvus) or courtyards, placing the floral stacks in a ring and circling them while singing traditional folk verses passed down orally across generations. On Saddula Bathukamma, the ninth and final day, the flowers are gently released into water.'
      ],
      rituals: [
        'Morning foraging for seasonal blossoms including golden tangedu (Cassia auriculata) and soft silver gunugu.',
        'Layering flowers carefully around a flat brass plate (tambalam), topped by a small turmeric cone symbolising Gauri.',
        'Evening community singing and rhythmic clapping around the circle of Bathukammas under lantern light.',
        'Immersion (nimajjanam) in clean local tanks or ponds so the flowers return naturally to the water.'
      ],
      kitchen: [
        'Nine distinct offerings (naivedyam) are prepared across the nine days, beginning with Engili Pula Bathukamma.',
        'Saddula Bathukamma features five rice dishes: curd rice, tamarind rice, lemon rice, coconut rice, and sesame rice.',
        'Sweet malida — warm jaggery pounded with flattened wheat rotis and ghee — is shared after the songs conclude.',
        'Folk songs weave themes of sisterhood, harvest gratitude, rural seasons, and everyday family stories.'
      ],
      witness: [
        'Tank Bund and Necklace Road, Hyderabad — large evening gatherings with illuminated lakefront steps.',
        'Warangal Thousand Pillar Temple surroundings — traditional community circles beside historic granite tanks.',
        'Karimnagar and Nizamabad towns — intimate neighbourhood courtyards known for tall heirloom floral arrangements.',
        'Best time: late afternoon through dusk on Saddula Bathukamma (two days before Dasara).'
      ]
    },
    bonalu: {
      title: 'Bonalu',
      kicker: 'Monsoon Thanksgiving Festival',
      meta: 'Ashadam month (July–Aug) · Sundays · Hyderabad, Secunderabad & Telangana',
      image: 'images/bonalu.jpg',
      imageAlt: 'Turmeric-painted earthen bonam pot adorned with neem leaves, kumkum, and an oil lamp on temple stone',
      overview: [
        'Observed across the rainy month of Ashadam, Bonalu is Telangana’s heartfelt thanksgiving to the Mother Goddess Mahankali. Rooted in centuries-old civic traditions, families offer cooked rice sweetened with jaggery and milk inside freshly painted earthen or brass pots.',
        'Decorated with turmeric paste, crisp white lime patterns, vermilion kumkum, fresh neem sprigs, and a lit oil lamp balanced on top, each bonam pot is carried gracefully on the head to local shrines amid rhythmic drumbeats.'
      ],
      rituals: [
        'Painting new earthen pots with bright turmeric, lime dots, and red kumkum bands early on Sunday morning.',
        'Tying neem leaves around the pot rim and lighting a small earthen diya atop the covering lid.',
        'Accompanying processions featuring tall bamboo-and-paper Thottela offerings and rhythmic dappu drumming.',
        'Concluding the month with Rangam — a solemn morning oracle recitation followed by a joyful farewell procession.'
      ],
      kitchen: [
        'The sacred bonam itself is steamed rice cooked with jaggery, milk, and sometimes green gram.',
        'Neem leaves and turmeric water are kept at home thresholds to honour coolness and protection during monsoon.',
        'Afternoon family feasts welcome visiting relatives with spiced curries, garelu, and sweet sakinalu.'
      ],
      witness: [
        'Golconda Fort Jagadamba Temple — opens the Ashadam Bonalu calendar on the first Sunday.',
        'Ujjaini Mahakali Temple, Secunderabad — renowned for historic Lashkar Bonalu processions.',
        'Akkanna Madanna and Lal Darwaza temples in Old City Hyderabad — grand concluding Sundays.'
      ]
    },
    sammakka: {
      title: 'Sammakka-Saralamma Jatara',
      kicker: 'Biennial Tribal Pilgrimage',
      meta: 'Magha Purnima (Feb, even years) · Four Days · Medaram, Mulugu District',
      image: 'images/sammakka-jatara.jpg',
      imageAlt: 'Sacred forest clearing with hanging brass bells, marigold garlands, jaggery offerings, and earthen lamps',
      overview: [
        'Held deep inside the Eturnagaram forest sanctuary at Medaram, the Sammakka-Saralamma Jatara is among the largest tribal congregations in the world. It honours a mother and daughter remembered in Koya oral tradition for standing up courageously against unjust taxation in the Kakatiya era.',
        'Unlike monumental stone temples, the pilgrimage takes place beneath tall teak and bamboo trees at sacred open-air platforms called gaddelu. Millions travel across red-earth trails to offer quiet gratitude and return to the forest canopy.'
      ],
      rituals: [
        'Ceremonial arrival of Saralamma from Kannepalli and Sammakka from Chilukalagutta on consecutive days.',
        'Holy dip in the Jampanna Vagu stream before approaching the central forest platforms.',
        'Offering bangaram — golden-hued jaggery equal in weight to the pilgrim’s vow or gratitude.',
        'Tying red and saffron cotton threads to ancient trees alongside suspended brass bells.'
      ],
      kitchen: [
        'Jaggery (called bangaram, meaning gold) is the signature offering shared warmly between families.',
        'Pilgrims camp in forest clearings cooking simple communal meals over wood embers.',
        'Turmeric, vermilion, coconuts, and woven cotton cloth accompany the forest vows.'
      ],
      witness: [
        'Medaram village, Mulugu district — roughly 100 km northeast of Warangal.',
        'Takes place once every two years during the full moon of the Magha month.',
        'Early morning hours offer the calmest atmosphere under the filtered forest light.'
      ]
    },
    ugadi: {
      title: 'Ugadi',
      kicker: 'Deccan New Year',
      meta: 'Chaitra Shuddha Padyami (March–April) · Single Day · Statewide',
      image: 'images/ugadi.jpg',
      imageAlt: 'Hammered brass bowl of Ugadi Pachadi surrounded by neem blossoms, raw mango, jaggery, and tamarind on ikat cloth',
      overview: [
        'Ugadi heralds the turn of the traditional lunisolar calendar as spring warmth touches the Deccan plateau. Homes are swept clean, doorways draped with glistening green mango-leaf toranams, and courtyards drawn with crisp geometric rice-flour muggulu.',
        'At the centre of the morning lies Ugadi Pachadi — a poetic dish uniting six flavours to remind every generation that a new year holds joy, surprise, bitterness, sharpness, warmth, and tang in equal measure.'
      ],
      rituals: [
        'Morning oil bath (abhyangana snanam) followed by dressing in crisp new cotton or handloom garments.',
        'Hanging fresh mango leaves (mamidi thoranam) above front thresholds to welcome prosperity.',
        'Sharing a spoonful of six-taste Ugadi Pachadi before breakfast with elders and children.',
        'Evening Panchanga Sravanam — public reading of the new year’s seasonal almanac and rainfall forecast.'
      ],
      kitchen: [
        'Six flavours of Ugadi Pachadi: sweet jaggery, bitter neem blossoms, tangy tamarind, tart raw mango, salty pinch, and spicy chilli.',
        'Bobbatlu (bakshalu) — soft griddle-cooked flatbreads stuffed with sweet chana dal and jaggery, brushed with ghee.',
        'Pulihora (tamarind rice) garnished with toasted peanuts, curry leaves, and mustard seeds.'
      ],
      witness: [
        'Celebrated intimately in homes across every Telangana district.',
        'Traditional temple courtyards and town halls host evening Panchanga Sravanam readings.',
        'Historic weaving towns such as Pochampally come alive with new handloom releases ahead of the day.'
      ]
    },
    dasara: {
      title: 'Dasara & Alai Balai',
      kicker: 'Civic Harmony & Autumn Light',
      meta: 'Ashwayuja Dashami (Sept–Oct) · Ten Days · Statewide',
      image: 'images/alai-balai.jpg',
      imageAlt: 'Twilight Telangana courtyard with intricate white rice-flour muggulu, marigolds, and flickering clay diyas',
      overview: [
        'Arriving immediately after Saddula Bathukamma, Dasara in Telangana blends reverence for nature with enduring civic warmth. Families gather at dusk around the sacred jammichettu (Prosopis cineraria) tree, exchanging its small leaves as "gold" while offering greetings of mutual respect.',
        'Unique to Telangana is the spirit of Alai Balai — an affectionate embrace shared between neighbours, friends, and elders regardless of background, celebrating community bonds across towns and villages.'
      ],
      rituals: [
        'Placing fresh marigold garlands and lamps along veranda steps and courtyards.',
        'Evening jammi leaf exchange where younger family members seek blessings from elders.',
        'Sharing warm hugs known as Alai Balai across streets, parks, and community halls.',
        'Clean geometric muggulu patterns traced at doorways with rice flour and flower petals.'
      ],
      kitchen: [
        'Garelu (savoury lentil fritters) served with spiced curries for visiting relatives.',
        'Appalu and ariselu prepared with rice flour, jaggery, sesame, and fragrant cardamom.',
        'Traditional hospitality trays filled with roasted snacks, fruits, and sweet payasam.'
      ],
      witness: [
        'Village squares across Karimnagar, Nalgonda, and Warangal preserve the classic evening jammi ceremony.',
        'Public Alai Balai cultural gatherings in Hyderabad feature folk music, poetry, and regional cuisine.',
        'Courtyard neighbourhoods glow vividly with rice-flour muggulu and earthen lamps.'
      ]
    },
    deepavali: {
      title: 'Deepavali & Nagula Chavithi',
      kicker: 'Lamps & Autumn Gratitude',
      meta: 'Kartika month (Oct–Nov) · Five Days · Statewide',
      svgKey: 'diya',
      artCaption: 'Fig. 6 — Clay oil lamp (diya) motif drawn after rural courtyard arrangements',
      overview: [
        'As cooler autumn evenings settle over the Deccan, rows of handmade terracotta diyas (pramidalu) outline rooftops, thresholds, and granite steps across Telangana. Deepavali arrives at the close of the monsoon harvest, celebrating clarity, warmth, and togetherness.',
        'Shortly afterward in the same Kartika month, families also observe Nagula Chavithi — rising early to light sesame-oil lamps, honouring rural ecology, soil fertility, and ancestral harmony.'
      ],
      rituals: [
        'Soaking new earthen clay lamps in water before drying and filling them with sesame or castor oil.',
        'Arranging geometric lamp lines alongside marigold petals along entrances and compound walls.',
        'Evening Lakshmi puja led by lamps rather than harsh overhead lighting.',
        'Quiet early-morning visits on Nagula Chavithi with simple milk and sesame offerings.'
      ],
      kitchen: [
        'Chimmili — hand-rolled balls of roasted black or white sesame pounded with jaggery.',
        'Chalividi — uncooked sweet rice flour dough blended gently with jaggery and cardamom.',
        'Boorelu and crisp savoury murukulu shared warmly in tin boxes among neighbours.'
      ],
      witness: [
        'Old neighbourhoods in Hyderabad, Warangal, and Khammam shine with terraced earthen lamps.',
        'Local potters’ markets brim with hand-thrown clay pramidalu in the week before the festival.',
        'Best experienced walking through quiet residential lanes at blue hour.'
      ]
    },
    sankranti: {
      title: 'Sankranti & Bhogi',
      kicker: 'Winter Harvest & Skies',
      meta: 'January 13–16 · Three Days · Rural & Urban Telangana',
      svgKey: 'kite',
      artCaption: 'Fig. 7 — Harvest kite and sugarcane geometric emblem',
      overview: [
        'Marking the sun’s northward journey and the abundance of winter crops, Sankranti unfolds over three unhurried days: Bhogi, Makara Sankranti, and Kanuma. Dawn begins with small crackling Bhogi bonfires, followed by crisp blue skies speckled with diamond paper kites.',
        'In Telangana villages, Sankranti is especially cherished as the season when married daughters and grandchildren return home, turning courtyards into lively spaces of song, muggulu competitions, and freshly cooked sweets.'
      ],
      rituals: [
        'Lighting early-morning Bhogi bonfires as winter dew hangs over courtyards.',
        'Drawing expansive dotted muggulu enriched with gobbemma floral tufts.',
        'Flying hand-tied paper kites from rooftops across breezy January afternoons.',
        'Honouring farm cattle and agricultural tools on Kanuma with garlands and turmeric marks.'
      ],
      kitchen: [
        'Sakinalu — Telangana’s iconic crisp spiral snack made from raw rice flour, white sesame, and carom seeds.',
        'Garijalu — crescent pastries stuffed with toasted dry coconut, jaggery, and roasted semolina.',
        'Paramannam — creamy harvest rice pudding simmered in fresh milk and dark jaggery.'
      ],
      witness: [
        'Hyderabad rooftops fill with kites during the International Kite Festival and neighbourhood gatherings.',
        'Karimnagar and Nalgonda villages showcase extraordinary multi-metre rice-flour muggulu.',
        'Rural kitchens begin rolling sakinalu circles weeks ahead of mid-January.'
      ]
    },
    peerla: {
      title: 'Peerla Panduga & Sadar',
      kicker: 'Plural Heritage & Folk Processions',
      meta: 'Muharram & Post-Deepavali · Regional Cycles · Deccan Districts',
      svgKey: 'arch',
      artCaption: 'Fig. 8 — Deccan scalloped arch motif inspired by shared community courtyards',
      overview: [
        'Telangana’s cultural calendar stands out for its shared civic traditions. During Peerla Panduga (Muharram), rural and urban communities across districts gather side by side around brass alams, reciting Telugu folk verses called marthiyalu and lighting incense together.',
        'Similarly, Sadar — celebrated in Hyderabad right after Deepavali — fills lively evening lanes with decorated buffaloes adorned in marigold garlands, bells, and painted horns, honouring agrarian heritage in the heart of the city.'
      ],
      rituals: [
        'Decorating shared community courtyards (ashurkhana) with jasmine strings and brass standards during Peerla Panduga.',
        'Evening community singing of Telugu-Urdu syncretic verses praising patience and kindness.',
        'Preparing colourful floral garlands and turmeric paste for Sadar evening parades in Hyderabad.',
        'Distributing sweet sharbat and cooked offerings openly to every passer-by.'
      ],
      kitchen: [
        'Sweet spiced milk sharbat infused with cardamom, almonds, and rose petals.',
        'Maleeda and sweet rice prepared generously in large copper vessels for community sharing.',
        'Seasonal harvest snacks exchanged between neighbouring households.'
      ],
      witness: [
        'Old City Hyderabad, Warangal, and Nalgonda preserve centuries-old Peerla Panduga folk verses.',
        'Narayanaguda and Kachiguda avenues host Hyderabad’s vibrant annual Sadar evening parade.',
        'Both traditions highlight Telangana’s deep spirit of shared neighbourhood hospitality.'
      ]
    }
  };

  var TRIVIA_BANK = [
    {
      deck: 'bathukamma',
      topic: 'Bathukamma & Flora',
      q: 'Which golden wildflower is officially honoured as the state flower of Telangana and forms the core layer of Bathukamma?',
      options: ['Tangedu (Cassia auriculata)', 'Sunflower', 'Lotus', 'Chrysanthemum'],
      answer: 0,
      note: 'Tangedu blossoms carpet Telangana’s Deccan meadows each September and give Bathukamma its unmistakable golden warmth.'
    },
    {
      deck: 'bathukamma',
      topic: 'Bathukamma & Flora',
      q: 'What is the name of the ninth and culminating day of the Bathukamma festival?',
      options: ['Engili Pula Bathukamma', 'Saddula Bathukamma', 'Vepa Bathukamma', 'Chitra Bathukamma'],
      answer: 1,
      note: 'Saddula Bathukamma takes its name from saddi (five traditional rice offerings) prepared to bid farewell to the floral goddess.'
    },
    {
      deck: 'bathukamma',
      topic: 'Bathukamma & Flora',
      q: 'Upon what kind of vessel are Bathukamma flower layers traditionally stacked?',
      options: ['A woven bamboo basket', 'A carved teak tray', 'A wide flat brass plate (tambalam)', 'A glass platter'],
      answer: 2,
      note: 'Families build concentric flower rings on a flat brass or copper plate called a tambalam, crowning it with a tiny turmeric cone.'
    },
    {
      deck: 'bathukamma',
      topic: 'Bathukamma & Flora',
      q: 'Which soft, papery ivory-and-pink flower is commonly dyed gently to accent Bathukamma layers?',
      options: ['Jasmine', 'Gunugu (Celosia)', 'Hibiscus', 'Bougainvillea'],
      answer: 1,
      note: 'Feathery gunugu plumes hold natural and mild vegetable colours cleanly, framing the denser yellow marigolds and tangedu.'
    },
    {
      deck: 'bathukamma',
      topic: 'Bathukamma & Flora',
      q: 'How is Bathukamma respectfully concluded at dusk beside local lakes (cheruvus)?',
      options: ['Hung above doorways', 'Dried for next year', 'Gently floated into the water', 'Placed under tamarind trees'],
      answer: 2,
      note: 'Immersion (nimajjanam) returns the seasonal wildflowers back to the village pond after women sing circling folk verses.'
    },
    {
      deck: 'bonalu',
      topic: 'Bonalu & History',
      q: 'During which traditional lunar month is Telangana’s Bonalu festival celebrated?',
      options: ['Ashadam (July–August)', 'Chaitram (March–April)', 'Magham (January–February)', 'Kartikam (October–November)'],
      answer: 0,
      note: 'Bonalu unfolds every Sunday during the rainy Ashadam month, honouring the Mother Goddess Mahankali.'
    },
    {
      deck: 'bonalu',
      topic: 'Bonalu & History',
      q: 'Which historic temple hosts the opening Sunday celebrations of Ashadam Bonalu in Hyderabad?',
      options: ['Thousand Pillar Temple', 'Jagadamba Temple, Golconda Fort', 'Yadadri Shrine', 'Basara Saraswati Temple'],
      answer: 1,
      note: 'The seasonal Bonalu calendar begins atop historic Golconda Fort before moving to Secunderabad and Old City temples.'
    },
    {
      deck: 'bonalu',
      topic: 'Bonalu & History',
      q: 'What does the word "Bonam" mean in Telugu?',
      options: ['Flower Garland', 'Sacred Lamp', 'Meal or Offering', 'Monsoon Rain'],
      answer: 2,
      note: 'Derived from bhojanam, bonam refers to cooked rice sweetened with jaggery and milk offered inside a decorated pot.'
    },
    {
      deck: 'bonalu',
      topic: 'Bonalu & History',
      q: 'Which fresh green leaves are tied around the rim of a Bonalu pot for coolness and protection?',
      options: ['Banana leaves', 'Neem leaves', 'Teak leaves', 'Banyan leaves'],
      answer: 1,
      note: 'Fragrant neem sprigs (vepa) sit atop the turmeric-painted earthen pot beside a flickering clay oil lamp.'
    },
    {
      deck: 'bonalu',
      topic: 'Bonalu & History',
      q: 'What colourful bamboo-and-paper structures are carried in Bonalu processions as votive offerings?',
      options: ['Toranams', 'Thottelas', 'Pramidalu', 'Gobbemmas'],
      answer: 1,
      note: 'Skilled artisans assemble tall, intricate Thottela frames from split bamboo and coloured tissue paper for the parade.'
    },
    {
      deck: 'jataras',
      topic: 'Jataras & Harvest',
      q: 'How often is the grand Sammakka-Saralamma Jatara held at Medaram?',
      options: ['Every year', 'Once every two years', 'Once every four years', 'Twice every year'],
      answer: 1,
      note: 'Medaram welcomes pilgrims biennially during the full moon of Magham (usually February in even-numbered years).'
    },
    {
      deck: 'jataras',
      topic: 'Jataras & Harvest',
      q: 'In Medaram Jatara tradition, what everyday sweet is lovingly called "bangaram" (gold)?',
      options: ['Sugar candy', 'Honey', 'Jaggery', 'Coconut'],
      answer: 2,
      note: 'Pilgrims offer mounds of golden jaggery (bangaram), often equal in weight to a fulfilled vow or prayer.'
    },
    {
      deck: 'jataras',
      topic: 'Jataras & Harvest',
      q: 'Which iconic spiral-shaped Telangana rice snack is traditionally prepared in large batches for Sankranti?',
      options: ['Sakinalu', 'Bobbatlu', 'Pulihora', 'Pongal'],
      answer: 0,
      note: 'Crisp concentric sakinalu made from raw rice flour, white sesame, and carom seeds are a cherished winter harvest treat.'
    },
    {
      deck: 'jataras',
      topic: 'Jataras & Harvest',
      q: 'How many distinct tastes are blended together inside traditional Ugadi Pachadi?',
      options: ['Three', 'Four', 'Five', 'Six'],
      answer: 3,
      note: 'Sweet, bitter, sour, tart, salty, and spicy flavours reflect the varied experiences anticipated in a new year.'
    },
    {
      deck: 'jataras',
      topic: 'Jataras & Harvest',
      q: 'On Dasara evening in Telangana, leaves of which tree are warmly exchanged as a symbol of gold?',
      options: ['Mango tree', 'Neem tree', 'Jammi tree (Jammichettu)', 'Tamarind tree'],
      answer: 2,
      note: 'Exchanging small jammichettu leaves accompanied by Alai Balai embraces marks enduring civic friendship.'
    }
  ];

  var FIELD_NOTES = [
    {
      q: 'Why do Bathukamma songs rarely rely on written books?',
      a: 'For generations, grandmothers and young women taught verses orally while sitting together arranging petals. Singing in circles keeps local dialects, rhymes, and seasonal memory alive.'
    },
    {
      q: 'Why is the oil lamp balanced on top of a Bonalu pot?',
      a: 'Carrying a steady flame on the head symbolises focus, devotion, and gratitude — illuminating the morning walk from home kitchen to shrine.'
    },
    {
      q: 'What distinguishes Medaram from stone-built pilgrimage sites?',
      a: 'There are no towering gopurams or marble halls at Medaram. Worship takes place directly under tall teak trees at earthen platforms, keeping forest ecology central to the tradition.'
    },
    {
      q: 'Why are rice-flour muggulu drawn at thresholds every winter dawn?',
      a: 'Besides framing the doorway with mathematical symmetry, uncooked rice flour naturally feeds tiny ants and sparrows during the cool morning hours.'
    }
  ];

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var menu = document.querySelector('[data-mobile-menu]');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Image Fallback Handler (Zero-Broken-Image Resilience)
     ------------------------------------------------------------------------ */
  function initImageFallbacks() {
    var imgs = document.querySelectorAll('.photo-frame img');
    imgs.forEach(function (img) {
      function markBroken() {
        var frame = img.closest('.photo-frame');
        if (frame) frame.classList.add('is-broken');
      }
      if (img.complete && img.naturalWidth === 0) {
        markBroken();
      }
      img.addEventListener('error', markBroken);
    });
  }

  /* ------------------------------------------------------------------------
     3. Reusable Smooth-Fade Accessible Tabs
     ------------------------------------------------------------------------ */
  function activateTab(tablist, nextTab, opts) {
    var options = opts || {};
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var groupRoot = tablist.closest('[data-tab-group]') || document;
    var panels = Array.prototype.slice.call(
      groupRoot.querySelectorAll('[data-tab-panel="' + tablist.getAttribute('data-tablist') + '"]')
    );

    if (!nextTab) return;
    var targetId = nextTab.getAttribute('aria-controls');
    var currentVisible = panels.find(function (p) {
      return !p.hidden;
    });
    var nextPanel = document.getElementById(targetId);

    tabs.forEach(function (t) {
      var active = t === nextTab;
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
    });

    if (options.focus) nextTab.focus();
    if (!nextPanel || currentVisible === nextPanel) return;

    var delay = prefersReducedMotion() ? 0 : 180;

    if (currentVisible) {
      currentVisible.classList.remove('is-visible');
      window.setTimeout(function () {
        currentVisible.hidden = true;
        nextPanel.hidden = false;
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            nextPanel.classList.add('is-visible');
          });
        });
      }, delay);
    } else {
      nextPanel.hidden = false;
      window.requestAnimationFrame(function () {
        nextPanel.classList.add('is-visible');
      });
    }
  }

  function initTabGroups() {
    var tablists = document.querySelectorAll('[data-tablist]');
    tablists.forEach(function (tablist) {
      var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
      if (!tabs.length) return;

      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () {
          activateTab(tablist, tab);
        });

        tab.addEventListener('keydown', function (event) {
          var nextIdx = null;
          if (event.key === 'ArrowRight') nextIdx = (index + 1) % tabs.length;
          if (event.key === 'ArrowLeft') nextIdx = (index - 1 + tabs.length) % tabs.length;
          if (event.key === 'Home') nextIdx = 0;
          if (event.key === 'End') nextIdx = tabs.length - 1;
          if (nextIdx !== null) {
            event.preventDefault();
            activateTab(tablist, tabs[nextIdx], { focus: true });
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Festivals Archive: Smooth Filter Tabs + Saved List + Dossier Modal
     ------------------------------------------------------------------------ */
  function readSaved() {
    try {
      var raw = window.localStorage.getItem(STORAGE_SAVED_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function writeSaved(list) {
    try {
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(list));
    } catch (_err) {
      /* Ignore storage quota issues */
    }
  }

  function renderSvgEmblem(key) {
    if (key === 'diya') {
      return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
        '<path d="M32 10c4 7 7 10 7 16a7 7 0 1 1-14 0c0-6 3-9 7-16Z" fill="currentColor" fill-opacity="0.16"/>' +
        '<path d="M10 38h44c-2 10-11 16-22 16s-20-6-22-16Z"/>' +
        '<path d="M16 44h32"/>' +
        '</svg>';
    }
    if (key === 'kite') {
      return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
        '<polygon points="32,8 52,28 32,48 12,28" fill="currentColor" fill-opacity="0.12"/>' +
        '<line x1="32" y1="8" x2="32" y2="48"/>' +
        '<path d="M12 28c12-6 28-6 40 0"/>' +
        '<polygon points="32,48 25,58 39,58"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<path d="M12 52V28c0-9 11-12 20-20 9 8 20 11 20 20v24" fill="currentColor" fill-opacity="0.1"/>' +
      '<path d="M20 52V32c0-6 6-9 12-15 6 6 12 9 12 15v20"/>' +
      '<line x1="8" y1="52" x2="56" y2="52"/>' +
      '</svg>';
  }

  function initFestivalsArchive() {
    var grid = document.querySelector('[data-archive-grid]');
    if (!grid) return;

    var filterTabs = Array.prototype.slice.call(document.querySelectorAll('[data-filter-tab]'));
    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-festival-card]'));
    var emptyState = document.querySelector('[data-archive-empty]');
    var savedCountEl = document.querySelector('[data-saved-count]');
    var showSavedBtn = document.querySelector('[data-show-saved]');
    var savedList = readSaved();
    var currentFilter = 'all';

    function updateSavedUI() {
      if (savedCountEl) {
        savedCountEl.textContent = savedList.length + ' saved';
      }
      if (showSavedBtn) {
        showSavedBtn.textContent = currentFilter === 'saved' ? 'Show all' : 'View saved';
        showSavedBtn.hidden = savedList.length === 0 && currentFilter !== 'saved';
      }
      cards.forEach(function (card) {
        var id = card.getAttribute('data-festival-id');
        var btn = card.querySelector('[data-save-id]');
        if (!btn) return;
        var saved = savedList.indexOf(id) !== -1;
        btn.setAttribute('aria-pressed', String(saved));
        btn.textContent = saved ? 'Saved in list' : 'Save to list';
      });
    }

    function applyFilter(filterKey, skipFade) {
      currentFilter = filterKey;
      filterTabs.forEach(function (tab) {
        var active = tab.getAttribute('data-filter-tab') === filterKey;
        tab.setAttribute('aria-selected', String(active));
        tab.setAttribute('tabindex', active ? '0' : '-1');
      });

      var doUpdate = function () {
        var visibleCount = 0;
        cards.forEach(function (card) {
          var id = card.getAttribute('data-festival-id');
          var cat = card.getAttribute('data-category');
          var match =
            filterKey === 'all' ||
            (filterKey === 'saved' ? savedList.indexOf(id) !== -1 : cat === filterKey);
          card.hidden = !match;
          if (match) visibleCount++;
        });
        if (emptyState) emptyState.hidden = visibleCount > 0;
        updateSavedUI();
      };

      if (skipFade || prefersReducedMotion()) {
        doUpdate();
        return;
      }

      grid.classList.add('is-fading');
      window.setTimeout(function () {
        doUpdate();
        window.requestAnimationFrame(function () {
          grid.classList.remove('is-fading');
        });
      }, 170);
    }

    filterTabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        applyFilter(tab.getAttribute('data-filter-tab'), false);
      });
      tab.addEventListener('keydown', function (event) {
        var nextIdx = null;
        if (event.key === 'ArrowRight') nextIdx = (index + 1) % filterTabs.length;
        if (event.key === 'ArrowLeft') nextIdx = (index - 1 + filterTabs.length) % filterTabs.length;
        if (nextIdx !== null) {
          event.preventDefault();
          var target = filterTabs[nextIdx];
          target.focus();
          applyFilter(target.getAttribute('data-filter-tab'), false);
        }
      });
    });

    if (showSavedBtn) {
      showSavedBtn.addEventListener('click', function () {
        applyFilter(currentFilter === 'saved' ? 'all' : 'saved', false);
      });
    }

    grid.addEventListener('click', function (event) {
      var saveBtn = event.target.closest('[data-save-id]');
      if (saveBtn) {
        var id = saveBtn.getAttribute('data-save-id');
        var idx = savedList.indexOf(id);
        if (idx === -1) {
          savedList.push(id);
        } else {
          savedList.splice(idx, 1);
        }
        writeSaved(savedList);
        if (currentFilter === 'saved') {
          applyFilter('saved', false);
        } else {
          updateSavedUI();
        }
        return;
      }

      var openBtn = event.target.closest('[data-open-dossier]');
      if (openBtn) {
        openDossier(openBtn.getAttribute('data-open-dossier'), openBtn);
      }
    });

    /* Dossier Modal Wiring */
    var backdrop = document.querySelector('[data-dossier-backdrop]');
    var closeBtn = document.querySelector('[data-dossier-close]');
    var lastTrigger = null;

    function fillList(el, items) {
      el.innerHTML = '';
      items.forEach(function (text) {
        var li = document.createElement('li');
        li.textContent = text;
        el.appendChild(li);
      });
    }

    function openDossier(id, triggerEl) {
      var data = FESTIVAL_DOSSIERS[id];
      if (!data || !backdrop) return;
      lastTrigger = triggerEl || null;

      backdrop.querySelector('[data-dossier-kicker]').textContent = data.kicker;
      backdrop.querySelector('[data-dossier-title]').textContent = data.title;
      backdrop.querySelector('[data-dossier-meta]').textContent = data.meta;

      var mediaWrap = backdrop.querySelector('[data-dossier-media]');
      mediaWrap.innerHTML = '';
      if (data.image) {
        var img = document.createElement('img');
        img.src = data.image;
        img.alt = data.imageAlt;
        img.className = 'dossier-hero-img';
        mediaWrap.appendChild(img);
      } else {
        var emblemBox = document.createElement('div');
        emblemBox.className = 'archive-card__art';
        emblemBox.style.aspectRatio = '16 / 7';
        emblemBox.style.marginBottom = '1.25rem';
        emblemBox.innerHTML =
          renderSvgEmblem(data.svgKey) +
          '<span class="archive-card__art-caption">' +
          data.artCaption +
          '</span>';
        mediaWrap.appendChild(emblemBox);
      }

      var overviewWrap = backdrop.querySelector('[data-dossier-overview]');
      overviewWrap.innerHTML = '';
      data.overview.forEach(function (para, i) {
        var p = document.createElement('p');
        p.className = i === 0 ? 'prose drop-cap' : 'prose';
        p.textContent = para;
        overviewWrap.appendChild(p);
      });

      fillList(backdrop.querySelector('[data-dossier-rituals]'), data.rituals);
      fillList(backdrop.querySelector('[data-dossier-kitchen]'), data.kitchen);
      fillList(backdrop.querySelector('[data-dossier-witness]'), data.witness);

      var modalSaveBtn = backdrop.querySelector('[data-dossier-save]');
      function syncModalSave() {
        var isSaved = savedList.indexOf(id) !== -1;
        modalSaveBtn.setAttribute('aria-pressed', String(isSaved));
        modalSaveBtn.textContent = isSaved ? 'Saved in reading list' : 'Save to reading list';
      }
      syncModalSave();
      modalSaveBtn.onclick = function () {
        var i = savedList.indexOf(id);
        if (i === -1) savedList.push(id);
        else savedList.splice(i, 1);
        writeSaved(savedList);
        syncModalSave();
        updateSavedUI();
      };

      /* Reset dossier inner tab to Overview cleanly */
      var innerTablist = backdrop.querySelector('[data-tablist="dossier"]');
      var firstTab = innerTablist ? innerTablist.querySelector('[role="tab"]') : null;
      if (innerTablist && firstTab) {
        var innerPanels = backdrop.querySelectorAll('[data-tab-panel="dossier"]');
        innerPanels.forEach(function (p, idx) {
          p.hidden = idx !== 0;
          if (idx === 0) p.classList.add('is-visible');
          else p.classList.remove('is-visible');
        });
        innerTablist.querySelectorAll('[role="tab"]').forEach(function (t, idx) {
          t.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
          t.setAttribute('tabindex', idx === 0 ? '0' : '-1');
        });
      }

      backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeDossier() {
      if (!backdrop || !backdrop.classList.contains('is-open')) return;
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    }

    if (closeBtn) closeBtn.addEventListener('click', closeDossier);
    if (backdrop) {
      backdrop.addEventListener('click', function (event) {
        if (event.target === backdrop) closeDossier();
      });
    }
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeDossier();
    });

    /* Check URL hash to open a specific festival directly from Home page */
    var hash = window.location.hash.replace('#', '');
    if (hash && FESTIVAL_DOSSIERS[hash]) {
      window.setTimeout(function () {
        openDossier(hash, null);
      }, 150);
    }

    updateSavedUI();
  }

  /* ------------------------------------------------------------------------
     5. Trivia Quiz Salon (Smooth Fading Deck Tabs + Quiz Progression)
     ------------------------------------------------------------------------ */
  function readBestScore() {
    try {
      var val = parseInt(window.localStorage.getItem(STORAGE_BEST_SCORE_KEY) || '0', 10);
      return Number.isFinite(val) ? val : 0;
    } catch (_err) {
      return 0;
    }
  }

  function writeBestScore(pct) {
    try {
      if (pct > readBestScore()) {
        window.localStorage.setItem(STORAGE_BEST_SCORE_KEY, String(pct));
      }
    } catch (_err) {
      /* Ignore storage error */
    }
  }

  function initTriviaSalon() {
    var quizCard = document.querySelector('[data-quiz-app]');
    if (!quizCard) return;

    var deckTabs = Array.prototype.slice.call(document.querySelectorAll('[data-deck-tab]'));
    var stage = quizCard.querySelector('[data-quiz-stage]');
    var progressFill = quizCard.querySelector('[data-quiz-progress]');
    var counterEl = quizCard.querySelector('[data-quiz-counter]');
    var topicEl = quizCard.querySelector('[data-quiz-topic]');
    var liveScoreEl = document.querySelector('[data-ledger-score]');
    var bestScoreEl = document.querySelector('[data-ledger-best]');
    var deckNameEl = document.querySelector('[data-ledger-deck]');

    var deckLabels = {
      all: 'All Traditions',
      bathukamma: 'Bathukamma & Flora',
      bonalu: 'Bonalu & History',
      jataras: 'Jataras & Harvest'
    };

    var currentDeckKey = 'all';
    var questions = [];
    var currentIndex = 0;
    var score = 0;
    var answers = [];
    var answeredCurrent = false;

    function getDeckQuestions(key) {
      if (key === 'all') {
        return TRIVIA_BANK.slice(0, 10);
      }
      return TRIVIA_BANK.filter(function (item) {
        return item.deck === key;
      });
    }

    function updateLedger() {
      if (liveScoreEl) liveScoreEl.textContent = score + ' / ' + questions.length;
      if (bestScoreEl) bestScoreEl.textContent = readBestScore() + '%';
      if (deckNameEl) deckNameEl.textContent = deckLabels[currentDeckKey] || 'All Traditions';
    }

    function transitionStage(renderFn) {
      if (prefersReducedMotion()) {
        renderFn();
        return;
      }
      stage.classList.add('is-fading');
      window.setTimeout(function () {
        renderFn();
        window.requestAnimationFrame(function () {
          stage.classList.remove('is-fading');
        });
      }, 190);
    }

    function renderQuestion() {
      var qObj = questions[currentIndex];
      answeredCurrent = false;

      counterEl.textContent = 'Question ' + (currentIndex + 1) + ' of ' + questions.length;
      topicEl.textContent = qObj.topic;
      progressFill.style.transform = 'scaleX(' + (currentIndex / questions.length).toFixed(3) + ')';
      updateLedger();

      var html =
        '<h2 class="quiz-question">' + qObj.q + '</h2>' +
        '<div class="quiz-options" role="group" aria-label="Answer choices">';

      qObj.options.forEach(function (opt, idx) {
        html +=
          '<button type="button" class="quiz-option" data-option-idx="' + idx + '">' +
          '<span>' + opt + '</span>' +
          '<span class="quiz-option-tag" aria-hidden="true"></span>' +
          '</button>';
      });

      html +=
        '</div>' +
        '<div class="quiz-note" data-quiz-note aria-live="polite"></div>' +
        '<div class="quiz-footer">' +
        '<button type="button" class="btn-text" data-quiz-restart>Restart deck</button>' +
        '<button type="button" class="btn btn-primary" data-quiz-next hidden>' +
        (currentIndex === questions.length - 1 ? 'View score summary' : 'Next question') +
        '</button>' +
        '</div>';

      stage.innerHTML = html;

      var optButtons = stage.querySelectorAll('[data-option-idx]');
      var noteEl = stage.querySelector('[data-quiz-note]');
      var nextBtn = stage.querySelector('[data-quiz-next]');
      var restartBtn = stage.querySelector('[data-quiz-restart]');

      optButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (answeredCurrent) return;
          answeredCurrent = true;
          var chosen = parseInt(btn.getAttribute('data-option-idx'), 10);
          var isRight = chosen === qObj.answer;

          if (isRight) score++;
          answers.push({
            question: qObj.q,
            chosenText: qObj.options[chosen],
            correctText: qObj.options[qObj.answer],
            isRight: isRight,
            note: qObj.note
          });

          optButtons.forEach(function (b, bIdx) {
            b.disabled = true;
            var tag = b.querySelector('.quiz-option-tag');
            if (bIdx === qObj.answer) {
              b.classList.add('is-correct');
              tag.textContent = 'Correct';
            } else if (bIdx === chosen && !isRight) {
              b.classList.add('is-wrong');
              tag.textContent = 'Your choice';
            }
          });

          noteEl.innerHTML =
            '<strong>' + (isRight ? 'Correct. ' : 'Not quite. ') + '</strong>' + qObj.note;
          window.requestAnimationFrame(function () {
            noteEl.classList.add('is-visible');
          });
          nextBtn.hidden = false;
          progressFill.style.transform =
            'scaleX(' + ((currentIndex + 1) / questions.length).toFixed(3) + ')';
          updateLedger();
        });
      });

      nextBtn.addEventListener('click', function () {
        if (currentIndex < questions.length - 1) {
          currentIndex++;
          transitionStage(renderQuestion);
        } else {
          transitionStage(renderSummary);
        }
      });

      restartBtn.addEventListener('click', function () {
        startDeck(currentDeckKey);
      });
    }

    function renderSummary() {
      var pct = Math.round((score / questions.length) * 100);
      writeBestScore(pct);
      updateLedger();
      counterEl.textContent = 'Completed · ' + deckLabels[currentDeckKey];
      topicEl.textContent = 'Score Ledger';
      progressFill.style.transform = 'scaleX(1)';

      var verdict =
        pct >= 80
          ? 'Remarkable fluency in Telangana festival heritage.'
          : pct >= 50
            ? 'A strong reading — explore the archive notes below to deepen the remaining traditions.'
            : 'A welcoming starting point — read through the festival dossiers and try another round.';

      var reviewItems = '';
      answers.forEach(function (item, idx) {
        reviewItems +=
          '<li>' +
          '<div class="meta-line" style="margin-bottom:0.25rem;">' +
          '<span class="quiz-review-status ' +
          (item.isRight ? 'quiz-review-status--ok' : 'quiz-review-status--no') +
          '">' +
          (item.isRight ? 'Correct' : 'Missed') +
          '</span>' +
          '<span class="meta-sep">·</span>' +
          '<span>Question ' + (idx + 1) + '</span>' +
          '</div>' +
          '<div><strong>' + item.question + '</strong></div>' +
          '<div style="color:var(--ink-muted);margin-top:0.2rem;">' +
          'Answer: ' + item.correctText +
          '</div>' +
          '</li>';
      });

      stage.innerHTML =
        '<div class="quiz-summary-score tabular">' + score + ' / ' + questions.length + ' (' + pct + '%)</div>' +
        '<p class="prose">' + verdict + '</p>' +
        '<ul class="quiz-review-list">' + reviewItems + '</ul>' +
        '<div class="quiz-footer">' +
        '<a class="btn btn-outline" href="festivals.html">Read Festival Archive</a>' +
        '<button type="button" class="btn btn-primary" data-quiz-retry>Play again</button>' +
        '</div>';

      stage.querySelector('[data-quiz-retry]').addEventListener('click', function () {
        startDeck(currentDeckKey);
      });
    }

    function startDeck(key) {
      currentDeckKey = key;
      questions = getDeckQuestions(key);
      currentIndex = 0;
      score = 0;
      answers = [];

      deckTabs.forEach(function (tab) {
        var active = tab.getAttribute('data-deck-tab') === key;
        tab.setAttribute('aria-selected', String(active));
        tab.setAttribute('tabindex', active ? '0' : '-1');
      });

      transitionStage(renderQuestion);
    }

    deckTabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        startDeck(tab.getAttribute('data-deck-tab'));
      });
      tab.addEventListener('keydown', function (event) {
        var nextIdx = null;
        if (event.key === 'ArrowRight') nextIdx = (index + 1) % deckTabs.length;
        if (event.key === 'ArrowLeft') nextIdx = (index - 1 + deckTabs.length) % deckTabs.length;
        if (nextIdx !== null) {
          event.preventDefault();
          deckTabs[nextIdx].focus();
          startDeck(deckTabs[nextIdx].getAttribute('data-deck-tab'));
        }
      });
    });

    /* Field Note Flipper in sidebar */
    var noteQ = document.querySelector('[data-fieldnote-q]');
    var noteA = document.querySelector('[data-fieldnote-a]');
    var noteBtn = document.querySelector('[data-fieldnote-next]');
    var noteIdx = 0;

    if (noteQ && noteA && noteBtn) {
      noteBtn.addEventListener('click', function () {
        noteIdx = (noteIdx + 1) % FIELD_NOTES.length;
        noteA.classList.add('is-swapping');
        window.setTimeout(function () {
          noteQ.textContent = FIELD_NOTES[noteIdx].q;
          noteA.textContent = FIELD_NOTES[noteIdx].a;
          noteA.classList.remove('is-swapping');
        }, prefersReducedMotion() ? 0 : 180);
      });
    }

    startDeck('all');
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initImageFallbacks();
    initTabGroups();
    initFestivalsArchive();
    initTriviaSalon();
  });
})();
