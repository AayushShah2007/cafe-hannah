// ---------------------------------------------------------------------------
// Cafe Hannah — dish photo map
//
// Placeholder photos for every menu item. They come from two free sources:
//   • Unsplash photos already in src/assets/images (Unsplash License)
//   • Wikimedia Commons photos (CC0 / CC BY-SA), converted to dish-*.webp
// See CREDITS.md for the full list.
//
// `photos` holds each image once with its alt text.
// `dishPhotoKeys` maps a menu item id to a photo key.
// `categoryPhotoKeys` is the fallback when an item has no photo key.
// Replace the files in src/assets/images with real Cafe Hannah photos later.
// ---------------------------------------------------------------------------

import americanoImg from '../assets/images/americano.webp'
import espressoImg from '../assets/images/espresso.webp'
import cappuccinoImg from '../assets/images/cappuccino.webp'
import latteImg from '../assets/images/latte.webp'
import icedCoffeeImg from '../assets/images/iced-coffee.webp'
import matchaLatteImg from '../assets/images/matcha-latte.webp'
import matchaCeremonyImg from '../assets/images/matcha-ceremony.webp'
import hotChocolateImg from '../assets/images/hot-chocolate.webp'
import icedTeaImg from '../assets/images/iced-tea.webp'
import lemonadeImg from '../assets/images/lemonade.webp'
import heroLatteImg from '../assets/images/hero-latte.webp'
import galleryIcedImg from '../assets/images/gallery-iced.webp'
import galleryFlatlayImg from '../assets/images/gallery-flatlay.webp'
import avocadoToastImg from '../assets/images/avocado-toast.webp'
import sandwichImg from '../assets/images/sandwich.webp'
import berryCakeImg from '../assets/images/berry-cake.webp'

import dishDosaImg from '../assets/images/dish-dosa.webp'
import dishIdliImg from '../assets/images/dish-idli.webp'
import dishVadaImg from '../assets/images/dish-vada.webp'
import dishPaniyaramImg from '../assets/images/dish-paniyaram.webp'
import dishUttapamImg from '../assets/images/dish-uttapam.webp'
import dishCupcakeImg from '../assets/images/dish-cupcake.webp'
import dishBrownieImg from '../assets/images/dish-brownie.webp'
import dishTiramisuImg from '../assets/images/dish-tiramisu.webp'
import dishCheesecakeImg from '../assets/images/dish-cheesecake.webp'
import dishTresLechesImg from '../assets/images/dish-tres-leches.webp'
import dishBomboloniImg from '../assets/images/dish-bomboloni.webp'
import dishFriesImg from '../assets/images/dish-fries.webp'
import dishNachosImg from '../assets/images/dish-nachos.webp'
import dishGarlicBreadImg from '../assets/images/dish-garlic-bread.webp'
import dishSpringRollImg from '../assets/images/dish-spring-roll.webp'
import dishTaterTotsImg from '../assets/images/dish-tater-tots.webp'
import dishNuggetsImg from '../assets/images/dish-chicken-nuggets.webp'
import dishStripsImg from '../assets/images/dish-chicken-strips.webp'
import dishHamSandwichImg from '../assets/images/dish-ham-sandwich.webp'
import dishEggSandwichImg from '../assets/images/dish-egg-sandwich.webp'
import dishMojitoImg from '../assets/images/dish-mojito.webp'
import dishSlushImg from '../assets/images/dish-slush.webp'
import dishSmoothieImg from '../assets/images/dish-smoothie.webp'
import dishMilkshakeImg from '../assets/images/dish-milkshake.webp'
import dishColdBrewImg from '../assets/images/dish-cold-brew.webp'
import dishFlatWhiteImg from '../assets/images/dish-flat-white.webp'
import dishCortadoImg from '../assets/images/dish-cortado.webp'
import dishAffogatoImg from '../assets/images/dish-affogato.webp'
import dishTurkishCoffeeImg from '../assets/images/dish-turkish-coffee.webp'
import dishIrishCoffeeImg from '../assets/images/dish-irish-coffee.webp'
import dishBuddhaBowlImg from '../assets/images/dish-buddha-bowl.webp'
import dishPaneerImg from '../assets/images/dish-paneer.webp'
import dishOatMilkImg from '../assets/images/dish-oat-milk.webp'
import dishIceCreamImg from '../assets/images/dish-ice-cream.webp'
import dishBoiledEggImg from '../assets/images/dish-boiled-egg.webp'
import dishGuacamoleImg from '../assets/images/dish-guacamole.webp'

