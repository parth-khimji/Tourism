const L = (en, ar) => ({ en, ar });

const regions = {
  wahiba: {
    name: L('Wahiba Sands', 'رمال وهيبة'),
    image: 'wahiba-sands',
    tag: L('Golden dunes & starlit nights', 'كثبان ذهبية وليالٍ مرصعة بالنجوم'),
    desc: L('Follow the curves of endless dunes, share Bedouin coffee, and fall asleep beneath a sky full of stars.', 'تتبّع انحناءات الكثبان الممتدة، واستمتع بالقهوة البدوية، ونم تحت سماء مليئة بالنجوم.'),
    season: L('October – April', 'أكتوبر – أبريل'),
    location: L('Ash Sharqiyah', 'الشرقية')
  },
  damaniyat: {
    name: L('Damaniyat Islands', 'جزر الديمانيات'),
    image: 'damaniyat-beach',
    tag: L('Turquoise waters & living reefs', 'مياه فيروزية وشعاب نابضة بالحياة'),
    desc: L('Sail to a protected island reserve where clear waters, coral gardens, and sea turtles await.', 'أبحر إلى محمية جزرية طبيعية تنتظرك فيها المياه الصافية وحدائق المرجان والسلاحف البحرية.'),
    season: L('October – May', 'أكتوبر – مايو'),
    location: L('Sea of Oman', 'بحر عُمان')
  },
  salalah: {
    name: L('Salalah', 'صلالة'),
    image: 'salalah',
    tag: L('Green valleys & frankincense trails', 'أودية خضراء ودروب اللبان'),
    desc: L('Wander through misty green valleys, discover ancient frankincense heritage, and breathe in the Arabian Sea.', 'تجوّل بين الأودية الخضراء الضبابية، واكتشف تراث اللبان العريق، واستنشق نسيم بحر العرب.'),
    season: L('June – September for Khareef', 'يونيو – سبتمبر لموسم الخريف'),
    location: L('Dhofar', 'ظفار')
  }
};

const categories = {
  adventure: L('Adventure', 'مغامرات'),
  nature: L('Nature', 'طبيعة'),
  culture: L('Culture', 'ثقافة')
};

