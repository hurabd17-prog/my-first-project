/* ============================================================
   بيانات المنيو (مصدر واحد للأسعار والأسماء)
   يستخدمها الموقع وصفحة الكاشير. لتغيير سعر أو اسم عدّله هنا فقط.
   ============================================================ */
const products = [
  // المشروبات الساخنة
  ['nescafe', 'نسكافيه', 4000, 'hot', '☕'],
  ['hot-cappuccino', 'كابتشينو', 4000, 'hot', '☕'],
  ['flat-white', 'فلات وايت', 4500, 'hot', '☕'],
  ['cortado', 'كورتادو', 4000, 'hot', '☕'],
  ['hot-chocolate', 'هوت شوكليت', 4000, 'hot', '🍫'],
  ['mocha', 'موكا', 5000, 'hot', '☕'],
  ['caramel-macchiato', 'كراميل مكياتو', 4500, 'hot', '🍯'],
  ['turkish-coffee', 'قهوة تركية', 2000, 'hot', '☕'],
  ['french-coffee', 'قهوة فرنسية', 4000, 'hot', '☕'],
  ['espresso', 'إسبريسو', 3000, 'hot', '☕'],
  ['ristretto', 'ريستريتو', 3500, 'hot', '☕'],
  ['espresso-macchiato', 'إسبريسو ميكاتو', 4000, 'hot', '☕'],
  ['lungo', 'لونغو', 4000, 'hot', '☕'],
  ['americano', 'أمريكانو', 4000, 'hot', '☕'],

  // المشروبات الباردة
  ['iced-vanilla-latte', 'آيس لاتيه فانيلا', 4500, 'cold-coffee', '🧊'],
  ['iced-caramel-latte', 'آيس لاتيه كراميل', 4500, 'cold-coffee', '🧊'],
  ['iced-hazelnut-latte', 'آيس لاتيه بندق', 4500, 'cold-coffee', '🧊'],
  ['iced-spanish-latte', 'آيس لاتيه سبانش', 4500, 'cold-coffee', '🧊'],
  ['iced-coconut-latte', 'آيس لاتيه جوز الهند', 4500, 'cold-coffee', '🥥'],
  ['iced-caramel-macchiato', 'آيس كراميل مكياتو', 4500, 'cold-coffee', '🧊'],
  ['iced-chocolate', 'آيس شوكليت', 4500, 'cold-coffee', '🍫'],
  ['iced-mocha', 'آيس موكا', 5000, 'cold-coffee', '🧊'],
  ['ice-americano', 'آيس أمريكانو', 5000, 'cold-coffee', '🧋'],

  // السموذيات
  ['mango-smoothie', 'سموذي مانجو', 5000, 'smoothies', '🥭'],
  ['strawberry-smoothie', 'سموذي فراولة', 5000, 'smoothies', '🍓'],
  ['blueberry-smoothie', 'سموذي توت أزرق', 5000, 'smoothies', '🫐'],
  ['mango-strawberry-smoothie', 'سموذي مانجو وفراولة (ميكس)', 5000, 'smoothies', '🍓'],
  ['passion-smoothie', 'سموذي باشن فروت', 5000, 'smoothies', '🍹'],
  ['passion-strawberry-smoothie', 'سموذي باشن فروت ستروبيري', 5000, 'smoothies', '🍓'],
  ['tropical-smoothie', 'سموذي تروبيكال', 5000, 'smoothies', '🍍'],

  // الفرابيه
  ['frappe-vanilla-blueberry', 'فرابيه فانيلا بلو بيري', 5000, 'frappe', '🫐'],
  ['frappe-strawberry', 'فرابيه فراولة', 5000, 'frappe', '🍓'],
  ['frappe-pistachio', 'فرابيه بستاشيو', 5000, 'frappe', '🥤'],
  ['frappe-lotus', 'فرابيه لوتس', 5000, 'frappe', '🍪'],
  ['frappe-mocha', 'فرابيه موكا', 5000, 'frappe', '🥤'],
  ['frappe-white-mocha', 'فرابيه وايت موكا', 5000, 'frappe', '🥤'],
  ['frappe-caramel', 'فرابيه كراميل', 5000, 'frappe', '🍯'],

  // الموهيتو
  ['mojito-strawberry', 'موهيتو فراولة', 5000, 'mojito', '🍓'],
  ['mojito-blueberry', 'موهيتو توت أزرق', 5000, 'mojito', '🫐'],
  ['mojito-summer-fresh', 'موهيتو سمر فرش', 5000, 'mojito', '🍋'],
  ['mojito-mango', 'موهيتو مانجو', 5000, 'mojito', '🥭'],
  ['mojito-pomegranate', 'موهيتو رمان', 5000, 'mojito', '🍹'],
  ['mojito-passion', 'موهيتو باشن فروت', 5000, 'mojito', '🍹']
].map(([id, name, price, category, icon]) => ({
  id,
  name,
  price,
  category,
  icon
}));


// ===== English names (عدّل أي اسم من هنا) =====
const EN_NAMES = {
  'nescafe': 'Nescafé', 'hot-cappuccino': 'Cappuccino', 'flat-white': 'Flat White', 'cortado': 'Cortado',
  'hot-chocolate': 'Hot Chocolate', 'mocha': 'Mocha', 'caramel-macchiato': 'Caramel Macchiato',
  'turkish-coffee': 'Turkish Coffee', 'french-coffee': 'French Coffee', 'espresso': 'Espresso',
  'ristretto': 'Ristretto', 'espresso-macchiato': 'Espresso Macchiato', 'lungo': 'Lungo', 'americano': 'Americano',
  'iced-vanilla-latte': 'Iced Vanilla Latte', 'iced-caramel-latte': 'Iced Caramel Latte',
  'iced-hazelnut-latte': 'Iced Hazelnut Latte', 'iced-spanish-latte': 'Iced Spanish Latte',
  'iced-coconut-latte': 'Iced Coconut Latte', 'iced-caramel-macchiato': 'Iced Caramel Macchiato',
  'iced-chocolate': 'Iced Chocolate', 'iced-mocha': 'Iced Mocha', 'ice-americano': 'Iced Americano',
  'mango-smoothie': 'Mango Smoothie', 'strawberry-smoothie': 'Strawberry Smoothie',
  'blueberry-smoothie': 'Blueberry Smoothie', 'mango-strawberry-smoothie': 'Mango & Strawberry Smoothie (Mix)',
  'passion-smoothie': 'Passion Fruit Smoothie', 'passion-strawberry-smoothie': 'Passion Fruit Strawberry Smoothie',
  'tropical-smoothie': 'Tropical Smoothie',
  'frappe-vanilla-blueberry': 'Vanilla Blueberry Frappé', 'frappe-strawberry': 'Strawberry Frappé',
  'frappe-pistachio': 'Pistachio Frappé', 'frappe-lotus': 'Lotus Frappé', 'frappe-mocha': 'Mocha Frappé',
  'frappe-white-mocha': 'White Mocha Frappé', 'frappe-caramel': 'Caramel Frappé',
  'mojito-strawberry': 'Strawberry Mojito', 'mojito-blueberry': 'Blueberry Mojito',
  'mojito-summer-fresh': 'Summer Fresh Mojito', 'mojito-mango': 'Mango Mojito',
  'mojito-pomegranate': 'Pomegranate Mojito', 'mojito-passion': 'Passion Fruit Mojito'
};
