// ---------------------------------------------------------------------------
// Cafe Hannah — complete menu
//
// Source: Cafe Hannah's published menu on Swiggy Dineout
// (swiggy.com/restaurants/mumbai/borivali/cafe-hannah-1384175/dineout/menu),
// read in December 2026. Every dish name and price below comes from the
// café's own menu pages (Food 5 pages, Beverage 4 pages, Dessert 1 page).
// Prices may change — confirm at the café.
//
// Descriptions ("What's in it") are short, general tasting notes written for
// this site; they are not official café copy. Items with `detail` (calories,
// protein) or `steps` (Build Your Own Bowl) use the café's own menu text.
// Photos are placeholders — see menuImages.js and CREDITS.md.
//
// How to edit an item:
//   • name        — item name as printed on the menu
//   • description — one short line shown in the row and dish card
//   • price       — single price in ₹
//   • prices      — two or more prices when the menu lists them together
//   • variants    — named options with their own price, e.g. { label, price }
//   • veg         — true / false only where the menu makes it clear.
//                   Leave it out when the menu does not say.
//   • detail      — short note from the menu (approximate kcal, protein)
//   • steps       — Build Your Own Bowl steps
//   • pairWith    — optional "Goes well with" ids (see getPairings below)
// ---------------------------------------------------------------------------

import americanoImg from '../assets/images/americano.webp'
import icedCoffeeImg from '../assets/images/iced-coffee.webp'
import matchaLatteImg from '../assets/images/matcha-latte.webp'
import hotChocolateImg from '../assets/images/hot-chocolate.webp'

const VEG = true
const NON_VEG = false