const tours = [
  {
    id: 'desert-overnight', region: 'wahiba', category: 'culture', image: 'wahiba-sands', price: 65,
    title: L('A Night Under Desert Stars', 'ليلة تحت نجوم الصحراء'),
    duration: L('2 days / 1 night', 'يومان / ليلة واحدة'),
    desc: L('Sunset dunes, a warm Bedouin welcome, and a peaceful night beneath the stars.', 'غروب فوق الكثبان، واستقبال بدوي دافئ، وليلة هادئة تحت النجوم.'),
    long: L('Leave the everyday behind for an overnight escape into the Wahiba Sands. Ride across the dunes in the golden afternoon light, meet your Bedouin hosts, and enjoy a traditional dinner before settling into a desert camp.', 'ابتعد عن صخب الحياة اليومية في رحلة مبيت إلى رمال وهيبة. انطلق عبر الكثبان في ضوء العصر الذهبي، وتعرّف على مضيفيك من البدو، واستمتع بعشاء تقليدي قبل أن تستقر في مخيم صحراوي.'),
    highlights: [L('Sunset drive across the dunes', 'جولة بين الكثبان عند الغروب'), L('Traditional dinner and Bedouin coffee', 'عشاء تقليدي وقهوة بدوية'), L('Overnight stay in a desert camp', 'مبيت في مخيم صحراوي')],
    included: [L('Local guide', 'مرشد محلي'), L('4x4 transport within the desert', 'التنقل بسيارة دفع رباعي داخل الصحراء'), L('Dinner, breakfast, and accommodation', 'العشاء والإفطار والإقامة')],
    bring: L('Bring a light jacket for the evening, sunscreen, and comfortable closed shoes.', 'أحضر سترة خفيفة للمساء وواقيًا من الشمس وحذاءً مريحًا مغلقًا.'),
    badge: L('Signature experience', 'تجربة مميزة')
  },
  {
    id: 'island-snorkel', region: 'damaniyat', category: 'nature', image: 'damaniyat-turtle', price: 45,
    title: L('Into the Turquoise Blue', 'في أعماق المياه الفيروزية'),
    duration: L('6 hours', '6 ساعات'),
    desc: L('Snorkel over coral gardens and discover the marine life of a protected reserve.', 'مارس الغطس السطحي فوق حدائق المرجان واكتشف الحياة البحرية في محمية طبيعية.'),
    long: L('Cruise from the coast to the Damaniyat Islands Nature Reserve. With a guide beside you, explore shallow reefs and look for turtles and colorful fish. Wildlife sightings vary, and all encounters take place on nature’s terms.', 'أبحر من الساحل إلى محمية جزر الديمانيات الطبيعية. استكشف برفقة مرشد الشعاب الضحلة وابحث عن السلاحف والأسماك الملونة. تختلف مشاهدات الحياة البرية، وتتم جميع اللقاءات مع احترام الطبيعة.'),
    highlights: [L('Two guided snorkeling stops', 'محطتان للغطس السطحي برفقة مرشد'), L('Boat journey through the islands', 'رحلة بالقارب بين الجزر'), L('Relaxing swim in clear water', 'سباحة هادئة في مياه صافية')],
    included: [L('Marine guide', 'مرشد بحري'), L('Snorkeling equipment and life jacket', 'معدات الغطس السطحي وسترة النجاة'), L('Lunch, water, and reserve permit', 'الغداء والماء وتصريح المحمية')],
    bring: L('Bring swimwear, a towel, and reef-safe sunscreen. Trips depend on sea conditions.', 'أحضر ملابس السباحة ومنشفة وواقيًا من الشمس آمنًا للشعاب المرجانية. تعتمد الرحلات على حالة البحر.'),
    badge: L('Guest favourite', 'الأكثر تفضيلًا')
  },
  {
    id: 'wadi-darbat', region: 'salalah', category: 'nature', image: 'salalah', price: 38,
    title: L('The Green Heart of Salalah', 'قلب صلالة الأخضر'),
    duration: L('7 hours', '7 ساعات'),
    desc: L('Discover the lakes, waterfalls, and mountain scenery of Wadi Darbat.', 'اكتشف البحيرات والشلالات والمناظر الجبلية في وادي دربات.'),
    long: L('Spend a day exploring Wadi Darbat and the surrounding Dhofar mountains. Walk beside the water, enjoy a leisurely boat ride, and stop at scenic viewpoints. Waterfalls and greenery are at their fullest during and just after the Khareef season.', 'اقضِ يومًا في استكشاف وادي دربات وجبال ظفار المحيطة به. امشِ بمحاذاة الماء، واستمتع برحلة هادئة بالقارب، وتوقف عند نقاط المشاهدة. تبلغ الشلالات والخضرة ذروتها خلال موسم الخريف وبعده مباشرة.'),
    highlights: [L('Guided walk through Wadi Darbat', 'مشي برفقة مرشد في وادي دربات'), L('Boat ride on the lake', 'جولة بالقارب في البحيرة'), L('Dhofar mountain viewpoints', 'إطلالات على جبال ظفار')],
    included: [L('Local guide', 'مرشد محلي'), L('Return transport from Salalah', 'النقل ذهابًا وعودة من صلالة'), L('Boat ride and lunch', 'رحلة القارب والغداء')],
    bring: L('Bring comfortable walking shoes and a camera. The landscape changes with the seasons.', 'أحضر حذاءً مريحًا للمشي وكاميرا. تتغير المناظر الطبيعية بتغير الفصول.'),
    badge: null
  },
  {
    id: 'dune-adventure', region: 'wahiba', category: 'adventure', image: 'wahiba-sands', price: 32,
    title: L('Dune Bashing & Sandboarding', 'قيادة الكثبان والتزلج على الرمال'),
    duration: L('4 hours', '4 ساعات'),
    desc: L('Feel the rush of the dunes on an afternoon of desert adventure.', 'عش حماس المغامرة بين الكثبان في عصر مليء بالإثارة الصحراوية.'),
    long: L('Join an experienced desert driver for a thrilling journey over the Wahiba dunes. Learn the basics of sandboarding at a gentle slope, then pause on a high ridge to take in the vast landscape.', 'انضم إلى سائق صحراوي خبير في رحلة مثيرة فوق كثبان وهيبة. تعلّم أساسيات التزلج على الرمال على منحدر لطيف، ثم توقف فوق قمة مرتفعة لتأمل امتداد الصحراء.'),
    highlights: [L('Guided 4x4 dune drive', 'جولة بسيارة دفع رباعي بين الكثبان'), L('Introductory sandboarding session', 'جلسة تعريفية بالتزلج على الرمال'), L('Sunset refreshments', 'مرطبات عند الغروب')],
    included: [L('Experienced desert driver', 'سائق صحراوي خبير'), L('Sandboard and safety briefing', 'لوح التزلج وإرشادات السلامة'), L('Water, dates, and coffee', 'الماء والتمر والقهوة')],
    bring: L('Wear closed shoes and bring sunglasses. This active tour may not suit guests sensitive to bumpy rides.', 'ارتدِ حذاءً مغلقًا وأحضر نظارة شمسية. قد لا تناسب هذه الجولة النشطة من يتأثرون بالطرق الوعرة.'),
    badge: null
  },
  {
    id: 'island-cruise', region: 'damaniyat', category: 'nature', image: 'damaniyat-beach', price: 55,
    title: L('Island Escape by Boat', 'رحلة بحرية إلى الجزر'),
    duration: L('8 hours', '8 ساعات'),
    desc: L('A full day of quiet coves, coastal cruising, and time on the water.', 'يوم كامل بين الخلجان الهادئة والجولات الساحلية والاستمتاع بالبحر.'),
    long: L('Take a slower journey around the Damaniyat Islands. Cruise past limestone cliffs, stop for swimming and optional snorkeling, and share a freshly prepared lunch on board.', 'استمتع برحلة هادئة حول جزر الديمانيات. أبحر بمحاذاة المنحدرات الجيرية، وتوقف للسباحة والغطس السطحي الاختياري، وتناول غداءً طازجًا على متن القارب.'),
    highlights: [L('Scenic cruise along limestone cliffs', 'جولة بحرية بمحاذاة المنحدرات الجيرية'), L('Swimming and optional snorkeling', 'سباحة وغطس سطحي اختياري'), L('Lunch served on board', 'غداء على متن القارب')],
    included: [L('Boat captain and guide', 'قبطان القارب ومرشد'), L('Safety equipment', 'معدات السلامة'), L('Lunch, drinks, and reserve permit', 'الغداء والمشروبات وتصريح المحمية')],
    bring: L('Bring a hat, towel, and dry bag. Landing on the islands is subject to reserve rules.', 'أحضر قبعة ومنشفة وحقيبة مقاومة للماء. يخضع النزول إلى الجزر لقواعد المحمية.'),
    badge: null
  },
  {
    id: 'frankincense', region: 'salalah', category: 'culture', image: 'salalah-frankincense', price: 28,
    title: L('Salalah’s Frankincense Trail', 'درب اللبان في صلالة'),
    duration: L('5 hours', '5 ساعات'),
    desc: L('Trace the stories of ancient trade through heritage sites and fragrant markets.', 'تتبّع حكايات التجارة القديمة بين المواقع التراثية والأسواق العطرة.'),
    long: L('Discover the fragrance that shaped southern Oman. Visit Al Baleed Archaeological Park and its museum, then explore Al Haffa Souq to learn about frankincense, spices, and local craftsmanship.', 'اكتشف العطر الذي شكّل تاريخ جنوب عُمان. زُر مدينة البليد الأثرية ومتحفها، ثم تجوّل في سوق الحافة لتتعرّف على اللبان والتوابل والحرف المحلية.'),
    highlights: [L('Al Baleed Archaeological Park', 'مدينة البليد الأثرية'), L('Frankincense tasting and history', 'التعرّف على اللبان وتاريخه'), L('Walk through Al Haffa Souq', 'جولة مشي في سوق الحافة')],
    included: [L('Cultural guide', 'مرشد ثقافي'), L('Museum entrance', 'دخول المتحف'), L('Transport within Salalah', 'التنقل داخل صلالة')],
    bring: L('Wear modest, comfortable clothing. Museum opening days may affect the itinerary.', 'ارتدِ ملابس محتشمة ومريحة. قد تؤثر أيام فتح المتحف على برنامج الجولة.'),
    badge: null
  },
  {
    id: 'sunrise-walk', region: 'wahiba', category: 'nature', image: 'wahiba-sands', price: 22,
    title: L('Sunrise Among the Dunes', 'شروق الشمس بين الكثبان'),
    duration: L('3 hours', '3 ساعات'),
    desc: L('Watch the first light touch the sand on a gentle morning walk.', 'شاهد أول خيوط الضوء تلامس الرمال خلال جولة مشي صباحية هادئة.'),
    long: L('Start before dawn and walk gently into the desert with a local guide. Learn about desert plants and animal tracks, watch the sunrise, and return for a simple breakfast of dates and fresh bread.', 'ابدأ يومك قبل الفجر وامشِ بهدوء في الصحراء مع مرشد محلي. تعرّف على النباتات الصحراوية وآثار الحيوانات، وشاهد شروق الشمس، ثم عُد لتناول إفطار بسيط من التمر والخبز الطازج.'),
    highlights: [L('Sunrise photography stops', 'توقفات لتصوير شروق الشمس'), L('Introduction to desert ecology', 'مقدمة عن البيئة الصحراوية'), L('Breakfast in the desert', 'إفطار في الصحراء')],
    included: [L('Local walking guide', 'مرشد محلي للمشي'), L('Headlamp', 'مصباح رأس'), L('Breakfast and water', 'الإفطار والماء')],
    bring: L('Bring warm layers for the early morning. The walk starts from the desert camp area.', 'أحضر ملابس دافئة للصباح الباكر. تبدأ جولة المشي من منطقة المخيم الصحراوي.'),
    badge: null
  },
  {
    id: 'island-kayak', region: 'damaniyat', category: 'adventure', image: 'damaniyat-cove', price: 48,
    title: L('Paddle the Island Coves', 'التجديف بين خلجان الجزر'),
    duration: L('5 hours', '5 ساعات'),
    desc: L('Kayak through sheltered waters and explore the islands at your own pace.', 'جدّف في المياه الهادئة واستكشف الجزر على مهلك.'),
    long: L('Travel by boat to the Damaniyat Islands and launch a kayak into sheltered coastal water. A short lesson prepares beginners before the group paddles along the rocky shoreline.', 'انتقل بالقارب إلى جزر الديمانيات وانطلق بقارب الكاياك في المياه الساحلية الهادئة. يهيّئ درس قصير المبتدئين قبل أن تجدّف المجموعة بمحاذاة الشاطئ الصخري.'),
    highlights: [L('Beginner-friendly kayaking lesson', 'درس تجديف مناسب للمبتدئين'), L('Guided paddle along the coast', 'تجديف على امتداد الساحل برفقة مرشد'), L('Time to swim and relax', 'وقت للسباحة والاسترخاء')],
    included: [L('Kayak and paddle', 'قارب كاياك ومجداف'), L('Instructor and safety equipment', 'مدرب ومعدات السلامة'), L('Boat transfer, snacks, and permit', 'النقل بالقارب والوجبات الخفيفة والتصريح')],
    bring: L('Bring quick-drying clothes and sun protection. Participants should be comfortable in the water.', 'أحضر ملابس سريعة الجفاف ووسائل حماية من الشمس. يجب أن يكون المشاركون قادرين على التعامل مع الماء.'),
    badge: null
  },
  {
    id: 'salalah-coast', region: 'salalah', category: 'adventure', image: 'salalah-coast', price: 42,
    title: L('Mountains to the Arabian Sea', 'من الجبال إلى بحر العرب'),
    duration: L('8 hours', '8 ساعات'),
    desc: L('Journey through misty highlands to the sweeping beaches of Al Mughsail.', 'انطلق عبر المرتفعات الضبابية إلى شواطئ المغسيل الواسعة.'),
    long: L('Explore western Dhofar on a scenic day trip. Stop at mountain viewpoints, visit a natural spring, and finish at Al Mughsail Beach, where you can walk along the shore and see the coastal blowholes.', 'استكشف غرب ظفار في رحلة يومية مليئة بالمناظر الطبيعية. توقف عند الإطلالات الجبلية، وزُر عينًا مائية طبيعية، واختم يومك في شاطئ المغسيل، حيث يمكنك المشي على الشاطئ ومشاهدة الفوارات الساحلية.'),
    highlights: [L('Scenic mountain viewpoints', 'إطلالات جبلية خلابة'), L('Natural spring visit', 'زيارة عين مائية طبيعية'), L('Al Mughsail Beach and blowholes', 'شاطئ المغسيل والفوارات')],
    included: [L('Local guide and driver', 'مرشد وسائق محليان'), L('Return transport from Salalah', 'النقل ذهابًا وعودة من صلالة'), L('Lunch and water', 'الغداء والماء')],
    bring: L('Bring a light rain layer during Khareef and stay behind safety barriers near the blowholes.', 'أحضر سترة خفيفة واقية من المطر خلال الخريف، والتزم بالبقاء خلف حواجز السلامة قرب الفوارات.'),
    badge: null
  }
];

