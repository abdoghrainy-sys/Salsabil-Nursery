import 'dotenv/config';
import { connectToDatabase, closeDatabaseConnection } from '../api/_lib/db.js';

const INITIAL_CATEGORIES = [
  {
    slug: 'fruit',
    nameAr: 'أشجار مثمرة وحمضيات',
    icon: 'fa-solid fa-lemon',
    sortOrder: 1,
  },
  {
    slug: 'indoor',
    nameAr: 'نباتات زينة داخلية (ظل)',
    icon: 'fa-solid fa-couch',
    sortOrder: 2,
  },
  {
    slug: 'outdoor',
    nameAr: 'أشجار وشجيرات خارجية',
    icon: 'fa-solid fa-tree',
    sortOrder: 3,
  },
  {
    slug: 'herbs',
    nameAr: 'أزهار ونباتات عطرية',
    icon: 'fa-solid fa-spa',
    sortOrder: 4,
  },
  {
    slug: 'supplies',
    nameAr: 'أحواض وتربة وأسمدة',
    icon: 'fa-solid fa-bucket',
    sortOrder: 5,
  },
];

const INITIAL_PLANTS = [
  {
    slug: 'egyptian-mango',
    name: 'المنجة المصرية',
    categorySlug: 'fruit',
    categoryName: 'أشجار مثمرة وحمضيات',
    tag: 'الأكثر طلباً في طرابلس',
    tagClass: 'badge-hot',
    sun: 'شمس مباشرة',
    water: 'ري معتدل منتظم',
    image: 'images/mango.webp',
    desc: 'شتلات المانجو هي نباتات مستديمة الخضرة ذات أوراق جلدية لامعة، تكون باللون البرونزي أو المحمر عند نموها حديثاً ثم تتحول إلى الأخضر الداكن.',
    care: 'اغرسها في مكان مشمس في الجنان، واسقيها كل 2-3 أيام في حرارة الصيف مع تجنب ملامسة الماء للساق.',
    price: null,
    showPrice: false,
    featured: true,
    inStock: true,
  },
  {
    slug: 'thuja',
    name: 'التويا',
    categorySlug: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'أصل القويعة',
    tagClass: 'badge-local',
    sun: 'شمس كاملة',
    water: 'مقاوم جداً للجفاف',
    image: 'images/thuja.webp',
    desc: 'شجرة زينة دائمة الخضرة تنتمي إلى الفصيلة السروية، وتتميز بشكلها الهرمي الجذاب وأحجامها المختلفة المناسبة للأسوار والحدائق.',
    care: 'تحب الأرض المفتوحة والشمس، تسقى في البداية بانتظام حتى تثبت الجذور، وبعدها تتحمل العطش.',
    price: null,
    showPrice: false,
    featured: true,
    inStock: true,
  },
  {
    slug: 'ficus-benjamina',
    name: 'فيكس بنجامينا',
    categorySlug: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'أصل الزينة',
    tagClass: '',
    sun: 'شمس أو نصف ظل',
    water: 'ري معتدل صيفاً',
    image: 'images/ficus-benjamina.webp',
    desc: 'نبات زينة خشبي دائم الخضرة من أكثر النباتات شعبية للزراعة الداخلية والخارجية، ويتوفر منه الشكل الحلزوني وأشكال متعددة في مشتل سلسبيل.',
    care: 'يفضل التربة جيدة التصريف والإضاءة القوية، مع التسميد المتوازن في الربيع والصيف.',
    price: null,
    showPrice: false,
    featured: true,
    inStock: true,
  },
  {
    slug: 'monstera-deliciosa',
    name: 'مونستيرا ديلسيوزا (قفص صدري)',
    categorySlug: 'indoor',
    categoryName: 'نباتات زينة داخلية (ظل)',
    tag: 'فخامة للصالون',
    tagClass: '',
    sun: 'إضاءة غير مباشرة',
    water: 'ري عند جفاف التربة',
    image: 'images/monstera.webp',
    desc: 'نبات استوائي دائم الخضرة اشتهر بأوراقه الكبيرة المقسمة ومظهره المعماري الفريد الذي يضفي لمسة عصرية للصالونات والمكاتب.',
    care: 'ضعه قرب نافذة مضيئة بدون شمس مباشرة حارقة، واسقه عندما يجف أعلى 3 سم من التربة.',
    price: null,
    showPrice: false,
    featured: true,
    inStock: true,
  },
  {
    slug: 'sansevieria-snake-plant',
    name: 'نبات جلد النمر (سانسيفيريا)',
    categorySlug: 'indoor',
    categoryName: 'نباتات زينة داخلية (ظل)',
    tag: 'ينقي هواء الحوش',
    tagClass: '',
    sun: 'تتحمل الظل والشمس',
    water: 'قليل جداً (كل أسبوعين)',
    image: 'images/snake-plant.webp',
    desc: 'أقوى نبتة داخلية بلا منازع! تنقي الجو وتتحمل قلة الإضاءة ونسيان الري، ممتازة لغرف النوم والمكاتب.',
    care: 'ما تسقيهاش إلا لما تجف تربتها بالكامل، وتجنب تجمع المياه في قاعدة الحوض.',
    price: null,
    showPrice: false,
    featured: false,
    inStock: true,
  },
  {
    slug: 'bougainvillea',
    name: 'الجهنمية (المجنونة)',
    categorySlug: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'أزهار طوال العام',
    tagClass: 'badge-hot',
    sun: 'شمس مباشرة قوية',
    water: 'ري معتدل أسبوعياً',
    image: 'images/bougainvillea.webp',
    desc: 'نبات متسلق أو شجيري مزهر شديد التحمل لحرارة الصيف والرياح، يُعد من أبرز نباتات تزيين الأسوار والمداخل بألوانه المبهجة.',
    care: 'كل ما زادت الشمس قلّت الحاجة للماء وزاد التزهير؛ يروى باعتدال عند جفاف سطح التربة.',
    price: null,
    showPrice: false,
    featured: true,
    inStock: true,
  },
  {
    slug: 'italian-cypress',
    name: 'السرو الإيطالي (الشمعة)',
    categorySlug: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'ممتاز للمزارع والأسوار',
    tagClass: 'badge-local',
    sun: 'شمس مباشرة',
    water: 'ري منتظم في البداية',
    image: 'images/italian-cypress.webp',
    desc: 'يتميز بنموه العمودي الضيق والممدود للأعلى بأغصان متراصة تلتف حول الساق؛ مثالي لتحديد مداخل المزارع والحدائق.',
    care: 'يزرع بالقرب من الأسوار أو المداخل في تربة جيدة التصريف، ويتحمل الحرارة والرياح بعد الثبات.',
    price: null,
    showPrice: false,
    featured: false,
    inStock: true,
  },
  {
    slug: 'lemon-cypress-spiral',
    name: 'سرو ليموني حلزوني',
    categorySlug: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'شجيرة فخمة للمداخل',
    tagClass: '',
    sun: 'شمس معتدلة / نصف ظل',
    water: 'ري منتظم',
    image: 'images/lemon-cypress.webp',
    desc: 'شجيرة دائمة الخضرة ومقلمة بشكل حلزوني أنيق ورائحة ليمونية عطرة، مثالية لمداخل الفيلات والمزارع في طرابلس والقويعة.',
    care: 'تتحمل القص والتشكيل للحفاظ على الشكل الحلزوني، وتحتاج لري منتظم دون إغراق.',
    price: null,
    showPrice: false,
    featured: false,
    inStock: true,
  },
  {
    slug: 'damask-rose',
    name: 'ورد الجوري',
    categorySlug: 'herbs',
    categoryName: 'أزهار ونباتات عطرية',
    tag: 'عطر وألوان مبهجة',
    tagClass: 'badge-local',
    sun: 'شمس مباشرة',
    water: 'ري منتظم صيفاً',
    image: 'images/rose.webp',
    desc: 'الورد الأصيل برائحته الزكية وألوانه المتنوعة التي تفتح النفس وتزين الحوش والجنان طوال الموسم.',
    care: 'قص الأزهار الذابلة باستمرار لتحفيز نمو براعم جديدة، ويفضل التسميد الدوري.',
    price: null,
    showPrice: false,
    featured: true,
    inStock: true,
  },
  {
    slug: 'croton',
    name: 'الكروتون الملون',
    categorySlug: 'indoor',
    categoryName: 'نباتات زينة داخلية (ظل)',
    tag: 'ألوان استوائية جذابة',
    tagClass: '',
    sun: 'إضاءة ساطعة غير مباشرة',
    water: 'ري معتدل',
    image: 'images/croton.webp',
    desc: 'نبات زينة استوائي دائم الخضرة يشتهر بأوراقه الجذابة متعددة الألوان (الأصفر والأحمر والأخضر) التي تضفي حيوية للمكان.',
    care: 'يحب الإضاءة الجيدة للحفاظ على ألوان أوراقه، ويسقى عند جفاف سطح التربة.',
    price: null,
    showPrice: false,
    featured: false,
    inStock: true,
  },
  {
    slug: 'royal-palm',
    name: 'النخل الملوكي',
    categorySlug: 'outdoor',
    categoryName: 'أشجار وشجيرات خارجية',
    tag: 'فخامة الحدائق والشوارع',
    tagClass: '',
    sun: 'شمس مباشرة',
    water: 'ري منتظم',
    image: 'images/royal-palm.webp',
    desc: 'نخيل زينة فاخر يتميز بجذعه المستقيم الأملس وسعفه الأخضر الكثيف، يعطي طابعاً راقياً لمداخل المزارع والقصور والاستراحات.',
    care: 'يزرع في تربة عميقة جيدة التصريف بمكان مشمس ومفتوح، ويسقى بانتظام في السنوات الأولى.',
    price: null,
    showPrice: false,
    featured: true,
    inStock: true,
  },
  {
    slug: 'terracotta-pots-set',
    name: 'طقم أحواض فخار تراثية (3 قطع)',
    categorySlug: 'supplies',
    categoryName: 'أحواض وتربة وأسمدة',
    tag: 'تصريف طبيعي ممتاز',
    tagClass: '',
    sun: '—',
    water: 'مسامي وصحي للجذور',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    desc: 'أحواض طينية فخارية تبرد جذور النبتة في حر الصيف وتمنع تعفن الماء، بلون طبيعي هادي يزين جنانك.',
    care: 'مزودة بفتحات تصريف سفلية جاهزة للاستخدام المباشر.',
    price: 65,
    showPrice: false,
    featured: false,
    inStock: true,
  },
];

