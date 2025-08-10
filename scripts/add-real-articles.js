const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL || 'file:./db/custom.db'
    }
  }
});

const realArticles = [
  {
    title: "فوائد العلاج بالأعشاب الطبيعية",
    titleAr: "فوائد العلاج بالأعشاب الطبيعية",
    content: "Herbal medicine has been used for thousands of years to treat various health conditions. Modern research has confirmed many traditional uses of herbs and continues to discover new benefits. Herbal treatments can be effective for digestive issues, immune system support, stress relief, and many other health concerns. However, it's important to use herbs under professional guidance as they can interact with medications and may not be suitable for everyone.",
    contentAr: "يستخدم العلاج بالأعشاب منذ آلاف السنين لعلاج مختلف الحالات الصحية. أكدت الأبحاث الحديثة العديد من الاستخدامات التقليدية للأعشاب وتستمر في اكتشاف فوائد جديدة. يمكن أن تكون العلاجات العشبية فعالة لمشاكل الهضم ودعم جهاز المناعة وتخفيف التوتر والعديد من الاهتمامات الصحية الأخرى. ومع ذلك، من المهم استخدام الأعشاب تحت إشراف احترافي حيث يمكن أن تتفاعل مع الأدوية وقد لا تكون مناسبة للجميع.",
    excerpt: "Discover the amazing benefits of herbal medicine and how natural herbs can improve your health and wellbeing.",
    excerptAr: "اكتشف الفوائد المذهلة للعلاج بالأعشاب وكيف يمكن للأعشاب الطبيعية أن تحسن صحتك ورفاهيتك.",
    slug: "benefits-of-herbal-medicine",
    isFeatured: true,
    isPopular: true,
    metaTitle: "Benefits of Herbal Medicine - Natural Health Solutions",
    metaDescription: "Learn about the proven benefits of herbal medicine and how natural herbs can support your health journey.",
    metaKeywords: "herbal medicine, natural health, herbs, wellness, alternative medicine",
    categorySlug: "العلاج-بالاعشاب"
  },
  {
    title: "نصائح لتحسين جودة النوم بشكل طبيعي",
    titleAr: "نصائح لتحسين جودة النوم بشكل طبيعي",
    content: "Quality sleep is essential for overall health and wellbeing. Many people struggle with sleep issues, but there are natural ways to improve sleep quality. Creating a consistent sleep schedule, optimizing your sleep environment, practicing relaxation techniques, and avoiding stimulants before bedtime can all contribute to better sleep. Additionally, certain herbs like chamomile, lavender, and valerian root have been shown to promote relaxation and improve sleep quality.",
    contentAr: "النوم الجيد ضروري للصحة والرفاهية العامة. يعاني الكثير من الأشخاص من مشاكل النوم، ولكن هناك طرق طبيعية لتحسين جودة النوم. إنشاء جدول نوم منتظم، وتحسين بيئة نومك، وممارسة تقنيات الاسترخاء، وتجنب المنبهات قبل النوم يمكن أن تساهم جميعها في نوم أفضل. بالإضافة إلى ذلك، أظهرت أعشاب معينة مثل البابونج واللافندر وجذر فاليريان أنها تعزز الاسترخاء وتحسن جودة النوم.",
    excerpt: "Learn natural ways to improve your sleep quality and wake up feeling refreshed and energized.",
    excerptAr: "تعلم طرقاً طبيعية لتحسين جودة نومك واستيقظ وأنت تشعر بالانتعاش والنشاط.",
    slug: "natural-sleep-improvement-tips",
    isFeatured: true,
    isPopular: true,
    metaTitle: "Natural Sleep Improvement Tips - Better Sleep Quality",
    metaDescription: "Discover natural methods to improve your sleep quality and achieve better rest without medication.",
    metaKeywords: "sleep, natural sleep, insomnia, sleep quality, relaxation, herbs",
    categorySlug: "النوم-والاسترخاء"
  },
  {
    title: "التغذية السليمة: دليل شامل للصحة المثلى",
    titleAr: "التغذية السليمة: دليل شامل للصحة المثلى",
    content: "Proper nutrition is the foundation of good health. A balanced diet rich in fruits, vegetables, whole grains, lean proteins, and healthy fats provides the essential nutrients your body needs to function optimally. Understanding macronutrients and micronutrients, practicing portion control, staying hydrated, and limiting processed foods are key components of healthy eating. Additionally, certain foods have specific health benefits, such as anti-inflammatory properties, immune-boosting effects, and heart-protective qualities.",
    contentAr: "التغذية السليمة هي أساس الصحة الجيدة. النظام الغذائي المتوازن الغني بالفواكه والخضروات والحبوب الكاملة والبروتينات الضعيفة والدهون الصحية يوفر العناصر الغذائية الأساسية التي يحتاجها جسمك ليعمل بشكل مثالي. فهم المغذيات الكبيرة والصغيرة، وممارسة التحكم في الحصص، والبقاء رطباً، والحد من الأطعمة المصنعة هي مكونات رئيسية للأكل الصحي. بالإضافة إلى ذلك، تحتوي أطعمة معينة على فوائد صحية محددة، مثل خصائص مضادة للالتهابات، وتأثيرات تعزيز المناعة، وصفات حماية القلب.",
    excerpt: "A comprehensive guide to proper nutrition and how it affects your overall health and wellbeing.",
    excerptAr: "دليل شامل للتغذية السليمة وكيف تؤثر على صحتك ورفاهيتك العامة.",
    slug: "comprehensive-nutrition-guide",
    isFeatured: true,
    isPopular: true,
    metaTitle: "Comprehensive Nutrition Guide - Optimal Health Through Food",
    metaDescription: "Learn about proper nutrition, balanced diets, and how food choices impact your health and wellbeing.",
    metaKeywords: "nutrition, healthy eating, balanced diet, wellness, food, health",
    categorySlug: "التغذية-والصحة"
  },
  {
    title: "إدارة التوتر: تقنيات طبيعية للهدوء الذهني",
    titleAr: "إدارة التوتر: تقنيات طبيعية للهدوء الذهني",
    content: "Stress management is crucial for maintaining both mental and physical health. Chronic stress can lead to numerous health problems, including weakened immune system, digestive issues, and cardiovascular problems. Natural stress management techniques include mindfulness meditation, deep breathing exercises, regular physical activity, spending time in nature, and using adaptogenic herbs. These approaches help regulate the body's stress response and promote a sense of calm and wellbeing.",
    contentAr: "إدارة التوتر ضرورية للحفاظ على الصحة العقلية والجسدية. يمكن أن يؤدي التوتر المزمن إلى العديد من المشاكل الصحية، بما في ذلك ضعف جهاز المناعة، ومشاكل الهضم، ومشاكل القلب والأوعية الدموية. تشمل تقنيات إدارة التوتر الطبيعية التأمل الواعي، وتمارين التنفس العميق، والنشاط البدني المنتظم، وقضاء الوقت في الطبيعة، واستخدام الأعشاب المتكيفة. تساعد هذه الأساليب في تنظيم استجابة الجسم للتوتر وتعزيز الشعور بالهدوء والرفاهية.",
    excerpt: "Discover natural techniques to manage stress and achieve mental calmness and emotional balance.",
    excerptAr: "اكتشف تقنيات طبيعية لإدارة التوتر وتحقيق الهدوء الذهني والتوازن العاطفي.",
    slug: "natural-stress-management-techniques",
    isFeatured: false,
    isPopular: true,
    metaTitle: "Natural Stress Management Techniques - Mental Calmness",
    metaDescription: "Learn effective natural methods to manage stress and achieve emotional balance and mental wellbeing.",
    metaKeywords: "stress management, relaxation, mindfulness, meditation, mental health, wellness",
    categorySlug: "الصحة-النفسية"
  },
  {
    title: "فوائد الزيوت الأساسية للصحة والرفاهية",
    titleAr: "فوائد الزيوت الأساسية للصحة والرفاهية",
    content: "Essential oils have been used for centuries in aromatherapy and natural medicine. These concentrated plant extracts offer numerous health benefits, from stress relief and improved sleep to enhanced immunity and pain relief. Popular essential oils include lavender for relaxation, peppermint for digestion and energy, tea tree for antimicrobial properties, and eucalyptus for respiratory support. When used properly, essential oils can be a valuable addition to your natural health toolkit.",
    contentAr: "تم استخدام الزيوت الأساسية لقرون في العلاج بالروائح والطب الطبيعي. توفر هذه المستخلصات النباتية المركزة فوائد صحية عديدة، من تخفيف التوتر وتحسين النوم إلى تعزيز المناعة وتخفيف الألم. تشمل الزيوت الأساسية الشائعة اللافندر للاسترخاء، والنعناع للهضم والطاقة، وشجرة الشاي للخصائص المضادة للميكروبات، والأوكالبتوس لدعم الجهاز التنفسي. عند استخدامها بشكل صحيح، يمكن أن تكون الزيوت الأساسية إضافة قيمة لمجموعة أدوات صحتك الطبيعية.",
    excerpt: "Explore the amazing benefits of essential oils and how they can enhance your health and wellbeing naturally.",
    excerptAr: "استكشف الفوائد المذهلة للزيوت الأساسية وكيف يمكن أن تعزز صحتك ورفاهيتك بشكل طبيعي.",
    slug: "benefits-of-essential-oils",
    isFeatured: false,
    isPopular: true,
    metaTitle: "Benefits of Essential Oils - Natural Aromatherapy",
    metaDescription: "Discover how essential oils can improve your health, from stress relief to immune support and better sleep.",
    metaKeywords: "essential oils, aromatherapy, natural health, wellness, relaxation, immunity",
    categorySlug: "الزيوت-الطبيعية"
  },
  {
    title: "تمارين اليوغا للمبتدئين: دليل شامل",
    titleAr: "تمارين اليوغا للمبتدئين: دليل شامل",
    content: "Yoga is an ancient practice that combines physical postures, breathing techniques, and meditation to promote overall health and wellbeing. For beginners, starting with basic poses and gradually building strength and flexibility is key. Regular yoga practice can improve flexibility, build muscle strength, reduce stress, enhance mental clarity, and promote better sleep. This guide covers fundamental yoga poses, breathing techniques, and tips for establishing a consistent practice that fits your lifestyle.",
    contentAr: "اليوغا هي ممارسة قديمة تجمع بين الوضعيات الجسدية وتقنيات التنفس والتأمل لتعزيز الصحة والرفاهية العامة. للمبتدئين، البدء بالوضعيات الأساسية وبناء القوة والمرودة تدريجياً هو المفتاح. يمكن لممارسة اليوغا المنتظمة أن تحسن المرونة، وبناء قوة العضلات، وتقليل التوتر، وتعزيز الوضوح الذهني، وتعزيز نوم أفضل. يغطي هذا الدليل الوضعيات الأساسية لليوغا، وتقنيات التنفس، ونصائح لإ establishing ممارسة متسقة تناسب أسلوب حياتك.",
    excerpt: "A beginner's guide to yoga practice, covering basic poses, breathing techniques, and tips for getting started.",
    excerptAr: "دليل المبتدئين لممارسة اليوغا، يغطي الوضعيات الأساسية وتقنيات التنفس ونصائح للبدء.",
    slug: "beginner-yoga-guide",
    isFeatured: false,
    isPopular: true,
    metaTitle: "Beginner Yoga Guide - Start Your Yoga Journey",
    metaDescription: "Learn the basics of yoga practice with this comprehensive guide for beginners, including poses and breathing techniques.",
    metaKeywords: "yoga, beginner yoga, yoga poses, breathing, flexibility, wellness, exercise",
    categorySlug: "الرياضة-واللياقة"
  },
  {
    title: "العلاج بالماء: فوائد الهيدروثيرابي",
    titleAr: "العلاج بالماء: فوائد الهيدروثيرابي",
    content: "Hydrotherapy, or water therapy, is a natural healing method that uses water in various forms and temperatures to treat health conditions and promote wellness. From warm baths and cold compresses to steam rooms and contrast showers, hydrotherapy can improve circulation, reduce pain, boost immune function, and promote relaxation. This ancient practice has been used by many cultures throughout history and continues to be valued in modern integrative medicine for its gentle yet effective healing properties.",
    contentAr: "العلاج المائي أو الهيدروثيرابي هو طريقة علاجية طبيعية تستخدم الماء بأشكال ودرجات حرارة مختلفة لعلاج الحالات الصحية وتعزيز الرفاهية. من الحمامات الدافئة والكمادات الباردة إلى غرف البخار والحمامات المتناوبة، يمكن أن يحسن العلاج المائي الدورة الدموية، ويقلل الألم، ويعزز وظيفة المناعة، ويعزز الاسترخاء. استخدمت هذه الممارسة القديمة من قبل العديد من الثقافات على مر التاريخ وتستمر في أن تكون موضع تقدير في الطب التكاملي الحديث لخصائصها العلاجية اللطيفة والفعالة.",
    excerpt: "Discover the healing power of water therapy and how hydrotherapy can improve your health naturally.",
    excerptAr: "اكتشف القوة العلاجية للعلاج المائي وكيف يمكن للهيدروثيرابي أن تحسن صحتك بشكل طبيعي.",
    slug: "hydrotherapy-benefits",
    isFeatured: false,
    isPopular: false,
    metaTitle: "Hydrotherapy Benefits - Water Therapy for Health",
    metaDescription: "Learn about the healing benefits of hydrotherapy and how water therapy can improve your health naturally.",
    metaKeywords: "hydrotherapy, water therapy, natural healing, wellness, circulation, relaxation",
    categorySlug: "العلاج-بالاعشاب"
  },
  {
    title: "نظام المناعة: كيفية تعزيز دفاعاتك الطبيعية",
    titleAr: "نظام المناعة: كيفية تعزيز دفاعاتك الطبيعية",
    content: "A strong immune system is your body's first line of defense against illness and infection. Natural immune support includes a nutrient-rich diet, regular exercise, adequate sleep, stress management, and specific immune-boosting herbs and supplements. Key nutrients like vitamin C, vitamin D, zinc, and selenium play crucial roles in immune function. Additionally, herbs like echinacea, elderberry, and astragalus have been traditionally used to support immune health and help the body resist infections.",
    contentAr: "نظام المناعة القوي هو خط الدفاع الأول لجسمك ضد المرض والعدوى. يشمل دعم المناعة الطبيعي نظاماً غذائياً غنياً بالمغذيات، وممارسة الرياضة بانتظام، والنوم الكافي، وإدارة التوتر، وأعشاب ومكملات معززة للمناعة محددة. تلعب المغذيات الرئيسية مثل فيتامين C وفيتامين D والزنك والسيلينيوم أدواراً حاسمة في وظيفة المناعة. بالإضافة إلى ذلك، تم استخدام أعشاب مثل إكيناسيا وتوت العليق وأستراغالوس تقليدياً لدعم صحة المناعة ومساعدة الجسم على مقاومة العدوى.",
    excerpt: "Learn natural ways to boost your immune system and strengthen your body's defenses against illness.",
    excerptAr: "تعلم طرقاً طبيعية لتعزيز نظام مناعتك وتقوية دفاعات جسمك ضد المرض.",
    slug: "immune-system-boosting",
    isFeatured: true,
    isPopular: true,
    metaTitle: "Immune System Boosting - Natural Defense Enhancement",
    metaDescription: "Discover natural methods to strengthen your immune system and enhance your body's ability to fight illness.",
    metaKeywords: "immune system, immunity, natural health, wellness, vitamins, herbs, prevention",
    categorySlug: "النوم-والاسترخاء"
  },
  {
    title: "الصحة الهضمية: نصائح لجهاز هضمي صحي",
    titleAr: "الصحة الهضمية: نصائح لجهاز هضمي صحي",
    content: "Digestive health is fundamental to overall wellbeing, as it affects nutrient absorption, immune function, and even mental health. A healthy digestive system relies on a balanced diet rich in fiber, proper hydration, regular exercise, stress management, and a healthy gut microbiome. Probiotic foods, prebiotics, digestive enzymes, and herbs like ginger, peppermint, and fennel can support digestive health. Understanding your body's digestive needs and making appropriate lifestyle choices can prevent many common digestive issues.",
    contentAr: "الصحة الهضمية أساسية للرفاهية العامة، لأنها تؤثر على امتصاص المغذيات ووظيفة المناعة وحتى الصحة العقلية. يعتمد الجهاز الهضمي الصحي على نظام غذائي متوازن غني بالألياف، والترطيب المناسب، وممارسة الرياضة بانتظام، وإدارة التوتر، وميكروبيوم الأمعاء الصحي. يمكن أن تدعم الأطعمة البروبيوتيك، والبريبايوتكس، والإنزيمات الهضمية، والأعشاب مثل الزنجبيل والنعناع والشمر صحة الجهاز الهضمي. فهم احتياجات جسمك الهضمية واختيارات نمط الحياة المناسبة يمكن أن يمنع العديد من مشاكل الجهاز الهضمي الشائعة.",
    excerpt: "Essential tips for maintaining a healthy digestive system and preventing common digestive issues.",
    excerptAr: "نصائح أساسية للحفاظ على جهاز هضمي صحي ومنع مشاكل الجهاز الهضمي الشائعة.",
    slug: "digestive-health-tips",
    isFeatured: false,
    isPopular: true,
    metaTitle: "Digestive Health Tips - Healthy Gut Guide",
    metaDescription: "Learn how to maintain a healthy digestive system through diet, lifestyle, and natural remedies.",
    metaKeywords: "digestive health, gut health, digestion, probiotics, fiber, wellness, nutrition",
    categorySlug: "التغذية-والصحة"
  }
];

