const products = [
  {
    id: '1',
    name: "Somebody Else Olive Tank",
    price: 28.00,
    vibe: "Grunge",
    image: "images/olive_tank_grunge.png",
    description: "Distressed olive ribbed tank with iconic red gothic text. Perfect for that early 2000s angst look.",
    colors: ["Olive Green"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: '2',
    name: "Heart Waistband Yoga Pants",
    price: 35.00,
    vibe: "Y2K",
    image: "images/heart_yoga_pants.png",
    description: "Flared black yoga pants with a contrasting pink fold-over waistband and a decorative gothic heart on the leg. Peak 2000s leisurewear.",
    colors: ["Black/Pink"],
    sizes: ["S", "M", "L"]
  },
  {
    id: '3',
    name: "Pink Lace Leopard Cami",
    price: 26.00,
    vibe: "Y2K",
    image: "images/leopard_pink_cami.png",
    description: "Flirty leopard print camisole featuring electric pink lace trim and delicate straps. High-energy McBling vibes.",
    colors: ["Leopard/Pink"],
    sizes: ["XS", "S", "M"]
  },
  {
    id: '4',
    name: "Mall Goth Utility Skirt",
    price: 38.00,
    vibe: "Grunge",
    image: "images/utility_skirt_grunge.png",
    description: "Pleated olive green utility mini with multiple belts and cargo pockets. Heavy duty street style.",
    colors: ["Olive Green"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: '5',
    name: "Von Dutch Denim Mini",
    price: 45.00,
    vibe: "Y2K",
    image: "images/denim_mini_y2k.png",
    description: "Low rise denim skirt with bold red graphic text. Bringing back the 2004 pop-star energy.",
    colors: ["Blue Denim"],
    sizes: ["24", "26", "28", "30"]
  },
  {
    id: '6',
    name: "Blink-182 Vintage Tee",
    price: 35.00,
    vibe: "Grunge",
    image: "images/blink_182_tee.png",
    description: "Deep black faded cotton tee with an authentic pop-punk band logo. Worn-in for maximum vibe.",
    colors: ["Faded Black"],
    sizes: ["M", "L", "XL", "XXL"]
  },
  {
    id: '7',
    name: "Emo Stripe Ribbed Tank",
    price: 24.00,
    vibe: "Grunge",
    image: "images/emo_stripe_tank.png",
    description: "Classic pink and black horizontal stripes. A staple for any scene or alt-rock wardrobe.",
    colors: ["Pink/Black"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: '8',
    name: "Embrace Chaos Graphic Tee",
    price: 35.00,
    vibe: "Grunge",
    image: "images/embrace_chaos_tee.png",
    description: "Black gothic-inspired baby tee with 'Embrace the Chaos' fleur-de-lis graphic and halter strap detailing. Total mall-goth energy.",
    colors: ["Black"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: '9',
    name: "Gothic Studded Flare Jeans",
    price: 65.00,
    vibe: "Grunge",
    image: "images/gothic_flared.png",
    description: "True mall-goth nostalgia. Washed grey flared denim with prominent angel wing embroidery.",
    colors: ["Washed Grey"],
    sizes: ["26", "28", "30", "32"]
  },
  {
    id: '10',
    name: "Studded Cross Denim Shorts",
    price: 42.00,
    vibe: "Grunge",
    image: "images/cross_shorts.png",
    description: "Distressed black denim shorts featuring silver cross prints and a heavy-duty studded grommet belt. Peak alt aesthetics.",
    colors: ["Black"],
    sizes: ["24", "26", "28", "30", "32"]
  },
  {
    id: '11',
    name: "Speedster Moto Baby Tee",
    price: 32.00,
    vibe: "Y2K",
    image: "images/speedster_moto_tee.png",
    description: "Authentic white shrunken tee with a vintage red and blue motorcycle graphic. Pure early 2000s speedstar energy.",
    colors: ["White"],
    sizes: ["S", "M", "L"]
  },
  {
    id: '12',
    name: "Butterfly Sequin Pixie Top",
    price: 36.00,
    vibe: "Y2K",
    image: "images/butterfly_top.png",
    description: "Ethereal pink sheer top layered with shimmering silver and pink butterfly sequins. Features a flirty pixie hem and delicate straps.",
    colors: ["Pink/Silver"],
    sizes: ["XS", "S", "M"]
  },
  {
    id: '13',
    name: "Meadow Corset Blouse",
    price: 34.00,
    vibe: "Cottagecore",
    image: "images/corset_top.png",
    description: "Dreamy beige corset-style top with delicate ribbon lacing, layered over airy white puff sleeves. The perfect romantic staple.",
    colors: ["Beige/White"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: '14',
    name: "McBling Butterfly Flares",
    price: 58.00,
    vibe: "Y2K",
    image: "images/butterfly_jeans.png",
    description: "Iconic Y2K dark wash flare jeans with massive embroidered butterfly details. A staple for the ultimate McBling aesthetic.",
    colors: ["Dark Wash"],
    sizes: ["24", "26", "28", "30", "32"]
  },
  {
    id: '15',
    name: "Plum Gingham Tiered Skirt",
    price: 38.00,
    vibe: "Cottagecore",
    image: "images/gingham_skirt.png",
    description: "Charming plum and beige gingham tiered midi skirt. Features ruffles and a comfortable elastic waist for a whimsical cottagecore vibe.",
    colors: ["Plum/Beige"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: '16',
    name: "Boston 1990 Sporty Crop",
    price: 24.00,
    vibe: "Coquette",
    image: "images/boston_90s_crop.png",
    description: "Sporty meets sweet. White ribbed crop with red trim and vintage Boston graphic.",
    colors: ["White/Red"],
    sizes: ["S", "M", "L"]
  },
  {
    id: '17',
    name: "Red Cherry Bustier",
    price: 32.50,
    vibe: "Coquette",
    image: "images/cherry_bustier_coquette.png",
    description: "Classic white bustier cami with all-over cherry print and a sweet scalloped hem.",
    colors: ["White/Red"],
    sizes: ["XS", "S", "M"]
  },
  {
    id: '18',
    name: "Pink Gingham Bow Top",
    price: 28.00,
    vibe: "Coquette",
    image: "images/gingham_bow_top.png",
    description: "Square neck gingham top featuring a front-and-center red bow. Pure dollcore energy.",
    colors: ["Red/White Gingham"],
    sizes: ["S", "M", "L"]
  },
  {
    id: '19',
    name: "Cherry Side-Tie Tube",
    price: 22.00,
    vibe: "Coquette",
    image: "images/cherry_tube.png",
    description: "Flirty tube top with cherry prints and a delicate side tie detail.",
    colors: ["White/Red"],
    sizes: ["XS", "S", "M"]
  },
  {
    id: '20',
    name: "Floral Ribbon Cami",
    price: 26.00,
    vibe: "Coquette",
    image: "images/floral_cami.png",
    description: "Dainty floral camisole with a front ribbon tie. Perfect for cottagecore cross-styling.",
    colors: ["White/Pink Floral"],
    sizes: ["S", "M", "L"]
  },
  {
    id: '21',
    name: "Red Cherry Cameo Top",
    price: 30.00,
    vibe: "Coquette",
    image: "images/red_cherry_cameo_top.png",
    description: "Deep red strapless top with a central cherry cameo and black lace trim. Gothic-coquette vibes.",
    colors: ["Red/Black"],
    sizes: ["S", "M", "L"]
  },
  {
    id: '22',
    name: "Cherry Ribbon Tank",
    price: 25.00,
    vibe: "Coquette",
    image: "images/cherry_tank.png",
    description: "Cream tank featuring red cherry prints and decorative satin bows on the shoulders.",
    colors: ["Cream/Red"],
    sizes: ["XS", "S", "M"]
  },
  {
    id: '23',
    name: "Cherry Lace Trim Cami",
    price: 28.50,
    vibe: "Coquette",
    image: "images/cherry_lace_cami.png",
    description: "White cami with cherry prints and wide vintage-style lace at the neckline.",
    colors: ["White/Red"],
    sizes: ["S", "M", "L"]
  },
  {
    id: '24',
    name: "Gothic Rose Pink Halter",
    price: 32.00,
    vibe: "Y2K",
    image: "images/rose_halter.png",
    description: "Deep pink halter top featuring an ornate gothic rose graphic and delicate lace trim. Pure McBling energy.",
    colors: ["Pink"],
    sizes: ["XS", "S", "M"]
  },
  {
    id: '25',
    name: "Glitter Cross Denim Mini",
    price: 45.00,
    vibe: "Y2K",
    image: "images/cross_skirt.png",
    description: "Dark wash denim mini skirt with stunning rhinestone cross designs on the back pockets. High-end early 2000s style.",
    colors: ["Dark Wash"],
    sizes: ["24", "26", "28", "30"]
  },
  {
    id: '26',
    name: "Grunge Eyelet Belt Flares",
    price: 68.00,
    vibe: "Grunge",
    image: "images/eyelet_flares.png",
    description: "Heavy-washed black flare jeans featuring dual oversized eyelet belts and subtle distressing. Essential mall-goth staple.",
    colors: ["Washed Black"],
    sizes: ["26", "28", "30", "32", "34"]
  },
  {
    id: '27',
    name: "Whimsical Vest & Blouse",
    price: 42.00,
    vibe: "Cottagecore",
    image: "images/brown_vest_blouse.png",
    description: "A dark brown button-up vest layered over a dreamy white eyelet puff-sleeve blouse. Perfect for a vintage-inspired look.",
    colors: ["Brown/White"],
    sizes: ["S", "M", "L"]
  },
  {
    id: '28',
    name: "Floral Patchwork Set",
    price: 48.00,
    vibe: "Cottagecore",
    image: "images/denim_vest_floral.png",
    description: "Light wash denim vest paired with a romantic pink floral patchwork tiered skirt. Features dainty lace ruffles.",
    colors: ["Denim/Pink Floral"],
    sizes: ["XS", "S", "M"]
  },
  {
    id: '29',
    name: "Forest Tiered Maxi",
    price: 36.00,
    vibe: "Cottagecore",
    image: "images/olive_maxi.png",
    description: "Deep olive green tiered maxi skirt with soft flowing ruffles and a comfortable drawstring waist.",
    colors: ["Olive Green"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: '30',
    name: "Suede Ribbon Corset",
    price: 38.00,
    vibe: "Cottagecore",
    image: "images/suede_corset.png",
    description: "Chocolate brown suede-style corset top with front ribbon lacing and a delicate peplum hem.",
    colors: ["Chocolate Brown"],
    sizes: ["XS", "S", "M", "L"]
  }
];

window.appData = {
  products: products
};