export const menuCategories = [
  {
    id: 'coffee',
    label: 'Coffee',
    icon: 'coffee',
    subtitle: 'Espresso, lattes, frappés & cold brews',
    groups: [
      { id: 'hot', label: 'Too hot to handle' },
      { id: 'cold', label: 'Cooler than your ex' },
    ],
  },
  {
    id: 'matcha',
    label: 'Matcha & Shakes',
    icon: 'leaf',
    subtitle: 'Matcha Bar & milkshakes',
    groups: [
      { id: 'matcha-bar', label: 'Matcha Bar' },
      { id: 'milkshakes', label: 'Milkshakes' },
    ],
  },
  {
    id: 'coolers',
    label: 'Coolers',
    icon: 'citrus',
    subtitle: 'Anti-Caffeine — mojitos, slushes & ice teas',
  },
  {
    id: 'smoothies',
    label: 'Smoothies',
    icon: 'blend',
    subtitle: 'Blended fresh, one glass at a time',
  },
  {
    id: 'dakshin',
    label: 'Dakshin',
    icon: 'utensils',
    subtitle: 'South Indian breakfast',
    note: 'Breakfast timing: 8 am – 12 pm',
  },
  {
    id: 'bowls',
    label: 'Power Plates',
    icon: 'salad',
    subtitle: 'Protein bowls, plates & build your own bowl',
  },
  {
    id: 'munchies',
    label: 'Munchies',
    icon: 'sandwich',
    subtitle: 'Fries, toasts, sandwiches & shareables',
    groups: [
      { id: 'no-meat', label: 'No Meat' },
      { id: 'no-greens', label: 'No Greens' },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    icon: 'cake',
    subtitle: 'Sweet Cravings · Just for you',
  },
  {
    id: 'addons',
    label: 'Add-ons',
    icon: 'plus',
    subtitle: 'Milk, toppings, dips & protein boosts',
  },
]

export const menuItems = [
  // ============================== Coffee — hot ==============================
  {
    id: 'espresso',
    category: 'coffee',
    group: 'hot',
    name: 'Espresso',
    description: 'A short, strong shot of coffee with a rich golden crema.',
    price: 129,
  },
  {
    id: 'americano',
    category: 'coffee',
    group: 'hot',
    name: 'Americano',
    description: 'Espresso diluted with hot water for a smooth, bold black coffee.',
    price: 179,
  },
  {
    id: 'cappuccino',
    category: 'coffee',
    group: 'hot',
    name: 'Cappuccino',
    description: 'Espresso topped with steamed milk and a thick layer of silky foam.',
    price: 199,
  },
  {
    id: 'cafe-latte',
    category: 'coffee',
    group: 'hot',
    name: 'Cafe Latte',
    description: 'Espresso with plenty of steamed milk and a thin cap of foam.',
    price: 219,
  },
  {
    id: 'cafe-mocha',
    category: 'coffee',
    group: 'hot',
    name: 'Cafe Mocha',
    description: 'Espresso and chocolate blended with steamed milk.',
    price: 249,
  },
  {
    id: 'flat-white',
    category: 'coffee',
    group: 'hot',
    name: 'Flat White',
    description: 'A double shot of espresso with velvety micro-foam milk.',
    price: 239,
  },
  {
    id: 'irish-coffee',
    category: 'coffee',
    group: 'hot',
    name: 'Irish Coffee',
    description: 'Hot coffee with Irish cream flavour and a soft cream top.',
    price: 279,
  },
  {
    id: 'turkish-latte',
    category: 'coffee',
    group: 'hot',
    name: 'Turkish Latte',
    description: 'A spiced latte with Turkish coffee notes and steamed milk.',
    price: 309,
  },
  {
    id: 'hot-chocolate',
    category: 'coffee',
    group: 'hot',
    name: 'Hot Chocolate',
    description: 'Rich melted chocolate stirred into hot milk.',
    price: 299,
  },
  {
    id: 'macchiato',
    category: 'coffee',
    group: 'hot',
    name: 'Macchiato',
    description: 'An espresso shot marked with a small spoon of milk foam.',
    price: 179,
  },
  {
    id: 'cortado',
    category: 'coffee',
    group: 'hot',
    name: 'Cortado',
    description: 'Espresso cut with an equal amount of warm steamed milk.',
    price: 189,
  },
  {
    id: 'affogato',
    category: 'coffee',
    group: 'hot',
    name: 'Affogato',
    description: 'A scoop of vanilla ice cream drowned in hot espresso.',
    price: 239,
    pairWith: ['truffle-brownie', 'espresso', 'mini-cupcakes'],
  },

  // ============================= Coffee — cold =============================
  {
    id: 'iced-americano',
    category: 'coffee',
    group: 'cold',
    name: 'Iced Americano',
    description: 'Chilled espresso and cold water poured over ice.',
    price: 189,
  },
  {
    id: 'sunrise-americano',
    category: 'coffee',
    group: 'cold',
    name: 'Sunrise Americano',
    description: 'Iced black coffee with a bright citrus-orange twist.',
    price: 229,
  },
  {
    id: 'cranberry-espresso',
    category: 'coffee',
    group: 'cold',
    name: 'Cranberry Espresso',
    description: 'Cold espresso shaken with tart cranberry.',
    price: 259,
  },
  {
    id: 'coffee-honey-lemonade',
    category: 'coffee',
    group: 'cold',
    name: 'Coffee Honey Lemonade',
    description: 'Cold coffee with honey and fresh lemon over ice.',
    price: 259,
  },
  {
    id: 'espresso-bomb',
    category: 'coffee',
    group: 'cold',
    name: 'Espresso Bomb',
    description: 'Chilled espresso poured over ice cream for a dessert-style drink.',
    price: 269,
  },
  {
    id: 'coffeebull',
    category: 'coffee',
    group: 'cold',
    name: 'CoffeeBull',
    description: 'Coffee with an energy-drink kick, served cold over ice.',
    price: 279,
  },
  {
    id: 'classic-cold-coffee',
    category: 'coffee',
    group: 'cold',
    name: 'Classic Cold Coffee',
    description: 'Thick, frothy blended coffee with milk and sugar.',
    price: 239,
  },
  {
    id: 'iced-latte',
    category: 'coffee',
    group: 'cold',
    name: 'Iced Latte',
    description: 'Espresso and cold milk poured over ice.',
    price: 259,
  },
  {
    id: 'spanish-latte',
    category: 'coffee',
    group: 'cold',
    name: 'Spanish Latte',
    description: 'Iced latte sweetened with condensed milk.',
    price: 289,
  },
  {
    id: 'red-velvet-latte',
    category: 'coffee',
    group: 'cold',
    name: 'Red Velvet Latte',
    description: 'A creamy red velvet latte with a soft cocoa finish.',
    price: 299,
  },
  {
    id: 'iced-caramel-mocha',
    category: 'coffee',
    group: 'cold',
    name: 'Iced Caramel Mocha',
    description: 'Iced mocha with chocolate, coffee and a caramel swirl.',
    price: 289,
  },
  {
    id: 'vanilla-frappe',
    category: 'coffee',
    group: 'cold',
    name: 'Vanilla Frappé',
    description: 'Blended ice, milk and vanilla with coffee, topped with cream.',
    price: 279,
  },
  {
    id: 'brownie-frappe',
    category: 'coffee',
    group: 'cold',
    name: 'Brownie Frappé',
    description: 'A blended coffee frappé with brownie pieces.',
    price: 329,
  },
  {
    id: 'chocolate-frappe',
    category: 'coffee',
    group: 'cold',
    name: 'Chocolate Frappé',
    description: 'Blended chocolate and coffee with a thick icy texture.',
    price: 299,
  },
  {
    id: 'barista-blast',
    category: 'coffee',
    group: 'cold',
    name: 'Barista Blast',
    description: 'A house cold coffee blend, chilled and creamy.',
    price: 249,
  },
  {
    id: 'signature-cold-coffee',
    category: 'coffee',
    group: 'cold',
    name: 'Signature Cold Coffee',
    description: 'The café’s own cold coffee recipe, blended thick and frothy.',
    price: 279,
  },
  {
    id: 'vietnamese-cold-brew',
    category: 'coffee',
    group: 'cold',
    name: 'Vietnamese Cold Brew',
    description: 'Slow-steeped cold coffee with sweetened condensed milk.',
    price: 289,
  },

  // ============================= Matcha Bar ================================
  {
    id: 'matcha-latte',
    category: 'matcha',
    group: 'matcha-bar',
    name: 'Matcha Latte',
    description: 'Whisked matcha green tea stirred into steamed milk.',
    price: 279,
  },
  {
    id: 'iced-matcha-latte',
    category: 'matcha',
    group: 'matcha-bar',
    name: 'Iced Matcha Latte',
    description: 'Chilled matcha and milk poured over ice.',
    price: 299,
  },
  {
    id: 'coconut-cloud-matcha',
    category: 'matcha',
    group: 'matcha-bar',
    name: 'Coconut Cloud Matcha',
    description: 'Matcha latte with coconut milk for a light, creamy finish.',
    price: 349,
  },
  {
    id: 'banana-cloud-matcha',
    category: 'matcha',
    group: 'matcha-bar',
    name: 'Banana Cloud Matcha',
    description: 'Matcha blended with banana and milk.',
    price: 369,
  },
  {
    id: 'strawberry-iced-matcha',
    category: 'matcha',
    group: 'matcha-bar',
    name: 'Strawberry Iced Matcha',
    description: 'Iced matcha layered with sweet strawberry.',
    price: 359,
  },
  {
    id: 'blueberry-iced-matcha',
    category: 'matcha',
    group: 'matcha-bar',
    name: 'Blueberry Iced Matcha',
    description: 'Iced matcha with blueberry compote.',
    price: 379,
  },
  {
    id: 'mango-iced-matcha',
    category: 'matcha',
    group: 'matcha-bar',
    name: 'Mango Iced Matcha',
    description: 'Iced matcha with sweet mango.',
    price: 399,
  },
  {
    id: 'turkish-matcha-latte',
    category: 'matcha',
    group: 'matcha-bar',
    name: 'Turkish Matcha Latte',
    description: 'A spiced matcha latte with warm Turkish-style notes.',
    price: 419,
  },
  {
    id: 'caribbean-matcha',
    category: 'matcha',
    group: 'matcha-bar',
    name: 'Caribbean Matcha',
    description: 'Iced matcha with a tropical fruit twist.',
    price: 379,
  },
  {
    id: 'matcha-sunrise-shots',
    category: 'matcha',
    group: 'matcha-bar',
    name: 'Matcha Sunrise Shots',
    description: 'Light matcha shots layered with citrus and a touch of sweetness.',
    price: 319,
  },

  // ============================= Milkshakes ================================
  {
    id: 'kit-kat-milkshake',
    category: 'matcha',
    group: 'milkshakes',
    name: 'Kit-Kat Milkshake',
    description: 'Thick chocolate milkshake blended with Kit-Kat pieces.',
    price: 239,
  },
  {
    id: 'oreo-milkshake',
    category: 'matcha',
    group: 'milkshakes',
    name: 'Oreo Milkshake',
    description: 'Chilled vanilla milkshake blended with Oreo cookies.',
    price: 249,
  },
  {
    id: 'belgian-chocolate-milkshake',
    category: 'matcha',
    group: 'milkshakes',
    name: 'Belgian Chocolate Milkshake',
    description: 'Thick chocolate milkshake made with dark Belgian chocolate.',
    price: 279,
  },
  {
    id: 'naughty-nutella',
    category: 'matcha',
    group: 'milkshakes',
    name: 'Naughty Nutella',
    description: 'Blended chocolate-hazelnut milkshake with Nutella.',
    price: 299,
  },
  {
    id: 'strawberry-milkshake',
    category: 'matcha',
    group: 'milkshakes',
    name: 'Strawberry Milkshake',
    description: 'Thick, creamy strawberry milkshake.',
    price: 269,
  },

  // =============================== Coolers =================================
  {
    id: 'virgin-mojito',
    category: 'coolers',
    name: 'Virgin Mojito',
    description: 'Mint, lime and soda over ice — fresh and fizzy.',
    price: 219,
  },
  {
    id: 'passion-mojito',
    category: 'coolers',
    name: 'Passion Mojito',
    description: 'Classic mint and lime mojito with passion fruit.',
    price: 229,
  },
  {
    id: 'orange-mojito',
    category: 'coolers',
    name: 'Orange Mojito',
    description: 'Mint and lime mojito with orange.',
    price: 229,
  },
  {
    id: 'strawberry-mojito',
    category: 'coolers',
    name: 'Strawberry Mojito',
    description: 'Mint mojito blended with strawberry.',
    price: 239,
  },
  {
    id: 'spicy-guava-mojito',
    category: 'coolers',
    name: 'Spicy Guava Mojito',
    description: 'Guava, mint and lime with a chilli-spice kick.',
    price: 249,
  },
  {
    id: 'kiwi-mint-mojito',
    category: 'coolers',
    name: 'Kiwi Mint Mojito',
    description: 'Kiwi, mint and lime with soda over ice.',
    price: 249,
  },
  {
    id: 'kala-khatta-slush',
    category: 'coolers',
    name: 'Kala Khatta Slush',
    description: 'Sweet-tangy kala khatta syrup blended into an icy slush.',
    price: 189,
  },
  {
    id: 'strawberry-slush',
    category: 'coolers',
    name: 'Strawberry Slush',
    description: 'Frozen strawberry drink with a soft icy texture.',
    price: 199,
  },
  {
    id: 'watermelon-slush',
    category: 'coolers',
    name: 'Watermelon Slush',
    description: 'Fresh watermelon blended with ice into a cold slush.',
    price: 209,
  },
  {
    id: 'mulberry-slush',
    category: 'coolers',
    name: 'Mulberry Slush',
    description: 'Sweet mulberry syrup blended with ice.',
    price: 219,
  },
  {
    id: 'lemon-ice-tea',
    category: 'coolers',
    name: 'Lemon Ice Tea',
    description: 'Chilled brewed tea with lemon.',
    price: 199,
  },
  {
    id: 'peach-ice-tea',
    category: 'coolers',
    name: 'Peach Ice Tea',
    description: 'Iced tea with sweet peach.',
    price: 219,
  },
  {
    id: 'watermelon-ice-tea',
    category: 'coolers',
    name: 'Watermelon Ice Tea',
    description: 'Iced tea with fresh watermelon.',
    price: 239,
  },

  // ============================== Smoothies ================================
  {
    id: 'berry-blast-smoothie',
    category: 'smoothies',
    name: 'Berry Blast Smoothie',
    description: 'Mixed berries blended with milk or juice for a thick shake.',
    price: 339,
  },
  {
    id: 'mango-fit-smoothie',
    category: 'smoothies',
    name: 'Mango Fit Smoothie',
    description: 'Mango blended with a light, creamy base.',
    price: 319,
  },
  {
    id: 'avocado-smoothie',
    category: 'smoothies',
    name: 'Avocado Smoothie',
    description: 'Creamy avocado blended with milk into a filling smoothie.',
    price: 329,
  },
  {
    id: 'banana-almond-oats-smoothie',
    category: 'smoothies',
    name: 'Banana Almond Oats Smoothie',
    description: 'Banana, oats and almond milk blended smooth.',
    price: 339,
  },
  {
    id: 'signature-arabian-smoothie',
    category: 'smoothies',
    name: 'Signature Arabian Smoothie',
    description: 'House signature smoothie, blended thick and creamy.',
    price: 379,
  },

  // =============================== Dakshin =================================
  {
    id: 'idli',
    category: 'dakshin',
    name: 'Idli',
    description: 'Soft steamed rice cakes, served with sambhar and chutney.',
    price: 149,
    pairWith: ['medu-vada', 'masala-dosa', 'classic-cold-coffee'],
  },
  {
    id: 'ghee-podi-idli',
    category: 'dakshin',
    name: 'Ghee Podi Idli',
    description: 'Mini idli tossed in ghee and gunpowder podi.',
    price: 189,
  },
  {
    id: 'medu-vada',
    category: 'dakshin',
    name: 'Medu Vada',
    description: 'Crisp-fried lentil doughnuts with a soft centre.',
    price: 149,
  },
  {
    id: 'paniyaram',
    category: 'dakshin',
    name: 'Paniyaram',
    description: 'Pan-fried batter dumplings, crisp outside and fluffy inside.',
    price: 159,
  },
  {
    id: 'plain-dosa',
    category: 'dakshin',
    name: 'Plain Dosa',
    description: 'Thin, crisp rice crepe served with chutney and sambhar.',
    price: 129,
    pairWith: ['medu-vada', 'classic-cold-coffee', 'hot-chocolate'],
  },
  {
    id: 'masala-dosa',
    category: 'dakshin',
    name: 'Masala Dosa',
    description: 'Crisp dosa filled with spiced potato masala.',
    price: 179,
    pairWith: ['medu-vada', 'classic-cold-coffee', 'hot-chocolate'],
  },
  {
    id: 'ghee-podi-dosa',
    category: 'dakshin',
    name: 'Ghee Podi Dosa',
    description: 'Dosa brushed with ghee and spiced podi powder.',
    price: 219,
  },
  {
    id: 'onion-uttapa',
    category: 'dakshin',
    name: 'Onion Uttapa',
    description: 'Thick rice-flour pancake topped with onion and coriander.',
    price: 189,
  },
  {
    id: 'masala-uttapa',
    category: 'dakshin',
    name: 'Masala Uttapa',
    description: 'Soft uttapa layered with spiced vegetable masala.',
    price: 219,
  },
  {
    id: 'sponge-set-dosa',
    category: 'dakshin',
    name: 'Sponge Set Dosa',
    description: 'Soft, thick set dosas served in a stack.',
    price: 229,
  },

  // ============================= Power Plates ==============================
  {
    id: 'grilled-chicken-power-bowl',
    category: 'bowls',
    name: 'Grilled Chicken Power Bowl',
    description: '150 g grilled chicken, quinoa, sautéed veggies, herb dressing.',
    detail: '~450–500 kcal · Protein ~40 g · Carbs ~35 g · Fats ~12 g',
    price: 389,
    veg: NON_VEG,
    dietLabel: 'Non-vegetarian',
    pairWith: ['lemon-ice-tea', 'virgin-mojito', 'hot-chocolate'],
  },
  {
    id: 'paneer-protein-bowl',
    category: 'bowls',
    name: 'Paneer Protein Bowl',
    description: '150 g grilled paneer, quinoa, greens, mint yogurt dip.',
    detail: '~520–580 kcal · Protein ~28 g · Carbs ~30 g · Fats ~30 g',
    price: 369,
    veg: VEG,
  },
  {
    id: 'egg-avocado-bowl',
    category: 'bowls',
    name: 'Egg & Avocado Bowl',
    description: 'Boiled eggs, smashed avocado, multigrain base.',
    detail: '~400–450 kcal · Protein ~18–22 g · Carbs ~30 g · Fats ~22 g',
    price: 349,
    veg: NON_VEG,
    dietLabel: 'Contains egg',
  },
  {
    id: 'herb-grilled-chicken',
    category: 'bowls',
    name: 'Herb Grilled Chicken',
    description: '200 g chicken + sautéed veggies.',
    detail: '~350–400 kcal · Protein ~55 g · Carbs ~10–12 g · Fats ~10 g',
    price: 379,
    veg: NON_VEG,
    dietLabel: 'Non-vegetarian',
  },
  {
    id: 'tofu-steak',
    category: 'bowls',
    name: 'Tofu Steak',
    description: 'Grilled tofu + stir-fried veggies.',
    detail: '~300–350 kcal · Protein ~18–22 g · Carbs ~12–15 g · Fats ~18 g',
    price: 359,
    veg: VEG,
    dietLabel: 'Vegan',
  },
  {
    id: 'build-your-own-bowl',
    category: 'bowls',
    name: 'Build Your Own Bowl',
    description:
      'Customize your fuel, your way. Base bowl includes oats + milk + 2 fruits + 2 toppings + 1 sweetener.',
    price: 329,
    pairWith: ['almond-milk', 'oat-milk', 'espresso-shot'],
    steps: [
      'Base (included): classic milk oats · almond milk oats (+₹85) · water-based oats, low cal. Standard portion 50 g oats.',
      'Sweetener (1 included): honey · jaggery (desi option) · stevia (zero cal).',
      'Fruits (2 included): banana · apple · pomegranate · mango (+₹75, seasonal) · mixed berries (+₹75).',
      'Toppings (2 included): peanut butter · chia & flax seeds · pumpkin & sunflower seeds · dark chocolate chips · dry fruits (+₹75).',
      'Protein boost (extra): Greek yogurt 100 g (+₹80) · peanut butter extra 20 g (+₹40).',
    ],
  },

  // ========================== Munchies — No Meat ===========================
  {
    id: 'french-fries',
    category: 'munchies',
    group: 'no-meat',
    name: 'French Fries',
    description: 'Golden-fried potato fries, salted.',
    price: 149,
    veg: VEG,
    variants: [
      { label: 'Peri Peri', price: 179 },
      { label: 'Cheese', price: 209 },
    ],
    pairWith: ['classic-cold-coffee', 'virgin-mojito', 'cheese-peri-nachos'],
  },
  {
    id: 'spring-tarts',
    category: 'munchies',
    group: 'no-meat',
    name: 'Spring Tarts',
    description: 'Crisp pastry rolls with a spiced vegetable filling.',
    price: 169,
    veg: VEG,
  },
  {
    id: 'cheese-peri-nachos',
    category: 'munchies',
    group: 'no-meat',
    name: 'Cheese-Peri Nachos',
    description: 'Corn chips topped with melted cheese and peri-peri spice.',
    price: 219,
    veg: VEG,
    pairWith: ['virgin-mojito', 'classic-cold-coffee', 'french-fries'],
  },
  {
    id: 'chilli-garlic-potato-shots',
    category: 'munchies',
    group: 'no-meat',
    name: 'Chilli Garlic Potato Shots',
    description: 'Bite-size fried potato pieces tossed in chilli garlic.',
    price: 189,
    veg: VEG,
  },
  {
    id: 'cheese-balls',
    category: 'munchies',
    group: 'no-meat',
    name: 'Cheese Balls',
    description: 'Crisp breaded balls with a molten cheese centre.',
    price: 199,
    veg: VEG,
  },
  {
    id: 'garlic-bread',
    category: 'munchies',
    group: 'no-meat',
    name: 'Garlic Bread',
    description: 'Toasted bread with garlic butter and herbs.',
    price: 189,
    veg: VEG,
    variants: [{ label: 'Cheese', price: 249 }],
  },
  {
    id: 'cheese-chilli-toast',
    category: 'munchies',
    group: 'no-meat',
    name: 'Cheese Chilli Toast',
    description: 'Toast topped with cheese and green chilli.',
    price: 269,
    veg: VEG,
  },
  {
    id: 'paneer-spring-grill-sandwich',
    category: 'munchies',
    group: 'no-meat',
    name: 'Paneer Spring Grill Sandwich',
    description: 'Grilled sandwich filled with spiced paneer and crunchy vegetables.',
    price: 319,
    veg: VEG,
  },
  {
    id: 'guacamole-toast',
    category: 'munchies',
    group: 'no-meat',
    name: 'Guacamole Toast',
    description: 'Toasted bread topped with smashed avocado and lime.',
    price: 359,
    veg: VEG,
  },

  // ========================= Munchies — No Greens ==========================
  {
    id: 'chicken-nuggets',
    category: 'munchies',
    group: 'no-greens',
    name: 'Chicken Nuggets',
    description: 'Breaded, crisp-fried chicken nuggets.',
    price: 239,
    veg: NON_VEG,
    dietLabel: 'Non-vegetarian',
  },
  {
    id: 'chicken-strips',
    category: 'munchies',
    group: 'no-greens',
    name: 'Chicken Strips',
    description: 'Crispy fried chicken strips.',
    price: 259,
    veg: NON_VEG,
    dietLabel: 'Non-vegetarian',
  },
  {
    id: 'the-chick-affair',
    category: 'munchies',
    group: 'no-greens',
    name: 'The Chick Affair',
    description: 'Crisp, savoury chicken bites.',
    price: 269,
    veg: NON_VEG,
    dietLabel: 'Non-vegetarian',
  },
  {
    id: 'chicken-pepperoni-garlic-bread',
    category: 'munchies',
    group: 'no-greens',
    name: 'Chicken Pepperoni Garlic Bread',
    description: 'Garlic bread topped with chicken pepperoni and cheese.',
    price: 289,
    veg: NON_VEG,
    dietLabel: 'Non-vegetarian',
  },
  {
    id: 'ham-cheese-sandwich',
    category: 'munchies',
    group: 'no-greens',
    name: 'Ham & Cheese Sandwich',
    description: 'Sliced ham and cheese in a soft sandwich.',
    price: 219,
    veg: NON_VEG,
    dietLabel: 'Contains ham',
  },
  {
    id: 'chicken-spring-grill-sandwich',
    category: 'munchies',
    group: 'no-greens',
    name: 'Chicken Spring Grill Sandwich',
    description: 'Grilled sandwich with chicken and crunchy vegetables.',
    price: 329,
    veg: NON_VEG,
    dietLabel: 'Non-vegetarian',
  },
  {
    id: 'egg-mayo-sandwich',
    category: 'munchies',
    group: 'no-greens',
    name: 'Egg & Mayo Sandwich',
    description: 'Boiled egg tossed in creamy mayonnaise between bread.',
    price: 219,
    veg: NON_VEG,
    dietLabel: 'Contains egg',
  },

  // =============================== Desserts ================================
  {
    id: 'mini-cupcakes',
    category: 'desserts',
    name: 'Mini Cupcakes',
    description: 'Available in different flavours.',
    price: 89,
    pairWith: ['cappuccino', 'hot-chocolate', 'matcha-latte'],
  },
  {
    id: 'truffle-brownie',
    category: 'desserts',
    name: 'Truffle Brownie',
    description: 'Dense chocolate brownie with a rich truffle-style centre.',
    price: 119,
    prices: [119, 159],
    pairWith: ['americano', 'cappuccino', 'affogato'],
  },
  {
    id: 'bomboloni',
    category: 'desserts',
    name: 'Bomboloni',
    description: 'Italian-style filled doughnuts, available in different flavours.',
    price: 119,
  },
  {
    id: 'tiramisu',
    category: 'desserts',
    name: 'Tiramisu',
    description: 'Coffee-soaked layers with mascarpone cream and cocoa.',
    price: 249,
    pairWith: ['espresso', 'americano', 'affogato'],
  },
  {
    id: 'matchamisu',
    category: 'desserts',
    name: 'Matchamisu',
    description: 'A matcha version of tiramisu with green tea and cream.',
    price: 319,
  },
  {
    id: 'biscoff-cheesecake',
    category: 'desserts',
    name: 'Biscoff Cheesecake',
    description: 'Creamy cheesecake finished with Biscoff spread and crumbs.',
    price: 199,
  },
  {
    id: 'blueberry-cheesecake',
    category: 'desserts',
    name: 'Blueberry Cheesecake',
    description: 'Baked cheesecake with blueberry topping.',
    price: 189,
  },
  {
    id: 'mango-cheesecake',
    category: 'desserts',
    name: 'Mango Cheesecake',
    description: 'Creamy cheesecake with sweet mango.',
    price: 259,
  },
  {
    id: 'tres-leches',
    category: 'desserts',
    name: 'Tres Leches',
    description: 'Soft sponge soaked in three milks; classic, strawberry or mango.',
    price: 249,
    variants: [
      { label: 'Strawberry', price: 289 },
      { label: 'Mango', price: 319 },
    ],
    pairWith: ['americano', 'cortado', 'hot-chocolate'],
  },

  // ================================ Add-ons ================================
  {
    id: 'espresso-shot',
    category: 'addons',
    name: 'Espresso Shot',
    description: 'An extra shot of espresso for any drink.',
    price: 75,
    veg: VEG,
    pairWith: ['cafe-latte', 'affogato', 'cappuccino'],
  },
  {
    id: 'flavoured-syrups',
    category: 'addons',
    name: 'Flavoured Syrups',
    description: 'A pump of flavoured syrup for your coffee or shake.',
    price: 55,
    veg: VEG,
  },
  {
    id: 'ice-cream',
    category: 'addons',
    name: 'Ice Cream',
    description: 'A scoop of ice cream to add to a dessert or drink.',
    price: 45,
    veg: VEG,
    pairWith: ['affogato', 'espresso-bomb', 'brownie-frappe'],
  },
  {
    id: 'dips',
    category: 'addons',
    name: 'Dips',
    description: 'A portion of dip for your fries, nachos or sandwich.',
    price: 45,
    veg: VEG,
    pairWith: ['french-fries', 'cheese-peri-nachos', 'paneer-spring-grill-sandwich'],
  },
  {
    id: 'cheese-slice',
    category: 'addons',
    name: 'Cheese Slice',
    description: 'An extra slice of cheese.',
    price: 45,
    veg: VEG,
  },
  {
    id: 'ham',
    category: 'addons',
    name: 'Ham',
    description: 'A portion of ham (non-vegetarian).',
    price: 55,
    veg: NON_VEG,
    dietLabel: 'Contains ham',
  },
  {
    id: 'almond-milk',
    category: 'addons',
    name: 'Almond Milk',
    description: 'Swap or add almond milk to your drink or bowl.',
    price: 95,
    veg: VEG,
    pairWith: ['cafe-latte', 'matcha-latte', 'build-your-own-bowl'],
  },
  {
    id: 'oat-milk',
    category: 'addons',
    name: 'Oat Milk',
    description: 'Swap or add oat milk to your drink or bowl.',
    price: 85,
    veg: VEG,
    pairWith: ['cafe-latte', 'matcha-latte', 'build-your-own-bowl'],
  },
  {
    id: 'chicken-50g',
    category: 'addons',
    name: 'Chicken (50 gms)',
    description: 'An extra portion of chicken.',
    price: 95,
    veg: NON_VEG,
    dietLabel: 'Non-vegetarian',
    pairWith: ['grilled-chicken-power-bowl', 'herb-grilled-chicken', 'build-your-own-bowl'],
  },
  {
    id: 'paneer-50g',
    category: 'addons',
    name: 'Paneer (50 gms)',
    description: 'An extra portion of paneer.',
    price: 75,
    veg: VEG,
    pairWith: ['paneer-protein-bowl', 'build-your-own-bowl', 'paneer-spring-grill-sandwich'],
  },
  {
    id: 'boiled-eggs',
    category: 'addons',
    name: 'Boiled Eggs (2 pcs)',
    description: 'Two boiled eggs.',
    price: 55,
    veg: NON_VEG,
    dietLabel: 'Contains egg',
    pairWith: ['egg-avocado-bowl', 'build-your-own-bowl', 'egg-mayo-sandwich'],
  },
  {
    id: 'tofu-50g',
    category: 'addons',
    name: 'Tofu (50 gms)',
    description: 'An extra portion of tofu.',
    price: 75,
    veg: VEG,
    pairWith: ['tofu-steak', 'build-your-own-bowl', 'avocado-smoothie'],
  },
]

// --------------------------- Guest favourites ---------------------------
// Four picks from the menu above. "Guest favourite" marks dishes that
// guests mention in Google reviews (Americano, Iced Caramel Mocha).
const itemsById = Object.fromEntries(menuItems.map((item) => [item.id, item]))

export const bestsellers = [
  {
    ...itemsById.americano,
    tag: 'Guest favourite',
    image: americanoImg,
    imageAlt: 'Top view of a black americano with golden crema in a white cup',
  },
  {
    ...itemsById['iced-caramel-mocha'],
    tag: 'Guest favourite',
    image: icedCoffeeImg,
    imageAlt: 'Tall glass of iced coffee with milk swirling through it',
  },
  {
    ...itemsById['matcha-latte'],
    tag: null,
    image: matchaLatteImg,
    imageAlt: 'Matcha latte with leaf latte art in a cream cup',
  },
  {
    ...itemsById['hot-chocolate'],
    tag: null,
    image: hotChocolateImg,
    imageAlt: 'Cup of hot chocolate beside two chocolate chip cookies',
  },
]

// --------------------------- "Goes well with" ---------------------------
// Pairing ideas shown in the dish card. These are serving suggestions,
// not claims from the café.
const PAIRINGS_BY_CATEGORY = {
  coffee: ['truffle-brownie', 'garlic-bread', 'mini-cupcakes'],
  matcha: ['matchamisu', 'blueberry-cheesecake', 'mini-cupcakes'],
  coolers: ['french-fries', 'cheese-peri-nachos', 'paneer-spring-grill-sandwich'],
  smoothies: ['guacamole-toast', 'egg-avocado-bowl', 'garlic-bread'],
  dakshin: ['classic-cold-coffee', 'medu-vada', 'hot-chocolate'],
  bowls: ['lemon-ice-tea', 'virgin-mojito', 'hot-chocolate'],
  munchies: ['classic-cold-coffee', 'virgin-mojito', 'hot-chocolate'],
  desserts: ['americano', 'cappuccino', 'matcha-latte'],
  addons: ['cafe-latte', 'matcha-latte', 'build-your-own-bowl'],
}

const PAIRINGS_BY_GROUP = {
  hot: ['truffle-brownie', 'mini-cupcakes', 'garlic-bread'],
  cold: ['truffle-brownie', 'cheese-chilli-toast', 'french-fries'],
  'matcha-bar': ['matchamisu', 'blueberry-cheesecake', 'mini-cupcakes'],
  milkshakes: ['french-fries', 'cheese-balls', 'truffle-brownie'],
  'no-meat': ['classic-cold-coffee', 'virgin-mojito', 'hot-chocolate'],
  'no-greens': ['classic-cold-coffee', 'lemon-ice-tea', 'virgin-mojito'],
}

export const getPairings = (item, count = 3) => {
  if (!item) return []
  const candidates = [
    ...(item.pairWith ?? []),
    ...(PAIRINGS_BY_GROUP[item.group] ?? []),
    ...(PAIRINGS_BY_CATEGORY[item.category] ?? []),
    'americano',
    'truffle-brownie',
    'french-fries',
    'hot-chocolate',
    'virgin-mojito',
  ]
  const picked = []
  for (const id of candidates) {
    if (id !== item.id && itemsById[id] && !picked.includes(id)) picked.push(id)
    if (picked.length >= count) break
  }
  return picked.map((id) => itemsById[id])
}

export const categoryLabel = (categoryId) =>
  menuCategories.find((category) => category.id === categoryId)?.label ?? ''

export const groupLabel = (categoryId, groupId) => {
  const category = menuCategories.find((item) => item.id === categoryId)
  return category?.groups?.find((group) => group.id === groupId)?.label ?? ''
}

// Price only displays when a number is set in the data above.
export const formatPrice = (price) =>
  typeof price === 'number' ? `₹${price}` : '₹ —'

// Full price text for a menu item: single price, list of prices, or ₹ —.
export const formatItemPrice = (item) => {
  if (Array.isArray(item.prices) && item.prices.length > 0) {
    return item.prices.map((price) => formatPrice(price)).join(' / ')
  }
  return formatPrice(item.price)
}