export const photos = {
  // Existing Unsplash placeholders
  americano: { src: americanoImg, alt: 'Top view of a black americano with golden crema in a white cup' },
  espresso: { src: espressoImg, alt: 'Espresso in a small glass cup on a saucer with a spoon' },
  cappuccino: { src: cappuccinoImg, alt: 'Cappuccino with latte art in a white cup on a saucer' },
  latte: { src: latteImg, alt: 'Top view of a latte with leaf latte art surrounded by coffee beans' },
  icedCoffee: { src: icedCoffeeImg, alt: 'Tall glass of iced coffee with milk swirling through it' },
  matchaLatte: { src: matchaLatteImg, alt: 'Matcha latte with leaf latte art in a cream cup' },
  matchaCeremony: {
    src: matchaCeremonyImg,
    alt: 'Matcha powder, a bamboo whisk and a cup of matcha on a dark wooden table',
  },
  hotChocolate: { src: hotChocolateImg, alt: 'Cup of hot chocolate beside two chocolate chip cookies' },
  icedTea: { src: icedTeaImg, alt: 'Glass of iced tea with lime slices and mint' },
  lemonade: { src: lemonadeImg, alt: 'Tall glass of lemonade with fresh lime and mint' },
  heroLatte: {
    src: heroLatteImg,
    alt: 'Three cups of latte with leaf latte art on a wooden café table beside green plants',
  },
  galleryIced: { src: galleryIcedImg, alt: 'Glass of iced coffee on a wooden café table' },
  galleryFlatlay: {
    src: galleryFlatlayImg,
    alt: 'Flat lay of a portafilter, coffee beans and a flat white on a wooden board',
  },
  avocadoToast: { src: avocadoToastImg, alt: 'Toast topped with smashed avocado and a soft egg' },
  sandwich: { src: sandwichImg, alt: 'Grilled sandwich triangles served with a dip' },
  berryCake: { src: berryCakeImg, alt: 'Slice of berry layer cake topped with fresh raspberries' },

  // Wikimedia Commons placeholders
  dishDosa: { src: dishDosaImg, alt: 'Masala dosa served with sambhar and coconut chutney' },
  dishIdli: { src: dishIdliImg, alt: 'Plate of idli with sambhar and chutney' },
  dishVada: { src: dishVadaImg, alt: 'Crisp medu vada on a plate' },
  dishPaniyaram: { src: dishPaniyaramImg, alt: 'Plate of paniyaram balls with chutney' },
  dishUttapam: { src: dishUttapamImg, alt: 'Mini uttapam topped with onion and coriander' },
  dishCupcake: { src: dishCupcakeImg, alt: 'Chocolate and strawberry cupcakes with swirl frosting' },
  dishBrownie: { src: dishBrownieImg, alt: 'Square of chocolate brownie on a white plate' },
  dishTiramisu: { src: dishTiramisuImg, alt: 'Slice of tiramisu dusted with cocoa' },
  dishCheesecake: { src: dishCheesecakeImg, alt: 'Baked cheesecake slice topped with fresh berries' },
  dishTresLeches: { src: dishTresLechesImg, alt: 'Slice of tres leches cake on a plate' },
  dishBomboloni: { src: dishBomboloniImg, alt: 'Sugar-dusted bomboloni doughnut' },
  dishFries: { src: dishFriesImg, alt: 'Golden french fries with salt' },
  dishNachos: { src: dishNachosImg, alt: 'Nachos topped with cheese, jalapeños and salsa' },
  dishGarlicBread: { src: dishGarlicBreadImg, alt: 'Toasted garlic bread slices with herbs and cheese' },
  dishSpringRoll: { src: dishSpringRollImg, alt: 'Crisp fried rolls on a plate' },
  dishTaterTots: { src: dishTaterTotsImg, alt: 'Golden bite-size fried potato pieces close up' },
  dishNuggets: { src: dishNuggetsImg, alt: 'Crisp chicken nuggets on a plate' },
  dishStrips: { src: dishStripsImg, alt: 'Crispy fried chicken strips' },
  dishHamSandwich: { src: dishHamSandwichImg, alt: 'Ham and cheese sandwich' },
  dishEggSandwich: { src: dishEggSandwichImg, alt: 'Egg and lettuce sandwich' },
  dishMojito: { src: dishMojitoImg, alt: 'Mojito with mint, lime and ice in a tall glass' },
  dishSlush: { src: dishSlushImg, alt: 'Lemon-lime slush drink in a glass' },
  dishSmoothie: { src: dishSmoothieImg, alt: 'Kiwi smoothie with a straw' },
  dishMilkshake: { src: dishMilkshakeImg, alt: 'Strawberry milkshake in a tall glass' },
  dishColdBrew: { src: dishColdBrewImg, alt: 'Cold brew coffee being poured into a glass jar' },
  dishFlatWhite: { src: dishFlatWhiteImg, alt: 'Flat white coffee with feather latte art' },
  dishCortado: { src: dishCortadoImg, alt: 'Cortado coffee in a small glass' },
  dishAffogato: { src: dishAffogatoImg, alt: 'Vanilla ice cream in a cup with espresso' },
  dishTurkishCoffee: { src: dishTurkishCoffeeImg, alt: 'Turkish coffee poured from a copper cezve into a cup' },
  dishIrishCoffee: { src: dishIrishCoffeeImg, alt: 'Irish coffee in a stemmed glass with cream' },
  dishBuddhaBowl: { src: dishBuddhaBowlImg, alt: 'Colourful grain bowl with avocado, chickpeas and greens' },
  dishPaneer: { src: dishPaneerImg, alt: 'Block and cubes of fresh paneer on a cloth' },
  dishOatMilk: { src: dishOatMilkImg, alt: 'Glasses and bottles of oat milk' },
  dishIceCream: { src: dishIceCreamImg, alt: 'Vanilla ice cream cone' },
  dishBoiledEgg: { src: dishBoiledEggImg, alt: 'Soft-boiled egg in a cup' },
  dishGuacamole: { src: dishGuacamoleImg, alt: 'Bowl of guacamole with lime and coriander' },
}