const combo = {
  id: 'grand-oman', region: 'combo', category: 'nature', image: 'salalah-lake', price: 320,
  title: L('The Grand Oman Journey', 'رحلة عُمان الكبرى'),
  duration: L('7 days / 6 nights', '7 أيام / 6 ليالٍ'),
  desc: L('Three extraordinary landscapes, brought together in one unhurried journey.', 'ثلاث وجهات استثنائية تجمعها رحلة واحدة هادئة.'),
  long: L('Experience all three regions in a single journey: two days in the Wahiba Sands, two days exploring the coast and Damaniyat Islands, and three days in Salalah. Travel between regions is included in this sample itinerary.', 'استمتع بالمناطق الثلاث في رحلة واحدة: يومان في رمال وهيبة، ويومان لاستكشاف الساحل وجزر الديمانيات، وثلاثة أيام في صلالة. يشمل هذا البرنامج التجريبي التنقل بين المناطق.'),
  highlights: [L('Days 1–2: Wahiba Sands desert camp and dunes', 'اليومان 1–2: المخيم الصحراوي وكثبان رمال وهيبة'), L('Days 3–4: Damaniyat Islands and the coast', 'اليومان 3–4: جزر الديمانيات والساحل'), L('Days 5–7: Salalah’s valleys, coast, and heritage', 'الأيام 5–7: أودية صلالة وسواحلها وتراثها')],
  included: [L('Six nights of accommodation', 'الإقامة لست ليالٍ'), L('Transport between regions', 'التنقل بين المناطق'), L('Guided activities and daily breakfast', 'أنشطة برفقة مرشدين وإفطار يومي')],
  bring: L('Pack for both warm days and cool desert evenings. This is a sample itinerary for demonstration.', 'جهّز ملابس للأيام الدافئة وليالي الصحراء الباردة. هذا برنامج تجريبي لأغراض العرض.'),
  badge: null
};