const categories = [
  {
    name: "Herbal Medicine",
    nameAr: "العلاج بالأعشاب",
    description: "Natural herbal treatments and remedies",
    slug: "العلاج-بالاعشاب",
    type: "ARTICLE"
  },
  {
    name: "Sleep & Relaxation",
    nameAr: "النوم والاسترخاء",
    description: "Tips for better sleep and relaxation",
    slug: "النوم-والاسترخاء",
    type: "ARTICLE"
  },
  {
    name: "Nutrition & Health",
    nameAr: "التغذية والصحة",
    description: "Healthy eating and nutrition guides",
    slug: "التغذية-والصحة",
    type: "ARTICLE"
  },
  {
    name: "Mental Health",
    nameAr: "الصحة النفسية",
    description: "Mental wellness and psychological health",
    slug: "الصحة-النفسية",
    type: "ARTICLE"
  },
  {
    name: "Natural Oils",
    nameAr: "الزيوت الطبيعية",
    description: "Essential oils and natural remedies",
    slug: "الزيوت-الطبيعية",
    type: "ARTICLE"
  },
  {
    name: "Sports & Fitness",
    nameAr: "الرياضة واللياقة",
    description: "Exercise and physical fitness guides",
    slug: "الرياضة-واللياقة",
    type: "ARTICLE"
  }
];