async function seed() {
  console.log('Connecting to MongoDB Atlas...');
  const { db } = await connectToDatabase();
  const now = new Date();

  const categoriesCol = db.collection('categories');
  const plantsCol = db.collection('plants');
  const inquiriesCol = db.collection('inquiries');

  // Ensure unique indexes to prevent duplicate records
  await categoriesCol.createIndex({ slug: 1 }, { unique: true });
  await plantsCol.createIndex({ slug: 1 }, { unique: true });
  await plantsCol.createIndex({ categorySlug: 1, featured: -1 });
  await inquiriesCol.createIndex({ createdAt: -1 });

  // Idempotent upsert using $setOnInsert so re-running never duplicates or overwrites edits
  const categoryOps = INITIAL_CATEGORIES.map((cat) => ({
    updateOne: {
      filter: { slug: cat.slug },
      update: {
        $setOnInsert: {
          ...cat,
          createdAt: now,
        },
      },
      upsert: true,
    },
  }));

  const plantOps = INITIAL_PLANTS.map((plant) => ({
    updateOne: {
      filter: { slug: plant.slug },
      update: {
        $setOnInsert: {
          ...plant,
          createdAt: now,
          updatedAt: now,
        },
      },
      upsert: true,
    },
  }));

  const catResult = await categoriesCol.bulkWrite(categoryOps);
  const plantResult = await plantsCol.bulkWrite(plantOps);

  const [totalCategories, totalPlants] = await Promise.all([
    categoriesCol.countDocuments(),
    plantsCol.countDocuments(),
  ]);

  console.log('----------------------------------------');
  console.log(`Categories -> Inserted: ${catResult.upsertedCount} | Total in DB: ${totalCategories}`);
  console.log(`Plants     -> Inserted: ${plantResult.upsertedCount} | Total in DB: ${totalPlants}`);
  console.log('Seed completed cleanly without duplicates.');
}

seed()
  .catch((err) => {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDatabaseConnection();
  });
