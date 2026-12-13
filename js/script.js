(() => {
  "use strict";

  const translations = {
    en: {
      metaTitle: "Frost & Form — A winter living guide",
      metaDescription: "A considered guide to winter clothing, thoughtful essentials, seasonal care and the rituals that make cold days feel warmer.",
      navLabel: "Main navigation",
      skip: "Skip to content", menuOpen: "Open navigation", menuClose: "Close navigation",
      languageLabel: "Choose language", navAbout: "The season", navWardrobe: "Wear",
      navLiving: "Live", navFieldnotes: "Field notes", navGallery: "Gallery",
      heroEyebrow: "A field guide to the colder months",
      heroTitle: "Discover the<br><em>magic of winter.</em>",
      heroCopy: "A slower season, thoughtfully lived. Find the layers, rituals and little comforts that make winter your own.",
      heroButton: "Explore winter", heroIndex: "THE WINTER EDIT",
      heroCaption: "A quiet morning in the high country",
      homeStamp: "WARMTH<br>BEGINS<br>AT HOME",
      aboutKicker: "01 — A season to settle into", aboutAlt: "Snow-covered alpine trees at the edge of a mountain lake",
      aboutImageNote: "THE ART OF GOING SLOW", aboutEyebrow: "Make room for the season",
      aboutTitle: "Winter isn't something to <em>get through.</em>",
      aboutText1: "It's a chance to move at a gentler pace: crisp air on a morning walk, a familiar knit pulled close, the warmth of coming home. The right essentials let you meet the cold with ease.",
      aboutText2: "Choose layers that breathe, materials that last and small comforts that make everyday routines feel considered. A little preparation leaves more room for the things winter is best at.",
      aboutLink: "Get to know your materials", principle1: "Layer with intention",
      principle2: "Choose natural comfort", principle3: "Make warmth a ritual",
      wardrobeKicker: "02 — Considered layers", wardrobeTitle: "The winter <em>wardrobe</em>",
      wardrobeIntro: "Build a dependable rotation around comfort, versatility and thoughtful layers. Start with what you reach for most.",
      jacketAlt: "Warm winter coat styled for a snowy day", jacketLabel: "01 / OUTER LAYER",
      jacketTitle: "The everyday jacket",
      jacketText: "Look for weather-ready coverage, practical pockets and room for a warm mid-layer.",
      sweaterAlt: "Soft knit sweater in a neutral winter palette", sweaterLabel: "02 / SOFT LAYER",
      sweaterTitle: "Sweaters & cardigans",
      sweaterText: "A breathable knit adds adaptable warmth indoors and out.",
      hoodieAlt: "A cozy hoodie layered beneath a winter coat", hoodieLabel: "03 / MID LAYER",
      hoodieTitle: "Hoodies & fleeces", hoodieText: "Easy, insulating pieces for relaxed days and brisk walks.",
      wardrobeNote: "A useful winter wardrobe also makes space for a classic coat, a close-fitting thermal base and one extra layer for the unexpectedly chilly day.",
      accessoriesKicker: "03 — The finishing warmth",
      accessoriesTitle: "Small things, <em>so much comfort.</em>",
      accessoriesIntro: "Thoughtful accessories protect the places where warmth escapes and bring personality to a practical layer.",
      scarfTitle: "Wool scarves", scarfText: "A soft, generous weave shields your neck from wind and layers beautifully over a coat.",
      glovesTitle: "Gloves & mittens", glovesText: "Choose a snug fit and a lining that suits your day, from city errands to snowy trails.",
      beanieTitle: "Beanies", beanieText: "A close-fitting knit keeps your head comfortable without feeling bulky.",
      socksTitle: "Thermal socks", socksText: "Cushioned, moisture-managing socks help feet stay warm inside winter footwear.",
      earTitle: "Ear warmers", earText: "A light alternative for chilly days when you want to keep your hair free.",
      neckTitle: "Neck warmers", neckText: "A versatile, easy-care layer that stays put through a windy commute.",
      footwearAlt: "Winter-ready boots on a snowy path", footwearImageLabel: "MADE FOR THE ELEMENTS",
      footwearKicker: "04 — From doorstep to trail",
      footwearTitle: "Good footing changes <em>everything.</em>",
      footwearIntro: "Cold-weather footwear should feel steady, dry and comfortable. Match the sole, lining and level of weather protection to how you spend your day.",
      snowBootTitle: "Snow boots", snowBootText: "Insulated, supportive and built for fresh snow.",
      waterproofTitle: "Waterproof boots", waterproofText: "Sealed seams and grippy soles for slush and wet streets.",
      winterSneakerTitle: "Winter sneakers", winterSneakerText: "A lighter option with warm linings and added traction.",
      thermalShoeTitle: "Thermal footwear", thermalShoeText: "Room for a warm sock without restricting your toes.",
      footwearNote: "Tip: let footwear dry naturally between wears to help preserve its shape and materials.",
      careKicker: "05 — A little daily care", careTitle: "Keep your skin at <em>ease.</em>",
      careIntro: "Cold air outside and dry indoor heat can leave skin feeling tight. Keep your routine gentle, hydrating and consistent.",
      careAlt: "Simple skincare essentials arranged in soft natural light",
      carePhotoCaption: "THE WINTER SKIN NOTE",
      moisturizerTitle: "Moisturizer", moisturizerText: "Apply after washing while skin is still slightly damp to help seal in hydration.",
      lipTitle: "Lip balm", lipText: "A simple, fragrance-free balm helps protect lips from cold wind and dryness.",
      bodyLotionTitle: "Body lotion & hand cream", bodyLotionText: "Keep a richer cream close by, especially after handwashing or showering.",
      sunscreenTitle: "Daily sunscreen", sunscreenText: "UV exposure still matters on cloudy days and around reflective snow.",
      careDisclaimer: "Skin is personal. Choose products that suit you, and seek professional advice for persistent irritation.",
      homeAlt: "Warm, inviting winter cabin interior", homeKicker: "06 — The art of coming home",
      homeTitle: "A softer landing<br>for <em>colder days.</em>",
      homeIntro: "The best winter spaces are warm, breathable and personal. Layer textures, make the most of daylight and keep everyday comforts within reach.",
      blanketTitle: "Wool blankets", blanketText: "Natural texture for an extra layer of warmth.",
      beddingTitle: "Comforters & bedding", beddingText: "Choose breathable layers that suit your room.",
      heaterTitle: "Heaters & hot water bottles", heaterText: "Use heating as directed and keep it safely clear.",
      curtainTitle: "Thermal curtains", curtainText: "Help soften drafts and hold warmth after sunset.",
      foodKicker: "07 — Gather around something warm",
      foodTitle: "Comfort, <em>served slowly.</em>",
      foodIntro: "Winter calls for food that warms you from the inside: simple seasonal ingredients, familiar flavors and one more cup.",
      chocolateAlt: "Steaming mug of hot chocolate on a cold day", chocolateLabel: "01 / A SMALL INDULGENCE",
      chocolateTitle: "Hot chocolate",
      chocolateText: "Cocoa, warm milk and a quiet moment. Make it your own with cinnamon or a little dark chocolate.",
      coffeeAlt: "Freshly brewed coffee on a winter morning", coffeeLabel: "02 / THE MORNING CUP",
      coffeeTitle: "Coffee & tea", coffeeText: "A warming brew can turn an unhurried start into a small daily ritual.",
      soupAlt: "Bowl of nourishing winter soup with seasonal ingredients", soupLabel: "03 / SOMETHING NOURISHING",
      soupTitle: "Soups & seasonal fruit",
      soupText: "Root vegetables, warming broths and in-season fruit make simple, satisfying winter fare.",
      foodNote: "A gentle reminder: comfort food can be any tradition, recipe or shared table that feels like home.",
      outdoorKicker: "08 — Find your outside",
      outdoorTitle: "A season made for <em>exploring.</em>",
      outdoorIntro: "A little preparation turns cold-weather adventures into the kind you remember. Start close to home, check the forecast and take it at your own pace.",
      skiTitle: "Skiing", skiText: "Layer for movement and keep dry essentials close on the mountain.",
      snowboardTitle: "Snowboarding", snowboardText: "Water-resistant outerwear and protective gear make long days more comfortable.",
      skatingTitle: "Ice skating", skatingText: "Warm gloves, comfortable layers and a safe, maintained rink are a good start.",
      hikingTitle: "Winter hiking", hikingText: "Choose a suitable route, grippy footwear and layers you can adjust.",
      campingTitle: "Cold-weather camping", campingText: "Plan carefully with season-rated sleep gear and a well-insulated shelter.",
      materialsKicker: "09 — Know what you're wearing",
      materialsTitle: "A closer look at <em>warmth.</em>",
      materialsIntro: "Materials feel different, perform differently and need different care. Use this quick guide as a starting point for choosing well.",
      woolTitle: "Wool", woolText: "Warm, naturally breathable and useful across changing conditions. Common in coats, knitwear and socks.",
      cashmereTitle: "Cashmere", cashmereText: "A lightweight, soft natural fiber. Often best for gentle, close-to-skin layers and careful care.",
      fleeceTitle: "Fleece", fleeceText: "Soft, light and quick-drying; a practical mid-layer for everyday wear and outdoor activity.",
      downTitle: "Down", downText: "Excellent warmth for its weight. Loft, fill quality and responsible sourcing all matter.",
      cottonTitle: "Cotton & thermal fabrics", cottonText: "Cotton feels soft for everyday indoor layers; purpose-made thermals add close-fitting insulation.",
      polyesterTitle: "Polyester", polyesterText: "A versatile, durable fiber used in fleece, shells and blends. Check care labels and fabric construction.",
      naturalTag: "NATURAL", syntheticTag: "SYNTHETIC", insulationTag: "INSULATION", baseLayerTag: "BASE LAYER",
      layeringEyebrow: "THE SIMPLE LAYERING FORMULA",
      layeringTitle: "Start light.<br>Build with purpose.",
      layeringText: "A moisture-managing base, an insulating middle and a weather-ready outer layer can adapt to changing temperatures and activity.",
      layeringLink: "Read the care notes", tipsKicker: "10 — Thoughtful winter habits",
      tipsTitle: "A little care goes <em>a long way.</em>",
      tipsIntro: "Small, steady habits can make colder days more comfortable, at home and outdoors.",
      tipsSeal: "WINTER<br>WELL",
      tipWarmTitle: "Dress in adaptable layers", tipWarmText: "Cover exposed skin in severe cold and adjust layers before you become overheated or chilled.",
      tipSkinTitle: "Keep skin comfortable", tipSkinText: "Use a gentle moisturizer, protect your lips and remember sunscreen when spending time outside.",
      tipClothesTitle: "Care for clothes as labeled", tipClothesText: "Follow garment instructions, dry wet layers fully and store seasonal pieces clean and dry.",
      tipOutdoorTitle: "Plan outdoor time safely", tipOutdoorText: "Check local weather and trail conditions, tell someone your plan and bring essentials for the route.",
      tipHomeTitle: "Warm your home with care", tipHomeText: "Follow heater instructions, keep vents clear and never leave unsafe heating devices unattended.",
      galleryKicker: "11 — A winter moodboard", galleryTitle: "Collected <em>moments.</em>",
      galleryIntro: "Quiet landscapes, familiar textures and the small rituals worth remembering. Select a photograph to take a closer look.",
      galleryView1: "View snowy mountain landscape", galleryView2: "View snowy forest",
      galleryView3: "View a cozy winter home", galleryView4: "View winter clothing",
      galleryView5: "View a snowy woodland", galleryAlt1: "Snowy mountain peaks under a pale winter sky",
      galleryAlt2: "Snow-dusted forest reflected in a quiet lake",
      galleryAlt3: "Cozy cabin interior with warm wooden details",
      galleryAlt4: "Winter fashion in soft, muted tones",
      galleryAlt5: "Snow resting on evergreen branches",
      galleryLabel1: "THE HIGH COUNTRY", galleryLabel2: "WINTER STILLNESS",
      galleryLabel3: "SHELTER & SOFT LIGHT", galleryLabel4: "THE LAYERED LIFE",
      galleryLabel5: "EVERGREEN DAYS",
      faqKicker: "12 — Good to know", faqTitle: "A few <em>winter answers.</em>",
      faqIntro: "A helpful place to start when you're getting ready for the colder months.",
      faqQ1: "How should I layer clothes for cold weather?",
      faqA1: "Begin with a comfortable base layer, add an insulating mid-layer, then choose an outer layer that suits the wind, rain or snow. Adjust as your activity and the temperature change.",
      faqQ2: "Which fabrics are warm without feeling heavy?",
      faqA2: "Wool, cashmere and quality down can offer warmth without much bulk. Fleece and modern thermal fabrics are also useful; comfort depends on construction, fit and the conditions.",
      faqQ3: "What helps protect skin during winter?",
      faqA3: "Use a gentle cleanser and moisturizer, apply lip balm, and keep up daily sun protection. Consider a humidifier if indoor air feels very dry, and seek advice for persistent skin concerns.",
      faqQ4: "What winter accessories are most useful?",
      faqA4: "A warm hat, gloves or mittens, a scarf and dry insulating socks are reliable basics. Choose pieces that suit your local climate and the time you spend outdoors.",
      faqQ5: "How can I prepare my wardrobe for the season?",
      faqA5: "Check what you already own, repair and clean items according to their care labels, and make sure your everyday layers fit comfortably together. Add only what fills a real gap.",
      faqQ6: "How do I care for wool and down?",
      faqA6: "Always check the garment label first. Wool often benefits from gentle washing and air-drying; down needs careful cleaning and thorough drying to restore its loft.",
      backTop: "Back to the beginning", footerDescription: "A thoughtful field guide to winter living — what to wear, how to care and where the season might take you.",
      footerExplore: "EXPLORE", footerDiscover: "DISCOVER", footerAccessories: "Accessories",
      footerFootwear: "Footwear", footerMaterials: "Materials guide", footerFaq: "Common questions",
      footerFollow: "FOLLOW THE SEASON", footerFollowText: "A little winter inspiration, wherever you find us.",
      footerLanguage: "LANGUAGE",
      footerNote: "Made for slower, warmer days.", lightboxLabel: "Image preview",
      closeLightbox: "Close image preview", homeLabel: "Frost and Form home",
      scrollLabel: "Scroll to discover"
    },
    bn: {
      metaTitle: "Frost & Form — শীতযাপনের সহায়িকা",
      metaDescription: "শীতের পোশাক, দৈনন্দিন প্রয়োজন, ঋতুর যত্ন এবং ঠান্ডার দিনকে আরামদায়ক করে তোলার অভ্যাস নিয়ে একটি মননশীল নির্দেশিকা।",
      navLabel: "প্রধান নেভিগেশন",
      skip: "মূল কনটেন্টে যান", menuOpen: "নেভিগেশন খুলুন", menuClose: "নেভিগেশন বন্ধ করুন",
      languageLabel: "ভাষা নির্বাচন করুন", navAbout: "ঋতুর কথা", navWardrobe: "পোশাক",
      navLiving: "ঘর ও জীবন", navFieldnotes: "শীতের পরামর্শ", navGallery: "ছবির গ্যালারি",
      heroEyebrow: "শীতের দিনের জন্য একটি সহায়িকা",
      heroTitle: "আবিষ্কার করুন<br><em>শীতের মায়া।</em>",
      heroCopy: "ধীর, মননশীল এক ঋতু। শীতকে নিজের মতো করে উপভোগ করতে খুঁজে নিন আরামদায়ক পোশাক, সুন্দর অভ্যাস আর ছোট ছোট স্বস্তি।",
      heroButton: "শীতকে জানুন", heroIndex: "শীতের বিশেষ আয়োজন",
      heroCaption: "উঁচু পাহাড়ে এক শান্ত সকাল",
      homeStamp: "উষ্ণতার<br>শুরু<br>ঘর থেকেই",
      aboutKicker: "০১ — আপন করে নেওয়ার এক ঋতু", aboutAlt: "পাহাড়ি হ্রদের ধারে তুষারে ঢাকা গাছপালা",
      aboutImageNote: "ধীরে চলার সৌন্দর্য", aboutEyebrow: "ঋতুর জন্য একটু অবকাশ",
      aboutTitle: "শীত শুধু <em>পার করে দেওয়ার নয়।</em>",
      aboutText1: "এ সময়ে জীবনকে একটু ধীর করার সুযোগ মেলে: সকালের হাঁটায় শীতল বাতাস, পরিচিত উলের পোশাকের উষ্ণতা, আর ঘরে ফেরার স্বস্তি। উপযুক্ত প্রয়োজনীয় জিনিস শীতকে সহজ করে তোলে।",
      aboutText2: "বাতাস চলাচল করে এমন স্তর, দীর্ঘস্থায়ী উপকরণ আর দৈনন্দিন স্বস্তির ছোট আয়োজন বেছে নিন। সামান্য প্রস্তুতি নিলে শীতের সুন্দর দিকগুলো উপভোগ করার অবকাশ বাড়ে।",
      aboutLink: "উপকরণগুলো চিনে নিন", principle1: "ভেবেচিন্তে স্তর পরুন",
      principle2: "প্রাকৃতিক আরাম বেছে নিন", principle3: "উষ্ণতাকে অভ্যাসে আনুন",
      wardrobeKicker: "০২ — আরামদায়ক পোশাকের স্তর",
      wardrobeTitle: "শীতের <em>পোশাকের আয়োজন</em>",
      wardrobeIntro: "আরাম, বহুমুখিতা ও ভেবেচিন্তে স্তর বেছে নিয়ে নির্ভরযোগ্য শীতের পোশাক সাজান। প্রথমে নিত্যদিনের পছন্দের পোশাকগুলো দেখুন।",
      jacketAlt: "তুষারময় দিনের জন্য মানানসই উষ্ণ শীতের কোট", jacketLabel: "০১ / বাইরের স্তর",
      jacketTitle: "প্রতিদিনের জ্যাকেট",
      jacketText: "আবহাওয়া-উপযোগী আবরণ, কাজে লাগে এমন পকেট এবং ভেতরে আরেকটি উষ্ণ স্তর পরার জায়গা দেখুন।",
      sweaterAlt: "শীতের নিরপেক্ষ রঙে নরম বোনা সোয়েটার", sweaterLabel: "০২ / নরম স্তর",
      sweaterTitle: "সোয়েটার ও কার্ডিগান",
      sweaterText: "বাতাস চলাচল করে এমন বোনা পোশাক ঘরে ও বাইরে মানানসই উষ্ণতা দেয়।",
      hoodieAlt: "শীতের কোটের নিচে আরামদায়ক হুডি", hoodieLabel: "০৩ / মাঝের স্তর",
      hoodieTitle: "হুডি ও ফ্লিস", hoodieText: "ছুটির দিন ও দ্রুত হাঁটার জন্য সহজ, উষ্ণ পোশাক।",
      wardrobeNote: "শীতের উপযোগী পোশাকে একটি চিরায়ত কোট, শরীরের সঙ্গে মানানসই থার্মাল বেস-লেয়ার এবং হঠাৎ ঠান্ডার জন্য বাড়তি একটি স্তর রাখুন।",
      accessoriesKicker: "০৩ — বাড়তি উষ্ণতার ছোট আয়োজন",
      accessoriesTitle: "ছোট জিনিসে <em>অনেক আরাম।</em>",
      accessoriesIntro: "ভেবেচিন্তে বাছা আনুষঙ্গিক জিনিস শরীরের উষ্ণতা ধরে রাখে, আর ব্যবহারিক পোশাকেও আনে নিজস্বতা।",
      scarfTitle: "উলের স্কার্ফ", scarfText: "নরম, ঘন বুননের স্কার্ফ গলাকে বাতাস থেকে বাঁচায় এবং কোটের ওপর সুন্দরভাবে মানায়।",
      glovesTitle: "গ্লাভস ও মিটেন", glovesText: "শহরের কাজে বা তুষারঢাকা পথে—দিনের পরিকল্পনা অনুযায়ী মাপসই ও আস্তরণযুক্ত গ্লাভস নিন।",
      beanieTitle: "বিনি টুপি", beanieText: "মাথায় ভালোভাবে বসে এমন বোনা টুপি অতিরিক্ত ভারী না হয়েও উষ্ণ রাখে।",
      socksTitle: "থার্মাল মোজা", socksText: "নরম প্যাডিং ও আর্দ্রতা শোষণকারী মোজা শীতের জুতোর ভেতর পা উষ্ণ রাখতে সাহায্য করে।",
      earTitle: "কানঢাকা ব্যান্ড", earText: "চুল খোলা রাখতে চাইলে ঠান্ডার দিনের জন্য হালকা বিকল্প।",
      neckTitle: "নেক ওয়ার্মার", neckText: "সহজে যত্ন নেওয়া যায় এমন বহুমুখী স্তর, বাতাসের মধ্যেও জায়গায় থাকে।",
      footwearAlt: "তুষারঢাকা পথে শীতের উপযোগী বুট", footwearImageLabel: "প্রকৃতির জন্য তৈরি",
      footwearKicker: "০৪ — দোরগোড়া থেকে পাহাড়ি পথ",
      footwearTitle: "ভালো জুতো বদলে দেয় <em>সবকিছু।</em>",
      footwearIntro: "শীতের জুতো হওয়া চাই স্থিতিশীল, শুকনো ও আরামদায়ক। আপনার দৈনন্দিন চলাফেরা অনুযায়ী সোল, আস্তরণ ও আবহাওয়া-সুরক্ষা বেছে নিন।",
      snowBootTitle: "স্নো বুট", snowBootText: "নতুন তুষারের জন্য উষ্ণ, সহায়ক ও মজবুত জুতো।",
      waterproofTitle: "পানিরোধী বুট", waterproofText: "কাদা-পানি ও ভেজা রাস্তার জন্য সিল করা সেলাই এবং পিচ্ছিল-রোধী সোল।",
      winterSneakerTitle: "শীতের স্নিকার", winterSneakerText: "উষ্ণ আস্তরণ ও বাড়তি গ্রিপসহ হালকা বিকল্প।",
      thermalShoeTitle: "থার্মাল জুতো", thermalShoeText: "আঙুলে চাপ না দিয়ে উষ্ণ মোজা পরার মতো পর্যাপ্ত জায়গা।",
      footwearNote: "পরামর্শ: জুতোর আকৃতি ও উপকরণ ভালো রাখতে ব্যবহারের পর স্বাভাবিকভাবে শুকাতে দিন।",
      careKicker: "০৫ — প্রতিদিনের সামান্য যত্ন", careTitle: "ত্বক থাকুক <em>স্বস্তিতে।</em>",
      careIntro: "বাইরের ঠান্ডা বাতাস ও ঘরের শুষ্ক গরমে ত্বক টানটান লাগতে পারে। ত্বকের যত্ন হোক কোমল, আর্দ্রতাদায়ক ও নিয়মিত।",
      careAlt: "কোমল প্রাকৃতিক আলোয় সাজানো সাধারণ ত্বক-যত্নের সামগ্রী",
      carePhotoCaption: "শীতে ত্বকের যত্ন",
      moisturizerTitle: "ময়েশ্চারাইজার", moisturizerText: "মুখ ধোয়ার পর ত্বক সামান্য ভেজা থাকতেই লাগান, এতে আর্দ্রতা ধরে রাখতে সুবিধা হয়।",
      lipTitle: "লিপ বাম", lipText: "সুগন্ধিবিহীন সাধারণ লিপ বাম ঠান্ডা বাতাস ও শুষ্কতা থেকে ঠোঁট রক্ষা করে।",
      bodyLotionTitle: "বডি লোশন ও হ্যান্ড ক্রিম", bodyLotionText: "হাত ধোয়ার বা গোসলের পর ব্যবহার করতে সমৃদ্ধ ক্রিম কাছে রাখুন।",
      sunscreenTitle: "প্রতিদিনের সানস্ক্রিন", sunscreenText: "মেঘলা দিনেও এবং তুষার থেকে আলো প্রতিফলিত হলে অতিবেগুনি রশ্মির প্রভাব থাকে।",
      careDisclaimer: "ত্বকের ধরন সবার আলাদা। আপনার উপযোগী পণ্য বেছে নিন; দীর্ঘস্থায়ী অস্বস্তিতে বিশেষজ্ঞের পরামর্শ নিন।",
      homeAlt: "উষ্ণ ও আমন্ত্রণময় শীতের কেবিনের ভেতরের দৃশ্য", homeKicker: "০৬ — ঘরে ফেরার আনন্দ",
      homeTitle: "শীতের দিনে<br><em>আরামের ঠিকানা।</em>",
      homeIntro: "সেরা শীতের ঘর উষ্ণ, আরামদায়ক ও ব্যক্তিগত। বিভিন্ন বুনন স্তরে সাজান, দিনের আলো কাজে লাগান এবং নিত্যদিনের স্বস্তি হাতের কাছে রাখুন।",
      blanketTitle: "উলের কম্বল", blanketText: "বাড়তি উষ্ণতার জন্য প্রাকৃতিক বুনন।",
      beddingTitle: "কমফর্টার ও বিছানার চাদর", beddingText: "ঘরের উপযোগী বাতাস চলাচলকারী স্তর বেছে নিন।",
      heaterTitle: "হিটার ও গরম পানির ব্যাগ", heaterText: "নির্দেশনা মেনে ব্যবহার করুন এবং নিরাপদ দূরত্ব বজায় রাখুন।",
      curtainTitle: "থার্মাল পর্দা", curtainText: "ঠান্ডা বাতাসের ঝাপটা কমিয়ে সন্ধ্যার পর উষ্ণতা ধরে রাখতে সাহায্য করে।",
      foodKicker: "০৭ — উষ্ণ কিছু ঘিরে মিলিত হই",
      foodTitle: "ধীরে পরিবেশিত <em>আরাম।</em>",
      foodIntro: "শীতের খাবার ভেতর থেকে উষ্ণতা দেয়: মৌসুমি উপকরণ, পরিচিত স্বাদ আর এক কাপ গরম পানীয়।",
      chocolateAlt: "ঠান্ডার দিনে ধোঁয়া ওঠা গরম চকোলেটের মগ", chocolateLabel: "০১ / ছোট্ট আনন্দ",
      chocolateTitle: "হট চকলেট",
      chocolateText: "কোকো, গরম দুধ আর একটুখানি নিরিবিলি সময়। দারুচিনি বা ডার্ক চকলেট দিয়ে নিজের মতো সাজিয়ে নিন।",
      coffeeAlt: "শীতের সকালে সদ্য তৈরি কফি", coffeeLabel: "০২ / সকালের পানীয়",
      coffeeTitle: "কফি ও চা", coffeeText: "এক কাপ গরম পানীয় ধীর সকালের ছোট্ট অভ্যাস হয়ে উঠতে পারে।",
      soupAlt: "মৌসুমি উপকরণে তৈরি পুষ্টিকর শীতের স্যুপ", soupLabel: "০৩ / পুষ্টিকর খাবার",
      soupTitle: "স্যুপ ও মৌসুমি ফল",
      soupText: "মূলজাতীয় সবজি, উষ্ণ ঝোল আর মৌসুমি ফল—সহজ, তৃপ্তিদায়ক শীতের খাবার।",
      foodNote: "মনে রাখুন: যে খাবার, রেসিপি বা একসঙ্গে বসে খাওয়া ঘরের কথা মনে করায়, সেটিই আরামদায়ক খাবার।",
      outdoorKicker: "০৮ — বাইরে নিজের জগৎ খুঁজুন",
      outdoorTitle: "ঘুরে দেখার <em>উপযুক্ত ঋতু।</em>",
      outdoorIntro: "সামান্য প্রস্তুতি শীতের বাইরের অভিযানকে স্মরণীয় করে তোলে। বাড়ির কাছ থেকে শুরু করুন, আবহাওয়ার পূর্বাভাস দেখুন, নিজের গতিতে এগোন।",
      skiTitle: "স্কিইং", skiText: "চলাফেরার উপযোগী স্তর পরুন, পাহাড়ে শুকনো প্রয়োজনীয় জিনিস কাছে রাখুন।",
      snowboardTitle: "স্নোবোর্ডিং", snowboardText: "পানিরোধী বাইরের পোশাক ও সুরক্ষা সরঞ্জাম দীর্ঘ সময়কে আরামদায়ক করে।",
      skatingTitle: "আইস স্কেটিং", skatingText: "উষ্ণ গ্লাভস, আরামদায়ক স্তর ও নিরাপদ, রক্ষণাবেক্ষণ করা রিঙ্ক দিয়ে শুরু করুন।",
      hikingTitle: "শীতের পাহাড়ি হাঁটা", hikingText: "উপযুক্ত পথ, ভালো গ্রিপের জুতো এবং খোলা বা যোগ করা যায় এমন স্তর বেছে নিন।",
      campingTitle: "ঠান্ডায় ক্যাম্পিং", campingText: "ঋতু-উপযোগী স্লিপিং গিয়ার ও ভালোভাবে নিরোধক তাঁবুসহ সতর্ক পরিকল্পনা করুন।",
      materialsKicker: "০৯ — পোশাকের উপকরণ চিনুন",
      materialsTitle: "উষ্ণতার <em>উপকরণগুলো জানুন।</em>",
      materialsIntro: "বিভিন্ন উপকরণের অনুভূতি, কার্যকারিতা ও যত্ন আলাদা। ভালোভাবে বেছে নেওয়ার শুরু হিসেবে এই সংক্ষিপ্ত নির্দেশিকা দেখুন।",
      woolTitle: "উল", woolText: "উষ্ণ, স্বাভাবিকভাবে বাতাস চলাচলযোগ্য এবং বদলানো আবহাওয়ায় উপযোগী। কোট, বোনা পোশাক ও মোজায় ব্যবহৃত হয়।",
      cashmereTitle: "কাশ্মির", cashmereText: "হালকা ও নরম প্রাকৃতিক তন্তু। ত্বকের কাছের আরামদায়ক পোশাকে ভালো, তবে যত্নে সতর্কতা দরকার।",
      fleeceTitle: "ফ্লিস", fleeceText: "নরম, হালকা ও দ্রুত শুকায়; দৈনন্দিন ব্যবহার ও বাইরের কাজের জন্য ব্যবহারিক মাঝের স্তর।",
      downTitle: "ডাউন", downText: "ওজনের তুলনায় দারুণ উষ্ণতা দেয়। ফোলাভাব, ভরাটের মান ও দায়িত্বশীল উৎস গুরুত্বপূর্ণ।",
      cottonTitle: "তুলা ও থার্মাল কাপড়", cottonText: "ঘরের দৈনন্দিন স্তরে তুলা নরম লাগে; বিশেষভাবে তৈরি থার্মাল কাপড় শরীরঘেঁষা উষ্ণতা দেয়।",
      polyesterTitle: "পলিয়েস্টার", polyesterText: "ফ্লিস, বাইরের আবরণ ও মিশ্র কাপড়ে ব্যবহৃত বহুমুখী, টেকসই তন্তু। যত্নের নির্দেশনা ও বুনন দেখুন।",
      naturalTag: "প্রাকৃতিক", syntheticTag: "কৃত্রিম তন্তু", insulationTag: "নিরোধক",
      baseLayerTag: "ভিতরের স্তর",
      layeringEyebrow: "সহজে স্তর পরার নিয়ম",
      layeringTitle: "পাতলা দিয়ে শুরু।<br>ভেবে স্তর সাজান।",
      layeringText: "আর্দ্রতা সরায় এমন ভেতরের স্তর, উষ্ণ মাঝের স্তর এবং আবহাওয়া-উপযোগী বাইরের স্তর তাপমাত্রা ও কাজের সঙ্গে মানিয়ে নেওয়া যায়।",
      layeringLink: "যত্নের পরামর্শ পড়ুন", tipsKicker: "১০ — শীতের সচেতন অভ্যাস",
      tipsTitle: "সামান্য যত্নেই <em>অনেক উপকার।</em>",
      tipsIntro: "নিয়মিত ছোট অভ্যাস ঘরে ও বাইরে শীতের দিনকে আরও আরামদায়ক করে।",
      tipsSeal: "শীতে<br>সুস্থ",
      tipWarmTitle: "পরিস্থিতি অনুযায়ী স্তর পরুন", tipWarmText: "তীব্র ঠান্ডায় অনাবৃত ত্বক ঢেকে রাখুন; অতিরিক্ত গরম বা ঠান্ডা লাগার আগেই পোশাকের স্তর ঠিক করুন।",
      tipSkinTitle: "ত্বকের আরাম বজায় রাখুন", tipSkinText: "কোমল ময়েশ্চারাইজার ব্যবহার করুন, ঠোঁট রক্ষা করুন এবং বাইরে গেলে সানস্ক্রিন মনে রাখুন।",
      tipClothesTitle: "নির্দেশনা মেনে পোশাকের যত্ন নিন", tipClothesText: "পোশাকের নির্দেশনা মানুন, ভেজা কাপড় পুরো শুকান এবং পরিষ্কার-শুকনো অবস্থায় মৌসুমি পোশাক তুলে রাখুন।",
      tipOutdoorTitle: "বাইরে যাওয়ার পরিকল্পনা নিরাপদে করুন", tipOutdoorText: "স্থানীয় আবহাওয়া ও পথের অবস্থা দেখুন, পরিকল্পনা কাউকে জানান এবং পথের প্রয়োজনীয় জিনিস সঙ্গে নিন।",
      tipHomeTitle: "সতর্কভাবে ঘর গরম রাখুন", tipHomeText: "হিটারের নির্দেশনা মানুন, বাতাস চলাচলের পথ খোলা রাখুন এবং ঝুঁকিপূর্ণ হিটার অযত্নে চালু রাখবেন না।",
      galleryKicker: "১১ — শীতের অনুপ্রেরণার অ্যালবাম",
      galleryTitle: "মনে রাখার মতো <em>মুহূর্ত।</em>",
      galleryIntro: "নীরব প্রাকৃতিক দৃশ্য, পরিচিত বুনন আর মনে রাখার মতো ছোট অভ্যাস। বড় করে দেখতে একটি ছবি বেছে নিন।",
      galleryView1: "তুষারঢাকা পাহাড়ের ছবি দেখুন", galleryView2: "তুষারঢাকা বন দেখুন",
      galleryView3: "আরামদায়ক শীতের ঘর দেখুন", galleryView4: "শীতের পোশাক দেখুন",
      galleryView5: "তুষারঢাকা বনভূমি দেখুন",
      galleryAlt1: "শীতের ফ্যাকাশে আকাশের নিচে তুষারঢাকা পাহাড়ের চূড়া",
      galleryAlt2: "নিরিবিলি হ্রদে প্রতিফলিত তুষারঢাকা বন",
      galleryAlt3: "উষ্ণ কাঠের সাজে আরামদায়ক কেবিনের ভেতর",
      galleryAlt4: "নরম, মৃদু রঙের শীতের পোশাক",
      galleryAlt5: "চিরসবুজ গাছের ডালে জমে থাকা তুষার",
      galleryLabel1: "উঁচু পাহাড়ি দেশ", galleryLabel2: "শীতের নীরবতা",
      galleryLabel3: "আশ্রয় ও কোমল আলো", galleryLabel4: "স্তরে সাজানো জীবন",
      galleryLabel5: "চিরসবুজ দিন",
      faqKicker: "১২ — জেনে রাখুন", faqTitle: "শীত নিয়ে <em>কিছু উত্তর।</em>",
      faqIntro: "শীতের প্রস্তুতি নেওয়ার সময় শুরু করার জন্য কিছু দরকারি তথ্য।",
      faqQ1: "ঠান্ডার দিনে পোশাকের স্তর কীভাবে সাজাব?",
      faqA1: "আরামদায়ক ভেতরের স্তর দিয়ে শুরু করুন, উষ্ণ মাঝের স্তর যোগ করুন, তারপর বাতাস, বৃষ্টি বা তুষার অনুযায়ী বাইরের স্তর বেছে নিন। কাজ ও তাপমাত্রা বদলালে স্তরও সামঞ্জস্য করুন।",
      faqQ2: "কোন কাপড় ভারী না হয়েও উষ্ণ রাখে?",
      faqA2: "উল, কাশ্মির ও ভালো মানের ডাউন বেশি ভারী না হয়েও উষ্ণ রাখতে পারে। ফ্লিস ও আধুনিক থার্মাল কাপড়ও উপযোগী; আরাম নির্ভর করে কাপড়ের গঠন, মাপ ও আবহাওয়ার ওপর।",
      faqQ3: "শীতে ত্বকের সুরক্ষায় কী কাজে আসে?",
      faqA3: "কোমল ক্লিনজার ও ময়েশ্চারাইজার ব্যবহার করুন, লিপ বাম লাগান এবং প্রতিদিন সানস্ক্রিন ব্যবহার করুন। ঘরের বাতাস খুব শুষ্ক হলে হিউমিডিফায়ার বিবেচনা করুন; ত্বকের সমস্যা থাকলে পরামর্শ নিন।",
      faqQ4: "শীতের কোন আনুষঙ্গিক জিনিসগুলো বেশি কাজে লাগে?",
      faqA4: "উষ্ণ টুপি, গ্লাভস বা মিটেন, স্কার্ফ এবং শুকনো উষ্ণ মোজা নির্ভরযোগ্য প্রয়োজনীয় জিনিস। স্থানীয় আবহাওয়া ও বাইরে থাকার সময় অনুযায়ী বেছে নিন।",
      faqQ5: "শীতের জন্য পোশাক কীভাবে প্রস্তুত করব?",
      faqA5: "আগে থাকা পোশাকগুলো দেখুন, যত্নের নির্দেশনা মেনে পরিষ্কার বা মেরামত করুন, আর নিত্যদিনের স্তরগুলো একসঙ্গে আরামদায়ক কি না দেখুন। সত্যিকারের অভাব থাকলেই নতুন কিছু যোগ করুন।",
      faqQ6: "উল ও ডাউনের যত্ন কীভাবে নেব?",
      faqA6: "প্রথমে পোশাকের লেবেল দেখুন। উল সাধারণত কোমলভাবে ধুয়ে বাতাসে শুকালে ভালো থাকে; ডাউনের ফোলাভাব ফেরাতে সতর্কভাবে পরিষ্কার ও পুরোপুরি শুকানো দরকার।",
      backTop: "শুরুতে ফিরে যান",
      footerDescription: "শীতযাপনের জন্য মননশীল সহায়িকা—কী পরবেন, কীভাবে যত্ন নেবেন আর ঋতু আপনাকে কোথায় নিয়ে যেতে পারে।",
      footerExplore: "ঘুরে দেখুন", footerDiscover: "আরও জানুন",
      footerAccessories: "আনুষঙ্গিক সামগ্রী", footerFootwear: "জুতো",
      footerMaterials: "উপকরণ নির্দেশিকা", footerFaq: "সাধারণ প্রশ্ন",
      footerFollow: "ঋতুর সঙ্গে থাকুন",
      footerFollowText: "যেখানেই থাকুন, সঙ্গে থাকুক শীতের কিছু অনুপ্রেরণা।",
      footerLanguage: "ভাষা",
      footerNote: "ধীর, উষ্ণ দিনের জন্য তৈরি।", lightboxLabel: "ছবির পূর্বরূপ",
      closeLightbox: "ছবির পূর্বরূপ বন্ধ করুন", homeLabel: "ফ্রস্ট অ্যান্ড ফর্মের মূলপাতা",
      scrollLabel: "আরও জানতে নিচে যান"
    }
  };

  const languageSelects = document.querySelectorAll(".language-select");
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector("#primary-nav");
  const header = document.querySelector(".site-header");
  const backToTop = document.querySelector(".back-to-top");
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyLanguage(language) {
    const activeLanguage = translations[language] ? language : "en";
    const dictionary = translations[activeLanguage];
    document.documentElement.lang = activeLanguage;
    document.body.dataset.language = activeLanguage;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = dictionary[element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const value = dictionary[element.dataset.i18nAlt];
      if (value !== undefined) element.alt = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const value = dictionary[element.dataset.i18nAria];
      if (value !== undefined) element.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
      const value = dictionary[element.dataset.i18nContent];
      if (value !== undefined) element.setAttribute("content", value);
    });
    document.title = dictionary.metaTitle;

    languageSelects.forEach((select) => {
      if (select.value !== activeLanguage) select.value = activeLanguage;
    });
    if (lightbox.open) {
      const caption = dictionary[lightboxImage.dataset.captionKey];
      if (caption !== undefined) lightboxImage.dataset.caption = caption;
      lightboxCaption.textContent = lightboxImage.dataset.caption || "";
      const altText = dictionary[lightboxImage.dataset.altKey];
      if (altText !== undefined) lightboxImage.dataset.alt = altText;
      lightboxImage.alt = lightboxImage.dataset.alt || "";
    }
    menuToggle.setAttribute("aria-label", menuToggle.getAttribute("aria-expanded") === "true"
      ? dictionary.menuClose : dictionary.menuOpen);

    try {
      localStorage.setItem("frost-form-language", activeLanguage);
    } catch (error) {
      console.warn("The selected language could not be saved in local storage.", error);
    }
  }

  let savedLanguage = "en";
  try {
    const storedLanguage = localStorage.getItem("frost-form-language");
    if (storedLanguage && translations[storedLanguage]) savedLanguage = storedLanguage;
  } catch (error) {
    console.warn("The saved language could not be read from local storage.", error);
  }
  languageSelects.forEach((select) => {
    select.value = savedLanguage;
    select.addEventListener("change", (event) => applyLanguage(event.target.value));
  });
  applyLanguage(savedLanguage);
  document.querySelector("#current-year").textContent = String(new Date().getFullYear());

  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", translations[document.documentElement.lang][expanded ? "menuOpen" : "menuClose"]);
    primaryNav.classList.toggle("is-open", !expanded);
  });
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", translations[document.documentElement.lang].menuOpen);
      primaryNav.classList.remove("is-open");
    });
  });

  function updateScrollControls() {
    const scrolled = window.scrollY > 40;
    header.classList.toggle("is-scrolled", scrolled);
    backToTop.hidden = window.scrollY < 550;
  }
  window.addEventListener("scroll", updateScrollControls, { passive: true });
  updateScrollControls();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const navLinks = [...document.querySelectorAll(".primary-nav a")];
    const observedSections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.hash === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    observedSections.forEach((section) => sectionObserver.observe(section));
  } else {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  }

  if (!reduceMotion) {
    const snowfall = document.querySelector(".snowfall");
    const snowCount = window.innerWidth < 600 ? 18 : 32;
    for (let index = 0; index < snowCount; index += 1) {
      const flake = document.createElement("span");
      const size = 2 + Math.random() * 3;
      flake.className = "snowflake";
      flake.setAttribute("aria-hidden", "true");
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.opacity = String(.25 + Math.random() * .55);
      flake.style.animationDuration = `${9 + Math.random() * 13}s`;
      flake.style.animationDelay = `${Math.random() * -20}s`;
      snowfall.appendChild(flake);
    }
  }

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const image = item.querySelector("img");
      const label = item.querySelector("[data-i18n]");
      const key = label && label.dataset.i18n;
      const dictionary = translations[document.documentElement.lang];
      lightboxImage.src = item.dataset.full;
      lightboxImage.dataset.altKey = image.dataset.i18nAlt;
      lightboxImage.dataset.alt = image.alt;
      lightboxImage.dataset.captionKey = key || "";
      lightboxImage.alt = image.alt;
      lightboxImage.dataset.caption = key ? dictionary[key] : "";
      lightboxCaption.textContent = lightboxImage.dataset.caption;
      lightbox.showModal();
      lightbox.querySelector(".lightbox-close").focus();
    });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
})();