async function addRealArticles() {
  try {
    console.log('Adding categories to the database...');
    
    // Add categories first
    for (const category of categories) {
      const existingCategory = await prisma.category.findUnique({
        where: { slug: category.slug }
      });
      
      if (existingCategory) {
        console.log(`Category with slug "${category.slug}" already exists. Skipping...`);
        continue;
      }
      
      const createdCategory = await prisma.category.create({
        data: category
      });
      
      console.log(`Created category: "${createdCategory.nameAr}" with ID: ${createdCategory.id}`);
    }
    
    console.log('Adding real articles to the database...');
    
    for (const article of realArticles) {
      // Check if article with this slug already exists
      const existingArticle = await prisma.article.findUnique({
        where: { slug: article.slug }
      });
      
      if (existingArticle) {
        console.log(`Article with slug "${article.slug}" already exists. Skipping...`);
        continue;
      }
      
      // Find the category by slug
      const category = await prisma.category.findUnique({
        where: { slug: article.categorySlug }
      });
      
      if (!category) {
        console.log(`Category with slug "${article.categorySlug}" not found. Skipping article "${article.titleAr}"...`);
        continue;
      }
      
      // Create the article with the category ID
      const articleData = { ...article };
      delete articleData.categorySlug;
      articleData.categoryId = category.id;
      
      const createdArticle = await prisma.article.create({
        data: articleData
      });
      
      console.log(`Created article: "${createdArticle.titleAr}" with ID: ${createdArticle.id}`);
    }
    
    console.log('Successfully added real articles to the database!');
    
    // Display summary
    const totalArticles = await prisma.article.count();
    const totalCategories = await prisma.category.count();
    console.log(`Total articles in database: ${totalArticles}`);
    console.log(`Total categories in database: ${totalCategories}`);
    
  } catch (error) {
    console.error('Error adding articles:', error);
  } finally {
    await prisma.$disconnect();
  }
}

addRealArticles();