const HOT_COFFEE = ['espresso', 'americano', 'cappuccino', 'latte']

export const dishPhotoKeys = {
  // Coffee — hot
  espresso: 'espresso',
  americano: 'americano',
  cappuccino: 'cappuccino',
  'cafe-latte': 'latte',
  'cafe-mocha': 'hotChocolate',
  'flat-white': 'dishFlatWhite',
  'irish-coffee': 'dishIrishCoffee',
  'turkish-latte': 'dishTurkishCoffee',
  'hot-chocolate': 'hotChocolate',
  macchiato: 'espresso',
  cortado: 'dishCortado',
  affogato: 'dishAffogato',
  // Coffee — cold
  'iced-americano': 'galleryIced',
  'sunrise-americano': 'dishColdBrew',
  'cranberry-espresso': 'icedCoffee',
  'coffee-honey-lemonade': 'galleryIced',
  'espresso-bomb': 'dishAffogato',
  coffeebull: 'dishColdBrew',
  'classic-cold-coffee': 'icedCoffee',
  'iced-latte': 'galleryIced',
  'spanish-latte': 'icedCoffee',
  'red-velvet-latte': 'heroLatte',
  'iced-caramel-mocha': 'icedCoffee',
  'vanilla-frappe': 'galleryIced',
  'brownie-frappe': 'dishBrownie',
  'chocolate-frappe': 'galleryIced',
  'barista-blast': 'dishColdBrew',
  'signature-cold-coffee': 'icedCoffee',
  'vietnamese-cold-brew': 'dishColdBrew',
  // Matcha Bar
  'matcha-latte': 'matchaLatte',
  'iced-matcha-latte': 'matchaLatte',
  'coconut-cloud-matcha': 'matchaLatte',
  'banana-cloud-matcha': 'dishSmoothie',
  'strawberry-iced-matcha': 'matchaLatte',
  'blueberry-iced-matcha': 'matchaCeremony',
  'mango-iced-matcha': 'dishSmoothie',
  'turkish-matcha-latte': 'matchaCeremony',
  'caribbean-matcha': 'matchaLatte',
  'matcha-sunrise-shots': 'matchaCeremony',
  // Milkshakes
  'kit-kat-milkshake': 'dishMilkshake',
  'oreo-milkshake': 'dishMilkshake',
  'belgian-chocolate-milkshake': 'dishMilkshake',
  'naughty-nutella': 'dishMilkshake',
  'strawberry-milkshake': 'dishMilkshake',
  // Coolers
  'virgin-mojito': 'dishMojito',
  'passion-mojito': 'dishMojito',
  'orange-mojito': 'lemonade',
  'strawberry-mojito': 'dishMojito',
  'spicy-guava-mojito': 'dishMojito',
  'kiwi-mint-mojito': 'dishMojito',
  'kala-khatta-slush': 'dishSlush',
  'strawberry-slush': 'dishSlush',
  'watermelon-slush': 'dishSlush',
  'mulberry-slush': 'dishSlush',
  'lemon-ice-tea': 'icedTea',
  'peach-ice-tea': 'icedTea',
  'watermelon-ice-tea': 'icedTea',
  // Smoothies
  'berry-blast-smoothie': 'dishMilkshake',
  'mango-fit-smoothie': 'dishSmoothie',
  'avocado-smoothie': 'dishSmoothie',
  'banana-almond-oats-smoothie': 'dishSmoothie',
  'signature-arabian-smoothie': 'dishSmoothie',
  // Dakshin
  idli: 'dishIdli',
  'ghee-podi-idli': 'dishIdli',
  'medu-vada': 'dishVada',
  paniyaram: 'dishPaniyaram',
  'plain-dosa': 'dishDosa',
  'masala-dosa': 'dishDosa',
  'ghee-podi-dosa': 'dishDosa',
  'onion-uttapa': 'dishUttapam',
  'masala-uttapa': 'dishUttapam',
  'sponge-set-dosa': 'dishUttapam',
  // Power Plates
  'grilled-chicken-power-bowl': 'dishBuddhaBowl',
  'paneer-protein-bowl': 'dishBuddhaBowl',
  'egg-avocado-bowl': 'avocadoToast',
  'herb-grilled-chicken': 'dishBuddhaBowl',
  'tofu-steak': 'dishBuddhaBowl',
  'build-your-own-bowl': 'dishBuddhaBowl',
  // Munchies
  'french-fries': 'dishFries',
  'spring-tarts': 'dishSpringRoll',
  'cheese-peri-nachos': 'dishNachos',
  'chilli-garlic-potato-shots': 'dishTaterTots',
  'cheese-balls': 'dishTaterTots',
  'garlic-bread': 'dishGarlicBread',
  'cheese-chilli-toast': 'dishGarlicBread',
  'paneer-spring-grill-sandwich': 'sandwich',
  'guacamole-toast': 'dishGuacamole',
  'chicken-nuggets': 'dishNuggets',
  'chicken-strips': 'dishStrips',
  'the-chick-affair': 'dishStrips',
  'chicken-pepperoni-garlic-bread': 'dishGarlicBread',
  'ham-cheese-sandwich': 'dishHamSandwich',
  'chicken-spring-grill-sandwich': 'sandwich',
  'egg-mayo-sandwich': 'dishEggSandwich',
  // Desserts
  'mini-cupcakes': 'dishCupcake',
  'truffle-brownie': 'dishBrownie',
  bomboloni: 'dishBomboloni',
  tiramisu: 'dishTiramisu',
  matchamisu: 'dishTiramisu',
  'biscoff-cheesecake': 'dishCheesecake',
  'blueberry-cheesecake': 'dishCheesecake',
  'mango-cheesecake': 'dishCheesecake',
  'tres-leches': 'dishTresLeches',
  // Add-ons
  'espresso-shot': 'espresso',
  'flavoured-syrups': 'galleryFlatlay',
  'ice-cream': 'dishIceCream',
  dips: 'dishGuacamole',
  'cheese-slice': 'dishPaneer',
  ham: 'dishHamSandwich',
  'almond-milk': 'dishOatMilk',
  'oat-milk': 'dishOatMilk',
  'chicken-50g': 'dishStrips',
  'paneer-50g': 'dishPaneer',
  'boiled-eggs': 'dishBoiledEgg',
  'tofu-50g': 'dishPaneer',
}

export const categoryPhotoKeys = {
  coffee: 'latte',
  matcha: 'matchaLatte',
  coolers: 'dishMojito',
  smoothies: 'dishSmoothie',
  dakshin: 'dishDosa',
  bowls: 'dishBuddhaBowl',
  munchies: 'dishFries',
  desserts: 'dishCupcake',
  addons: 'dishOatMilk',
}

export const getDishPhoto = (item) =>
  photos[dishPhotoKeys[item.id]] ??
  photos[categoryPhotoKeys[item.category]] ??
  photos[HOT_COFFEE[0]]