const allTours = [...tours, combo];

const gallery = [
  { image: 'wahiba-sands', region: 'wahiba', caption: L('Golden light over the Wahiba Sands', 'ضوء ذهبي فوق رمال وهيبة') },
  { image: 'damaniyat', region: 'damaniyat', caption: L('Clear waters of the Damaniyat Islands', 'المياه الصافية في جزر الديمانيات') },
  { image: 'salalah-lake', region: 'salalah', caption: L('Misty morning at Wadi Darbat', 'صباح ضبابي في وادي دربات') },
  { image: 'damaniyat-turtle', region: 'damaniyat', caption: L('A sea turtle in the Damaniyat Islands', 'سلحفاة بحرية في جزر الديمانيات') },
  { image: 'salalah-green', region: 'salalah', caption: L('The lush landscapes of Dhofar', 'مناظر ظفار الخضراء') }
];

const faqs = [
  {
    q: L('Are the prices and bookings on this website real?', 'هل الأسعار والحجوزات في هذا الموقع حقيقية؟'),
    a: L('No. This is a demonstration website. All prices are sample prices. The booking form saves demonstration bookings in this website’s database, which you can view, edit, or cancel on the My bookings page. No real reservation is made and no payment is taken.', 'لا. هذا موقع تجريبي. جميع الأسعار توضيحية. يحفظ نموذج الحجز حجوزات تجريبية في قاعدة بيانات هذا الموقع، ويمكنك عرضها أو تعديلها أو إلغاؤها في صفحة حجوزاتي. لا يتم إنشاء حجز حقيقي أو تحصيل أي مبلغ.')
  },
  {
    q: L('How are prices converted between OMR and USD?', 'كيف يتم تحويل الأسعار بين الريال العُماني والدولار الأمريكي؟'),
    a: L('All sample prices are set in Omani rials. US dollar prices use a fixed conversion of 1 OMR = 2.6008 USD, rounded to two decimal places.', 'جميع الأسعار التوضيحية محددة بالريال العُماني. تُحسب الأسعار بالدولار الأمريكي وفق سعر تحويل ثابت: 1 ريال عُماني = 2.6008 دولار أمريكي، مع التقريب إلى منزلتين عشريتين.')
  },
  {
    q: L('When is the best time to visit?', 'ما أفضل وقت للزيارة؟'),
    a: L('October to April is generally the most comfortable time for desert trips. Island trips depend on sea conditions and reserve closures. Salalah is especially green during the Khareef season, usually from June to September.', 'تكون الفترة من أكتوبر إلى أبريل عادةً الأنسب للرحلات الصحراوية. تعتمد رحلات الجزر على حالة البحر وفترات إغلاق المحمية. وتكتسي صلالة بالخضرة خلال موسم الخريف، عادةً من يونيو إلى سبتمبر.')
  },
  {
    q: L('Can I save experiences and compare them later?', 'هل يمكنني حفظ التجارب ومقارنتها لاحقًا؟'),
    a: L('Yes. Select the heart on any experience to save it, then choose “Saved” in the tour filters. Your saved experiences, language, and currency are stored in this browser.', 'نعم. اختر رمز القلب على أي تجربة لحفظها، ثم اختر «المحفوظة» من خيارات تصفية الجولات. تُحفظ تجاربك ولغتك وعملتك في هذا المتصفح.')
  }
];
