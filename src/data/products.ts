export interface NutritionInfo {
  calories?: string;
  protein?: string;
  fat?: string;
  carbs?: string;
  omega3?: boolean;
  vitaminB12?: boolean;
  selenium?: boolean;
  zinc?: boolean;
  iron?: boolean;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
  origin?: string;
  sizes?: string;
  grades?: string;
  processing?: string;
  packaging?: string;
  longDescription?: string;
  scientificName?: string;
  nutritionInfo?: NutritionInfo;
  healthBenefits?: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  products: Product[];
}

export const categories: Category[] = [
  {
    id: 'fin-fishes',
    name: 'Fin Fishes',
    description: 'Premium quality frozen fin fish from Pakistan waters',
    icon: '🐟',
    products: [
      { 
        id: 1, 
        name: 'Black Pomfret', 
        description: 'Frozen whole round black pomfret. Processed and packed in Pakistan.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/blackpomfret-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Parastromateus Niger',
        sizes: '200/300, 300/500, 500/700, 700/1000, 1000/Up gm',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Branded Cartons',
        longDescription: 'Premium quality frozen whole round Black Pomfret, freshly caught from the Arabian Sea. Known for its delicate, sweet flavor and firm white flesh, Black Pomfret is a prized fish in Asian cuisines.',
        nutritionInfo: {
          calories: '122 per 100g',
          protein: '20g per 100g',
          fat: '4g per 100g',
          carbs: '0g',
          omega3: true,
          vitaminB12: true,
          selenium: true
        },
        healthBenefits: [
          'Excellent source of lean protein',
          'Rich in omega-3 fatty acids for heart health',
          'High in vitamin B12 for nerve function',
          'Contains selenium for immune support',
          'Low in calories, ideal for weight management'
        ]
      },
      { 
        id: 2, 
        name: 'Cat Fish', 
        description: 'Frozen whole round cat fish. Freshly processed and packed in Pakistan.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/catfish-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Arius Polystaphylodon',
        sizes: '300/500 to 3000gm/Up',
        processing: 'IQF Frozen',
        packaging: 'PP Bags',
        longDescription: 'Fresh frozen Cat Fish from Pakistan waters. Available in various sizes ranging from 300gm up to 3000gm and above. Ideal for export markets with excellent quality and taste.'
      },
      { 
        id: 3, 
        name: 'Conger Eel Fish', 
        description: 'Frozen pink conger eel fish with or without maw.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/eelfish-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Congresox Talabonoides',
        sizes: '300/500 to 2000gm/Up',
        processing: 'Semi-Block Frozen',
        packaging: 'Carton Packed',
        longDescription: 'Premium frozen Conger Eel Fish available with or without maw. The maw (fish bladder) is highly valued in Asian markets for soups and traditional dishes. Freshly processed in Pakistan.'
      },
      { 
        id: 4, 
        name: 'Headless JT Bream', 
        description: 'Frozen headless gutted tailless Japanese threadfin bream.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hgtjtb-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Nemipterus Japonicus',
        sizes: 'All Sizes',
        processing: 'IQF Frozen Headless Gutted Tailless',
        packaging: 'Carton Packed',
        longDescription: 'Frozen Headless Gutted Tailless (HGT) Japanese Threadfin Bream. Clean, ready-to-cook format perfect for restaurants and food service. Processed and packed in Pakistan.'
      },
      { 
        id: 5, 
        name: 'Headless Ribbon Fish', 
        description: 'Frozen headless gutted ribbon fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hlribbonfish-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Trichiurus Lepturus',
        sizes: 'All Sizes',
        processing: 'IQF Frozen Headless Gutted',
        packaging: 'Carton Packed',
        longDescription: 'Premium frozen Headless Gutted Ribbon Fish, cleaned and ready for cooking. Popular in Asian cuisines for its silver-white color and mild flavor.'
      },
      { 
        id: 6, 
        name: 'HGT Croaker', 
        description: 'Frozen headless gutted tailless croaker.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hgtcroaker-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Johnius Soldado',
        sizes: '20/30, 30/50, 50/70, 70/100, 100/Up gm',
        processing: 'Headless Gutted Tailless',
        packaging: '9.5 Kgs Carton',
        longDescription: 'Frozen Headless Gutted Tailless Croaker available in various size grades. Ready-to-cook format with excellent yield. Processed fresh in Pakistan.'
      },
      { 
        id: 7, 
        name: 'Indian Mackerel', 
        description: 'Frozen whole round Indian mackerel.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/indianmackerel.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Rastrelliger Kanagurta',
        sizes: 'U/3, 2/4, 4/6, 6/8, 8/10, 10/12, 12/15 pcs per kg',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Branded Cartons',
        longDescription: 'Premium frozen Indian Mackerel, one of the most popular fish in South Asian markets. Rich in omega-3 fatty acids and perfect for grilling, frying, or curries.',
        nutritionInfo: {
          omega3: true,
          vitaminB12: true,
          selenium: true
        },
        healthBenefits: [
          'High in omega-3 fatty acids for heart health',
          'Excellent source of vitamin B12',
          'Rich in protein and essential nutrients',
          'Supports brain function and development'
        ]
      },
      { 
        id: 8, 
        name: 'Japanese Thread Fin Bream', 
        description: 'Frozen whole round Japanese threadfin bream.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/jtbwr-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Nemipterus Japonicus',
        sizes: '200/300, 300/500, 500/700, 700/1000, 1000/Up gm',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Branded Cartons',
        longDescription: 'Premium frozen whole round Japanese Threadfin Bream. Popular in East Asian markets for its sweet, delicate flavor. Freshly processed and carefully packed in Pakistan.'
      },
      { 
        id: 9, 
        name: 'Leather Jacket Fish', 
        description: 'Frozen whole round leather jacket fish / file fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/leatherjacketfish-300x300.jpeg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Aluterus Monoceros',
        sizes: 'All Sizes',
        processing: 'HGT and Whole Round, IQF Frozen',
        packaging: 'Carton Packed',
        longDescription: 'Frozen Leather Jacket Fish (also known as File Fish) available in whole round and HGT formats. Known for its firm texture and mild flavor, popular in Asian cuisines.'
      },
      { 
        id: 10, 
        name: 'Lizard Fish', 
        description: 'Frozen whole round lizard fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/lizardfish-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Synodus Indicus',
        sizes: '200gm to 500gm/Up',
        processing: 'Whole Round Block Frozen',
        packaging: 'Carton Packed',
        longDescription: 'Fresh frozen Lizard Fish from Pakistan waters. Popular for making fish paste and surimi products. Available in various sizes from 200gm to 500gm and above.'
      },
      { 
        id: 11, 
        name: 'Red Grouper', 
        description: 'Frozen whole round red grouper / reef cod.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/reefcod-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Epinephelus Sp',
        sizes: '200/300, 300/500, 500/700, 700/1000, 1000/Up gm',
        processing: 'IQF Frozen Whole Round, IWP',
        packaging: 'Individually Wrapped, Carton Packed',
        longDescription: 'Premium Red Grouper (Reef Cod) freshly caught from Pakistan waters. Highly prized for its firm, white flesh and sweet flavor. Perfect for steaming, grilling, or frying.',
        nutritionInfo: {
          calories: '92 per 100g',
          protein: '19.4g per 100g',
          fat: '1g per 100g',
          carbs: '0g',
          omega3: true,
          selenium: true
        },
        healthBenefits: [
          'Very low in fat and calories',
          'High-quality complete protein',
          'Rich in selenium for antioxidant protection',
          'Contains potassium for blood pressure regulation',
          'Excellent for muscle building and recovery'
        ]
      },
      { 
        id: 12, 
        name: 'Ribbon Fish', 
        description: 'Frozen whole round ribbonfish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/ribbonfish.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Trichiurus Lepturus',
        sizes: 'U/3, 2/4, 4/6, 6/8 pcs per kg',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Frozen whole round Ribbon Fish, also known as Belt Fish or Cutlass Fish. Its distinctive silver appearance and mild taste make it popular in Asian cuisines.'
      },
      { 
        id: 13, 
        name: 'Sardine', 
        description: 'Frozen whole round sardine fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/sardinegulf.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Sardinella Longiceps',
        sizes: '8/10, 10/12, 12/15, 16/20 pcs per kg',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Fresh frozen Sardines from Pakistan. Small but packed with nutrients, sardines are rich in omega-3 fatty acids, calcium, and vitamin D. Ideal for canning, smoking, or direct consumption.',
        nutritionInfo: {
          omega3: true,
          vitaminB12: true,
          iron: true
        },
        healthBenefits: [
          'Rich in omega-3 fatty acids',
          'Excellent source of calcium and vitamin D',
          'High in protein',
          'Contains essential B vitamins'
        ]
      },
      { 
        id: 14, 
        name: 'Silver Croaker', 
        description: 'Frozen whole round silver croaker.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/silvercroaker-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Johnius Soldado',
        sizes: 'All Sizes',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Premium frozen Silver Croaker from Pakistan waters. Known for its silvery appearance and mild, sweet flavor. Popular in Asian markets for frying and steaming.'
      },
      { 
        id: 15, 
        name: 'Silver Sillago', 
        description: 'Frozen silver sillago / lady fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/silversillago-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Sillago Sihama',
        sizes: '6/10, 10/20, 20/30, 30/40, 40/60 pcs/kg',
        processing: 'Semi-Block Frozen',
        packaging: 'Carton Packed',
        longDescription: 'Frozen Silver Sillago, also known as Lady Fish or Kissu. A delicate white fish with sweet, mild flavor. Popular in South Asian cuisines, especially for fried fish dishes.'
      },
      { 
        id: 16, 
        name: 'Silver Pomfret', 
        description: 'Frozen whole silver/white pomfret.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/silverpomfret-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Pampus Argenteus',
        sizes: '200/300, 300/500, 500/700, 700/1000, 1000/Up gm',
        processing: 'IQF IWP Frozen Whole Round',
        packaging: 'Individually Wrapped, Carton Packed',
        longDescription: 'Premium Silver/White Pomfret, one of the most sought-after fish in Asian markets. Known for its delicate, buttery flesh and sweet flavor. Ideal for steaming, frying, or grilling.',
        nutritionInfo: {
          calories: '118 per 100g',
          protein: '19g per 100g',
          fat: '4.5g per 100g',
          carbs: '0g',
          omega3: true,
          vitaminB12: true,
          selenium: true
        },
        healthBenefits: [
          'Rich in omega-3 fatty acids for cardiovascular health',
          'High-quality protein source',
          'Excellent source of vitamin B12',
          'Contains phosphorus for bone health',
          'Low in sodium, heart-friendly choice'
        ]
      },
      { 
        id: 17, 
        name: 'Sole Fish', 
        description: 'Frozen sole fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/solefish-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Cynoglossus Spp',
        sizes: 'All Sizes',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Fresh frozen Sole Fish from Pakistan. A flatfish known for its tender, mild-flavored white flesh. Popular in Western and Asian cuisines alike.'
      },
      { 
        id: 18, 
        name: 'Sting Ray Wings', 
        description: 'Frozen sting ray / skate fish wings / meat.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/stingray-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Dasyatis Sp',
        sizes: '500/700 to 3000gm/Up',
        processing: 'Grey and Brown Wings, IQF Frozen',
        packaging: 'Carton Packed',
        longDescription: 'Frozen Sting Ray Wings (also known as Skate Fish Wings). Available in grey and brown varieties. Popular in Southeast Asian cuisines for BBQ and grilled dishes.'
      },
      { 
        id: 19, 
        name: 'Tiger Tooth Croaker', 
        description: 'Frozen tiger tooth croaker.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/tigercroaker.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Otolithes Ruber',
        sizes: 'All Sizes',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Premium frozen Tiger Tooth Croaker from Pakistan waters. Named for its distinctive teeth, this fish has firm flesh and is popular for frying and steaming.'
      },
      { 
        id: 20, 
        name: 'Yellow Croaker', 
        description: 'Frozen whole round yellow croaker.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/yellowcroaker-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Johnius Dussumieri',
        sizes: 'All Sizes',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Fresh frozen Yellow Croaker, a premium fish prized in East Asian cuisines. Known for its golden-yellow color and sweet, delicate flavor.'
      },
      { 
        id: 21, 
        name: 'Yellow Tail Scad', 
        description: 'Frozen whole round yellow tail scad fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/ytscad-300x300.jpg', 
        category: 'Fin Fishes',
        origin: 'Pakistan',
        scientificName: 'Atule Mate',
        sizes: 'U/5, 2/4, 4/6, 6/8 pcs per kg',
        processing: 'IQF Frozen',
        packaging: 'Carton Packed',
        longDescription: 'Frozen Yellow Tail Scad (also known as Travelly). A fast-swimming fish with firm flesh and rich flavor. Popular for frying and making fish cakes.'
      },
    ]
  },
  {
    id: 'shell-fish',
    name: 'Shell Fish',
    description: 'Fresh frozen shellfish and mollusks',
    icon: '🐚',
    products: [
      { 
        id: 22, 
        name: 'Green Mussels', 
        description: 'Frozen green mussels.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/greenmussels-300x300.jpg', 
        category: 'Shell Fish',
        origin: 'Pakistan',
        sizes: 'All Sizes',
        processing: 'IQF, Sands Free, Half Shell',
        packaging: 'Carton Packed',
        longDescription: 'Premium frozen Green Mussels from Pakistan. Carefully cleaned and sand-free. Available in half shell format, ready for cooking. Perfect for appetizers, pastas, and seafood dishes.'
      },
      { 
        id: 23, 
        name: 'Pen Shell', 
        description: 'Frozen pen shell (ear shell).', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/penshell-300x300.jpg', 
        category: 'Shell Fish',
        origin: 'Pakistan',
        sizes: 'All Sizes',
        processing: 'IQF, Sands Free, Half Shell',
        packaging: 'Carton Packed',
        longDescription: 'Frozen Pen Shell (Ear Shell) from Pakistan waters. Cleaned and sand-free, available in half shell format. A delicacy in Asian cuisines.'
      },
      { 
        id: 24, 
        name: 'Razor Clam Shell', 
        description: 'Frozen razor clam shell.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/razorshell-300x300.jpg', 
        category: 'Shell Fish',
        origin: 'Pakistan',
        scientificName: 'Solen Truncatus',
        sizes: '6/8, 8/10, 10/12, 12/Up pcs/kg',
        processing: 'IQF, Sands Free',
        packaging: 'Carton Packed',
        longDescription: 'Premium frozen Razor Clam Shells, carefully cleaned and sand-free. Perfect for stir-frying, grilling, or adding to seafood soups and pastas.'
      },
      { 
        id: 25, 
        name: 'Top Shell', 
        description: 'Frozen topshell / baigai.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/topshell-300x300.jpg', 
        category: 'Shell Fish',
        origin: 'Pakistan',
        scientificName: 'Babylonia Spp',
        sizes: '10/20 to 80/120 pcs/kg',
        processing: 'IQF, Sands Free',
        packaging: 'Carton Packed',
        longDescription: 'Frozen Top Shell (Baigai / Baby Lonia), also known as 花螺 in Chinese markets. Premium quality, cleaned and sand-free. Popular in Chinese and Southeast Asian cuisines.'
      },
    ]
  },
  {
    id: 'crabs',
    name: 'Crabs',
    description: 'Premium quality frozen crabs',
    icon: '🦀',
    products: [
      { 
        id: 26, 
        name: 'Blue Swimming Crab', 
        description: 'Frozen whole blue swimming crab.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/bsc.jpg', 
        category: 'Crabs',
        origin: 'Pakistan',
        scientificName: 'Portunus Pelagicus',
        sizes: '50/100, 100/150, 150/200, 200/300, 300/500 gm/pc',
        grades: 'A, AA, AAA',
        processing: 'IQF W/R, IW Rubberband, Half Cut',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Premium Blue Swimming Crab caught fresh from the Arabian Sea. Delightfully salty with a slight hint of mineral sweetness, crab delivers all the appeal of seafood without the fishy aftertaste. Available in various sizes ranging from 50gm to 500gm.',
        nutritionInfo: {
          calories: '97 per cup',
          protein: '21g per cup',
          fat: 'Less than 1g',
          carbs: '0g',
          omega3: true,
          vitaminB12: true,
          selenium: true,
          zinc: true,
          iron: true
        },
        healthBenefits: [
          'Rich in omega-3 fatty acids for heart health',
          'High in vitamin B12 and folate to prevent anemia',
          'Contains selenium for thyroid support',
          'Helps improve brain health and reduce dementia risk',
          'Low calorie, high protein food'
        ]
      },
      { 
        id: 27, 
        name: 'Three Spot Crab', 
        description: 'Frozen whole three spot crab.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/3sc.jpg', 
        category: 'Crabs',
        origin: 'Pakistan',
        scientificName: 'Portunus Sanguinolentus',
        sizes: '50/100, 100/150, 150/200, 200/300, 300/400 gm/pc',
        grades: 'A, AA, AAA',
        processing: 'Frozen Whole Round',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Premium Three Spot Crab freshly caught from Pakistan waters. Season starts with good landing. Delightfully salty with a slight hint of mineral sweetness, crab delivers all the appeal of seafood without the fishy aftertaste.',
        nutritionInfo: {
          calories: '97 per cup',
          protein: '21g per cup',
          fat: 'Less than 1g',
          carbs: '0g',
          omega3: true,
          vitaminB12: true,
          selenium: true,
          zinc: true,
          iron: true
        },
        healthBenefits: [
          'Rich in omega-3 fatty acids for heart health',
          'High in vitamin B12 and folate to prevent anemia',
          'Contains selenium for thyroid support',
          'Helps improve brain health and reduce dementia risk',
          'Low calorie, high protein food'
        ]
      },
    ]
  },
  {
    id: 'cephalopods',
    name: 'Cephalopods',
    description: 'Squid, cuttlefish, and octopus',
    icon: '🦑',
    products: [
      { 
        id: 28, 
        name: 'Cuttlefish', 
        description: 'Frozen whole round cuttlefish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/cuttlefishgulf.jpg', 
        category: 'Cephalopods',
        origin: 'Pakistan / Gulf',
        scientificName: 'Sepia Sp',
        sizes: 'U/50 to 1000gm/Up',
        grades: 'AA, A+, A',
        processing: 'Whole Round Block Frozen',
        packaging: 'Block Frozen',
        longDescription: 'Premium quality frozen Cuttlefish available from Pakistan and Gulf origin. Known for its tender texture and mild, sweet flavor. Perfect for Asian cuisines, grilling, and stir-frying.',
        nutritionInfo: {
          calories: '79 per 100g',
          protein: '16g per 100g',
          fat: '0.7g per 100g',
          carbs: '0.8g',
          vitaminB12: true,
          selenium: true,
          iron: true
        },
        healthBenefits: [
          'Very low in fat and calories',
          'Excellent source of vitamin B12',
          'High in protein for muscle maintenance',
          'Contains copper for red blood cell production',
          'Rich in phosphorus for bone health'
        ]
      },
      { 
        id: 29, 
        name: 'Loligo Squid', 
        description: 'Frozen whole round loligo squid.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/loligosquid.jpg', 
        category: 'Cephalopods',
        origin: 'Pakistan',
        scientificName: 'Loligo Duvauceli',
        sizes: 'U/3, 3/6, 6/10, 10/20, 20/40, 40/60, 60/80 pcs/kg',
        grades: 'AA, A+, A',
        processing: 'Whole Round Block Frozen',
        packaging: 'Block Frozen / IQF',
        longDescription: 'Premium Frozen Whole Round Loligo Squid available in big sizes. Pakistan origin with fresh landing. Available in multiple size grades from U/3 to 60/80. Grade AA, A+, and A quality available.',
        nutritionInfo: {
          calories: '92 per 100g',
          protein: '15.6g per 100g',
          fat: '1.4g per 100g',
          carbs: '3.1g',
          vitaminB12: true,
          selenium: true,
          zinc: true
        },
        healthBenefits: [
          'Low in calories and fat',
          'High in complete protein',
          'Excellent source of vitamin B12',
          'Contains zinc for immune function',
          'Rich in phosphorus and selenium'
        ]
      },
      { 
        id: 30, 
        name: 'Octopus', 
        description: 'Frozen whole round octopus.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/octopus.jpg', 
        category: 'Cephalopods',
        origin: 'Pakistan',
        scientificName: 'Vulgaris',
        sizes: 'U/50 to 1000gm/Up',
        grades: 'A+, A, B',
        processing: 'Whole Round Block Frozen',
        packaging: 'Block Frozen',
        longDescription: 'Fresh frozen whole round Octopus from Pakistan waters. Premium quality with excellent texture, ideal for international markets and Mediterranean cuisines. Perfect for grilling, braising, or making octopus salad.',
        nutritionInfo: {
          calories: '82 per 100g',
          protein: '14.9g per 100g',
          fat: '1g per 100g',
          carbs: '2.2g',
          vitaminB12: true,
          selenium: true,
          iron: true,
          zinc: true
        },
        healthBenefits: [
          'Very low in fat, high in protein',
          'Exceptionally rich in vitamin B12',
          'Contains iron for healthy blood cells',
          'High in selenium for thyroid function',
          'Source of omega-3 fatty acids'
        ]
      },
    ]
  },
  {
    id: 'shrimps-lobster',
    name: 'Shrimps & Lobster',
    description: 'Premium shrimps and lobsters from Arabian Sea',
    icon: '🦐',
    products: [
      { 
        id: 31, 
        name: 'Mud Spiny Lobster', 
        description: 'Frozen green bamboo / spiny lobster.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/mudspinylobster-300x300.jpg', 
        category: 'Shrimps & Lobster',
        origin: 'Pakistan',
        sizes: '200/300, 300/400, 400/500, 500/700, 700gm/Up',
        grades: 'A, AA',
        processing: 'Frozen Whole',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Premium Mud Spiny Lobster (Green Bamboo Lobster) from Pakistan. Known for its sweet, succulent meat. Perfect for grilling, steaming, or high-end restaurant preparations.',
        nutritionInfo: {
          calories: '89 per 100g',
          protein: '19g per 100g',
          fat: '0.9g per 100g',
          carbs: '0g',
          omega3: true,
          vitaminB12: true,
          selenium: true,
          zinc: true
        },
        healthBenefits: [
          'Excellent source of lean protein',
          'Very low in fat and calories',
          'Rich in zinc for immune health',
          'Contains omega-3 fatty acids',
          'High in selenium and copper'
        ]
      },
      { 
        id: 32, 
        name: 'Rock Lobster', 
        description: 'Frozen rock lobster.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/rocklobster-300x300.jpg', 
        category: 'Shrimps & Lobster',
        origin: 'Pakistan',
        sizes: '200/300, 300/400, 400/500, 500/700, 700gm/Up',
        grades: 'A, AA',
        processing: 'Frozen Whole',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Premium Rock Lobster from the Arabian Sea. Prized for its firm, sweet flesh and minimal fishy taste. Ideal for luxury dining and export markets.'
      },
      { 
        id: 33, 
        name: 'HLSO Pink Shrimps', 
        description: 'Frozen sea catch headless shell on pink/brown shrimps.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hlbrown-300x300.jpg', 
        category: 'Shrimps & Lobster',
        origin: 'Pakistan',
        sizes: '16/20, 21/25, 26/30, 31/40, 41/50, 51/60 count',
        grades: 'A, AA',
        processing: 'Headless Shell On (HLSO)',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Sea-caught Headless Shell On Pink/Brown Shrimps from Pakistan. Sweet, succulent flavor perfect for grilling, boiling, or adding to curries and pasta dishes.',
        nutritionInfo: {
          calories: '99 per 100g',
          protein: '24g per 100g',
          fat: '0.3g per 100g',
          carbs: '0.2g',
          omega3: true,
          vitaminB12: true,
          selenium: true,
          iron: true
        },
        healthBenefits: [
          'Very high in protein, low in fat',
          'Excellent source of selenium',
          'Rich in astaxanthin antioxidant',
          'Contains iodine for thyroid health',
          'Good source of vitamin B12'
        ]
      },
      { 
        id: 34, 
        name: 'HLSO White Shrimps', 
        description: 'Frozen sea catch headless shell on white shrimps.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hlwhite-300x300.jpg', 
        category: 'Shrimps & Lobster',
        origin: 'Pakistan',
        sizes: '16/20, 21/25, 26/30, 31/40, 41/50, 51/60 count',
        grades: 'A, AA',
        processing: 'Headless Shell On (HLSO)',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Premium Sea-caught White Shrimps in Headless Shell On format. Known for their sweet, mild flavor and firm texture. Perfect for a variety of culinary applications.'
      },
      { 
        id: 35, 
        name: 'HOSO Pink Shrimps', 
        description: 'Frozen sea catch head on shell on pink/brown shrimps.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hosobrown-300x300.jpg', 
        category: 'Shrimps & Lobster',
        origin: 'Pakistan',
        sizes: '10/20, 16/20, 21/25, 26/30, 31/40, 41/50 count',
        grades: 'A, AA',
        processing: 'Head On Shell On (HOSO)',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Whole Head On Shell On Pink/Brown Shrimps from Pakistan. The head adds extra flavor when cooking. Ideal for grilling, BBQ, or making shrimp stock.'
      },
      { 
        id: 36, 
        name: 'HOSO White Shrimps', 
        description: 'Frozen sea catch head on shell on white shrimps.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hosowhite-300x300.jpg', 
        category: 'Shrimps & Lobster',
        origin: 'Pakistan',
        sizes: '10/20, 16/20, 21/25, 26/30, 31/40, 41/50 count',
        grades: 'A, AA',
        processing: 'Head On Shell On (HOSO)',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Premium Head On Shell On White Shrimps. Whole shrimps with head intact for maximum flavor. Perfect for Asian stir-fries, grilling, and traditional preparations.'
      },
      { 
        id: 37, 
        name: 'PUD Shrimps', 
        description: 'Frozen sea catch peeled undeveined shrimps.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/photo-gallery/imported_from_media_libray/pud.jpg', 
        category: 'Shrimps & Lobster',
        origin: 'Pakistan',
        sizes: '21/25, 26/30, 31/40, 41/50, 51/60, 61/70 count',
        grades: 'A, AA',
        processing: 'Peeled Undeveined (PUD)',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Ready-to-cook Peeled Undeveined Shrimps. Convenient format for quick meal preparation. Perfect for stir-fries, pastas, salads, and appetizers.'
      },
      { 
        id: 38, 
        name: 'White Tiger Shrimps', 
        description: 'Frozen sea catch white cat tiger shrimps.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hosotiger-300x300.jpg', 
        category: 'Shrimps & Lobster',
        origin: 'Pakistan',
        sizes: '10/15, 16/20, 21/25, 26/30, 31/40 count',
        grades: 'A, AA',
        processing: 'Head On Shell On',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Premium White Tiger Shrimps from Pakistan. Known for their distinctive striped appearance and sweet, firm meat. A premium choice for special occasions and gourmet dishes.'
      },
      { 
        id: 39, 
        name: 'Slipper Lobster', 
        description: 'Frozen slipper lobster.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/slipperlobster-300x300.jpg', 
        category: 'Shrimps & Lobster',
        origin: 'Pakistan',
        sizes: '100/150, 150/200, 200/300, 300gm/Up',
        grades: 'A, AA',
        processing: 'Frozen Whole',
        packaging: 'IQF / Block Frozen',
        longDescription: 'Frozen Slipper Lobster from Pakistan waters. Also known as Flathead Lobster. Sweet, tender meat similar to regular lobster but with a unique flat shape. Great for grilling and steaming.'
      },
    ]
  },
  {
    id: 'gulf-production',
    name: 'Gulf Production',
    description: 'Premium seafood from Gulf / Oman Origin',
    icon: '🌊',
    products: [
      { 
        id: 40, 
        name: 'Barracuda Fish', 
        description: 'Gulf origin frozen whole round barracuda fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/barracudagulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '500/1000, 1000/2000, 2000gm/Up',
        processing: 'Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Gulf origin Barracuda Fish, known for its firm texture and bold flavor. Popular in Middle Eastern and Asian cuisines for grilling and frying.'
      },
      { 
        id: 41, 
        name: 'Cat Fish (Gulf)', 
        description: 'Gulf origin frozen whole round cat fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/catfishgulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '500/1000, 1000/2000, 2000/3000, 3000gm/Up',
        processing: 'Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Premium Cat Fish from Gulf waters. Larger sizes available compared to Pakistan origin. Perfect for export markets requiring bigger fish.'
      },
      { 
        id: 42, 
        name: 'Cuttlefish (Gulf)', 
        description: 'Gulf origin frozen whole round cuttle fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/cuttlefishgulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: 'U/50 to 1000gm/Up',
        grades: 'AA, A+, A',
        processing: 'Whole Round Block Frozen',
        packaging: 'Block Frozen',
        longDescription: 'Premium Cuttlefish from Gulf waters. Known for excellent quality and larger sizes. Ideal for export markets in Asia and Europe.'
      },
      { 
        id: 43, 
        name: 'Giant Squid', 
        description: 'Gulf origin frozen whole round giant squid.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/giantsquidgulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '500/1000, 1000/2000, 2000gm/Up',
        processing: 'Whole Round Block Frozen',
        packaging: 'Block Frozen',
        longDescription: 'Giant Squid from Gulf waters. Much larger than regular squid, perfect for processing into squid rings, steaks, or for grilling whole.'
      },
      { 
        id: 44, 
        name: 'Grey Croaker Fish', 
        description: 'Gulf origin frozen whole round big size grey croaker (with maws).', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/croakergulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '500/700, 700/1000, 1000/2000, 2000gm/Up',
        processing: 'Frozen Whole Round with Maws',
        packaging: 'Carton Packed',
        longDescription: 'Big Size Grey Croaker from Gulf waters, available with maws (fish bladder). The maws are highly valued in Chinese cuisine for soups and medicinal purposes.'
      },
      { 
        id: 45, 
        name: 'Grey Mullet', 
        description: 'Gulf origin frozen whole round grey mullet.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/greymulletgulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '200/300, 300/500, 500/700, 700gm/Up',
        processing: 'Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Premium Grey Mullet from Gulf waters. Known for its firm flesh and mild, sweet flavor. The roe (bottarga) is a prized delicacy in Mediterranean cuisines.'
      },
      { 
        id: 46, 
        name: 'Hilsah Fish', 
        description: 'Gulf origin frozen whole round hilsha fish (toori fish).', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/hilshagulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '300/500, 500/700, 700/1000, 1000gm/Up',
        processing: 'Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Gulf origin Hilsah (Toori Fish), a prized fish in South Asian cuisines. Known for its rich, oily flesh and distinctive flavor. Popular for frying and making curries.'
      },
      { 
        id: 47, 
        name: 'Indian Mackerel (Gulf)', 
        description: 'Gulf origin frozen Indian mackerel.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/indianmackerelgulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: 'U/3, 2/4, 4/6, 6/8, 8/10 pcs per kg',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Branded Cartons',
        longDescription: 'Indian Mackerel from Gulf waters. Premium quality with excellent size range. Popular in Middle Eastern and South Asian markets.'
      },
      { 
        id: 48, 
        name: 'Mahi Mahi', 
        description: 'Gulf origin frozen whole round mahi mahi fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/mahimahigulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '1000/2000, 2000/4000, 4000gm/Up',
        processing: 'Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Premium Mahi Mahi (Dolphin Fish) from Oman/Gulf origin. A popular game fish known for its firm, lean flesh and mild, sweet flavor. Perfect for grilling, baking, or making fish tacos.'
      },
      { 
        id: 49, 
        name: 'Queen Fish', 
        description: 'Gulf origin frozen whole round queen fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/queenfishgulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '200/300, 300/500, 500/700, 700gm/Up',
        processing: 'Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Queen Fish from Gulf waters. A sleek, silvery fish with firm, white flesh. Popular for grilling, frying, and making fish steaks.'
      },
      { 
        id: 50, 
        name: 'Ribbon Fish (Gulf)', 
        description: 'Gulf origin frozen whole round ribbonfish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/ribbonfishgulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: 'U/3, 2/4, 4/6, 6/8 pcs per kg',
        processing: 'Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Ribbon Fish from Gulf waters. Known for its distinctive elongated shape and silver color. Popular in Asian markets for frying and grilling.'
      },
      { 
        id: 51, 
        name: 'Sail Fish HGT', 
        description: 'Gulf origin frozen whole round sail fish (headless gutted).', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/02/sailfishhgtgulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '5/10, 10/20, 20/30 kg',
        processing: 'Headless Gutted Frozen',
        packaging: 'Carton Packed',
        longDescription: 'Gulf origin Sail Fish in Headless Gutted format. A large, prized game fish with firm, flavorful meat. Perfect for steaks, grilling, and smoking.'
      },
      { 
        id: 52, 
        name: 'Sardine (Gulf)', 
        description: 'Gulf origin frozen sardine fish.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/sardinegulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '8/10, 10/12, 12/15, 16/20 pcs per kg',
        processing: 'IQF Frozen Whole Round',
        packaging: 'Carton Packed',
        longDescription: 'Sardines from Gulf waters. Rich in omega-3 fatty acids and perfect for canning, smoking, or direct consumption.'
      },
      { 
        id: 53, 
        name: 'Yellow Fin Tuna', 
        description: 'Gulf origin frozen whole round yellow fin tuna.', 
        image: 'https://www.ajwafoodsent.com/Pakistan-Seafood/wp-content/uploads/2019/10/yftunagulf-300x300.jpg', 
        category: 'Gulf Production',
        origin: 'Gulf / Oman',
        sizes: '5/10, 10/20, 20/30, 30kg/Up',
        processing: 'Frozen Whole Round / Loins',
        packaging: 'Carton Packed',
        longDescription: 'Premium Yellow Fin Tuna from Gulf waters. Highly prized for sashimi and sushi preparations. Also available as loins for steaking. Rich in omega-3 fatty acids and high-quality protein.',
        nutritionInfo: {
          protein: '25g per 100g',
          omega3: true,
          vitaminB12: true,
          selenium: true
        },
        healthBenefits: [
          'Excellent source of lean protein',
          'High in omega-3 fatty acids',
          'Rich in vitamin B12 and selenium',
          'Supports heart and brain health'
        ]
      },
    ]
  },
];

export const getAllProducts = (): Product[] => {
  return categories.flatMap(category => category.products);
};

export const getProductsByCategory = (categoryId: string): Product[] => {
  const category = categories.find(c => c.id === categoryId);
  return category ? category.products : [];
};

export const getCategoryById = (categoryId: string): Category | undefined => {
  return categories.find(c => c.id === categoryId);
};
