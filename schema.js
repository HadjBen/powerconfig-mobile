/* GENERATED from app/PowerConfig/src/ConfigSchema.cpp -- do not hand-edit.
   Regenerate with _agent/extract_schema.py so the mobile build cannot drift
   away from the desktop one. */
window.SCHEMA = [
 {
  "key": "base",
  "title": "1 · BASE",
  "seq": 1,
  "column": 0,
  "controls": [
   {
    "kind": "radio",
    "key": "size",
    "label": "Size",
    "options": [
     {
      "key": "personal",
      "label": "Personal 6\"",
      "price": 7.99
     },
     {
      "key": "small",
      "label": "Small 10\"",
      "price": 9.99
     },
     {
      "key": "medium",
      "label": "Medium 12\"",
      "price": 13.99
     },
     {
      "key": "large",
      "label": "Large 14\"",
      "price": 17.99
     },
     {
      "key": "xl",
      "label": "XL 18\"",
      "price": 22.99
     }
    ]
   },
   {
    "kind": "combo",
    "key": "crust",
    "label": "Crust",
    "options": [
     {
      "key": "classic",
      "label": "Classic hand-tossed",
      "price": 0.0
     },
     {
      "key": "thin",
      "label": "Thin & crispy",
      "price": 0.0
     },
     {
      "key": "thick",
      "label": "Thick pan",
      "price": 1.5
     },
     {
      "key": "deepdish",
      "label": "Deep dish",
      "price": 3.0
     },
     {
      "key": "glutenfree",
      "label": "Gluten-free",
      "price": 3.0
     },
     {
      "key": "cauliflower",
      "label": "Cauliflower",
      "price": 4.0
     },
     {
      "key": "sourdough",
      "label": "Sourdough",
      "price": 2.5
     }
    ]
   },
   {
    "kind": "radio",
    "key": "crustEdge",
    "label": "Crust edge",
    "options": [
     {
      "key": "plain",
      "label": "Plain rim",
      "price": 0.0
     },
     {
      "key": "cheesestuffed",
      "label": "Cheese-stuffed",
      "price": 3.5
     },
     {
      "key": "meatstuffed",
      "label": "Meat-stuffed",
      "price": 5.0
     },
     {
      "key": "folded",
      "label": "Folded calzone rim",
      "price": 1.0
     },
     {
      "key": "exposed",
      "label": "Exposed / no rim",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "slider",
    "key": "doughThickness",
    "label": "Dough thickness",
    "options": [],
    "def": 50,
    "min": 0,
    "max": 100,
    "bands": [
     {
      "from": 0,
      "label": "Paper-thin · cracker-like",
      "price": 0.0
     },
     {
      "from": 20,
      "label": "Thin",
      "price": 0.0
     },
     {
      "from": 40,
      "label": "Medium",
      "price": 0.0
     },
     {
      "from": 60,
      "label": "Thick",
      "price": 0.0
     },
     {
      "from": 80,
      "label": "Deep-pan",
      "price": 0.0
     },
     {
      "from": 95,
      "label": "Extra deep · almost a pie base",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "spin",
    "key": "quantity",
    "label": "Quantity",
    "options": [],
    "def": 1,
    "min": 1,
    "max": 10
   }
  ]
 },
 {
  "key": "sauce",
  "title": "2 · SAUCE",
  "seq": 2,
  "column": 0,
  "controls": [
   {
    "kind": "radio",
    "key": "sauceBase",
    "label": "Sauce base",
    "options": [
     {
      "key": "tomato",
      "label": "Classic tomato",
      "price": 0.0
     },
     {
      "key": "extratomato",
      "label": "Extra tomato",
      "price": 0.75
     },
     {
      "key": "white",
      "label": "White / alfredo",
      "price": 1.5
     },
     {
      "key": "bbq",
      "label": "BBQ",
      "price": 1.0
     },
     {
      "key": "buffalo",
      "label": "Buffalo",
      "price": 1.0
     },
     {
      "key": "pesto",
      "label": "Pesto",
      "price": 1.75
     },
     {
      "key": "garlicbutter",
      "label": "Garlic butter",
      "price": 1.5
     },
     {
      "key": "oliveoil",
      "label": "Olive oil base",
      "price": 1.0
     },
     {
      "key": "none",
      "label": "No sauce",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "dial",
    "key": "sauceAmount",
    "label": "Sauce amount",
    "options": [],
    "def": 50,
    "min": 0,
    "max": 100,
    "bands": [
     {
      "from": 0,
      "label": "Dry · no sauce at all",
      "price": 0.0
     },
     {
      "from": 15,
      "label": "Light smear",
      "price": 0.0
     },
     {
      "from": 35,
      "label": "Standard spread",
      "price": 0.0
     },
     {
      "from": 60,
      "label": "Generous",
      "price": 0.0
     },
     {
      "from": 80,
      "label": "Heavy · wet to the edge",
      "price": 0.0
     },
     {
      "from": 95,
      "label": "Flooded",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "radio",
    "key": "sauceSpread",
    "label": "Sauce spread",
    "options": [
     {
      "key": "whole",
      "label": "Whole pie",
      "price": 0.0
     },
     {
      "key": "left",
      "label": "Left",
      "price": 0.0
     },
     {
      "key": "right",
      "label": "Right",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "slider",
    "key": "sauceHeat",
    "label": "Sauce heat",
    "options": [],
    "def": 0,
    "min": 0,
    "max": 100,
    "bands": [
     {
      "from": 0,
      "label": "Not spicy",
      "price": 0.0
     },
     {
      "from": 20,
      "label": "Mild",
      "price": 0.0
     },
     {
      "from": 40,
      "label": "Medium",
      "price": 0.0
     },
     {
      "from": 60,
      "label": "Hot",
      "price": 0.0
     },
     {
      "from": 80,
      "label": "Very hot",
      "price": 0.0
     },
     {
      "from": 95,
      "label": "Extreme · for chili-heads only",
      "price": 0.0
     }
    ]
   }
  ]
 },
 {
  "key": "cheese",
  "title": "3 · CHEESE",
  "seq": 3,
  "column": 0,
  "controls": [
   {
    "kind": "radio",
    "key": "cheesePrimary",
    "label": "Primary cheese",
    "options": [
     {
      "key": "mozzarella",
      "label": "Mozzarella",
      "price": 0.0
     },
     {
      "key": "provolone",
      "label": "Provolone",
      "price": 1.0
     },
     {
      "key": "cheddar",
      "label": "Cheddar",
      "price": 1.0
     },
     {
      "key": "gouda",
      "label": "Smoked gouda",
      "price": 1.5
     },
     {
      "key": "feta",
      "label": "Feta",
      "price": 2.0
     },
     {
      "key": "vegan",
      "label": "Vegan mozzarella",
      "price": 2.5
     },
     {
      "key": "none",
      "label": "No cheese",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "slider",
    "key": "cheeseAmount",
    "label": "Cheese amount",
    "options": [],
    "def": 0,
    "min": 0,
    "max": 100,
    "bands": [
     {
      "from": 0,
      "label": "Base amount · included in the price",
      "price": 0.0
     },
     {
      "from": 25,
      "label": "Extra · 1.5x the base",
      "price": 1.0
     },
     {
      "from": 50,
      "label": "Double · 2x the base",
      "price": 2.0
     },
     {
      "from": 75,
      "label": "Triple · 3x the base",
      "price": 3.0
     },
     {
      "from": 95,
      "label": "Quadruple · 4x the base",
      "price": 4.0
     }
    ]
   },
   {
    "kind": "checks",
    "key": "cheeseBlend",
    "label": "Cheese blend (add more)",
    "options": [
     {
      "key": "parmesan",
      "label": "Parmesan",
      "price": 1.0
     },
     {
      "key": "pecorino",
      "label": "Pecorino",
      "price": 1.25
     },
     {
      "key": "blue",
      "label": "Blue cheese",
      "price": 1.75
     },
     {
      "key": "burrata",
      "label": "Burrata",
      "price": 2.5
     },
     {
      "key": "cream",
      "label": "Cream cheese",
      "price": 1.0
     },
     {
      "key": "smokedgouda",
      "label": "Smoked gouda",
      "price": 1.5
     }
    ]
   }
  ]
 },
 {
  "key": "meats",
  "title": "4 · MEATS",
  "seq": 4,
  "column": 1,
  "controls": [
   {
    "kind": "checks",
    "key": "halalMode",
    "label": "Halal",
    "options": [
     {
      "key": "halal",
      "label": "Halal only · no pork",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "checks",
    "key": "meats",
    "label": "Meats",
    "options": [
     {
      "key": "pepperoni",
      "label": "Pepperoni",
      "price": 1.75,
      "nonHalal": false,
      "halalLabel": "Pepperoni (halal)"
     },
     {
      "key": "salami",
      "label": "Salami",
      "price": 1.75,
      "nonHalal": true
     },
     {
      "key": "bacon",
      "label": "Bacon",
      "price": 2.0,
      "nonHalal": true
     },
     {
      "key": "ham",
      "label": "Ham",
      "price": 1.75,
      "nonHalal": true
     },
     {
      "key": "sausage",
      "label": "Italian sausage",
      "price": 2.0,
      "nonHalal": true
     },
     {
      "key": "chicken",
      "label": "Chicken",
      "price": 2.25
     },
     {
      "key": "prosciutto",
      "label": "Prosciutto",
      "price": 2.75,
      "nonHalal": true
     },
     {
      "key": "anchovies",
      "label": "Anchovies",
      "price": 2.5
     },
     {
      "key": "chorizo",
      "label": "Chorizo",
      "price": 2.25,
      "nonHalal": true
     },
     {
      "key": "groundbeef",
      "label": "Ground beef",
      "price": 2.25
     },
     {
      "key": "steak",
      "label": "Steak",
      "price": 3.25
     }
    ]
   }
  ]
 },
 {
  "key": "veg",
  "title": "5 · VEGETABLES",
  "seq": 5,
  "column": 1,
  "controls": [
   {
    "kind": "checks",
    "key": "veg",
    "label": "Vegetables",
    "options": [
     {
      "key": "mushrooms",
      "label": "Mushrooms",
      "price": 1.25
     },
     {
      "key": "cremini",
      "label": "Cremini",
      "price": 1.5
     },
     {
      "key": "portobello",
      "label": "Portobello",
      "price": 2.0
     },
     {
      "key": "greenpepper",
      "label": "Green pepper",
      "price": 1.25
     },
     {
      "key": "redpepper",
      "label": "Red pepper",
      "price": 1.5
     },
     {
      "key": "onion",
      "label": "Onion",
      "price": 1.0
     },
     {
      "key": "redonion",
      "label": "Red onion",
      "price": 1.25
     },
     {
      "key": "blackolives",
      "label": "Black olives",
      "price": 1.25
     },
     {
      "key": "kalamata",
      "label": "Kalamata olives",
      "price": 1.75
     },
     {
      "key": "greenolives",
      "label": "Green olives",
      "price": 1.25
     },
     {
      "key": "pineapple",
      "label": "Pineapple",
      "price": 1.5
     },
     {
      "key": "spinach",
      "label": "Spinach",
      "price": 1.5
     },
     {
      "key": "arugula",
      "label": "Arugula",
      "price": 1.75
     },
     {
      "key": "artichoke",
      "label": "Artichoke",
      "price": 2.25
     },
     {
      "key": "jalapeno",
      "label": "Jalapeño",
      "price": 1.25
     },
     {
      "key": "sundried",
      "label": "Sun-dried tomat",
      "price": 1.75
     }
    ]
   }
  ]
 },
 {
  "key": "herbs",
  "title": "6 · HERBS",
  "seq": 6,
  "column": 1,
  "controls": [
   {
    "kind": "checks",
    "key": "herbs",
    "label": "Herbs",
    "options": [
     {
      "key": "oregano",
      "label": "Oregano",
      "price": 0.0
     },
     {
      "key": "basil",
      "label": "Basil",
      "price": 0.0
     },
     {
      "key": "parsley",
      "label": "Parsley",
      "price": 0.0
     },
     {
      "key": "thyme",
      "label": "Thyme",
      "price": 0.0
     },
     {
      "key": "rosemary",
      "label": "Rosemary",
      "price": 0.0
     },
     {
      "key": "sage",
      "label": "Sage",
      "price": 0.0
     },
     {
      "key": "chives",
      "label": "Chives",
      "price": 0.0
     },
     {
      "key": "dill",
      "label": "Dill",
      "price": 0.0
     },
     {
      "key": "marjoram",
      "label": "Marjoram",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "dial",
    "key": "herbIntensity",
    "label": "Herb intensity",
    "options": [],
    "def": 50,
    "min": 0,
    "max": 100,
    "bands": [
     {
      "from": 0,
      "label": "Barely a pinch",
      "price": 0.0
     },
     {
      "from": 20,
      "label": "Light dusting",
      "price": 0.0
     },
     {
      "from": 40,
      "label": "Standard",
      "price": 0.0
     },
     {
      "from": 60,
      "label": "Well seasoned",
      "price": 0.0
     },
     {
      "from": 80,
      "label": "Heavy",
      "price": 0.0
     },
     {
      "from": 95,
      "label": "Maximum that stays edible",
      "price": 0.0
     }
    ]
   }
  ]
 },
 {
  "key": "spices",
  "title": "7 · SPICES",
  "seq": 7,
  "column": 1,
  "controls": [
   {
    "kind": "checks",
    "key": "spices",
    "label": "Spices",
    "options": [
     {
      "key": "blackpepper",
      "label": "Black pepper",
      "price": 0.0
     },
     {
      "key": "seasalt",
      "label": "Sea salt",
      "price": 0.0
     },
     {
      "key": "chiliflakes",
      "label": "Chili flakes",
      "price": 0.0
     },
     {
      "key": "paprika",
      "label": "Paprika",
      "price": 0.0
     },
     {
      "key": "smokedpaprika",
      "label": "Smoked paprika",
      "price": 0.0
     },
     {
      "key": "garlicpowder",
      "label": "Garlic powder",
      "price": 0.0
     },
     {
      "key": "onionpowder",
      "label": "Onion powder",
      "price": 0.0
     },
     {
      "key": "cumin",
      "label": "Cumin",
      "price": 0.0
     },
     {
      "key": "fennelseed",
      "label": "Fennel seed",
      "price": 0.0
     },
     {
      "key": "italian",
      "label": "Italian seasoning",
      "price": 0.0
     },
     {
      "key": "cayenne",
      "label": "Cayenne",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "slider",
    "key": "saltLevel",
    "label": "Salt level",
    "options": [],
    "def": 30,
    "min": 0,
    "max": 100,
    "bands": [
     {
      "from": 0,
      "label": "No added salt",
      "price": 0.0
     },
     {
      "from": 20,
      "label": "1/8 tsp",
      "price": 0.0
     },
     {
      "from": 40,
      "label": "1/4 tsp",
      "price": 0.0
     },
     {
      "from": 60,
      "label": "1/2 tsp",
      "price": 0.0
     },
     {
      "from": 80,
      "label": "3/4 tsp",
      "price": 0.0
     },
     {
      "from": 95,
      "label": "1 tsp · the most that stays edible",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "slider",
    "key": "pepperLevel",
    "label": "Pepper level",
    "options": [],
    "def": 20,
    "min": 0,
    "max": 100,
    "bands": [
     {
      "from": 0,
      "label": "No added pepper",
      "price": 0.0
     },
     {
      "from": 20,
      "label": "1/8 tsp",
      "price": 0.0
     },
     {
      "from": 40,
      "label": "1/4 tsp",
      "price": 0.0
     },
     {
      "from": 60,
      "label": "1/2 tsp",
      "price": 0.0
     },
     {
      "from": 80,
      "label": "3/4 tsp",
      "price": 0.0
     },
     {
      "from": 95,
      "label": "1 tsp · the most that stays edible",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "slider",
    "key": "chiliLevel",
    "label": "Chili level",
    "options": [],
    "def": 0,
    "min": 0,
    "max": 100,
    "bands": [
     {
      "from": 0,
      "label": "Not spicy",
      "price": 0.0
     },
     {
      "from": 20,
      "label": "Mild",
      "price": 0.0
     },
     {
      "from": 40,
      "label": "Medium",
      "price": 0.0
     },
     {
      "from": 60,
      "label": "Hot",
      "price": 0.0
     },
     {
      "from": 80,
      "label": "Very hot",
      "price": 0.0
     },
     {
      "from": 95,
      "label": "Suicidal",
      "price": 0.0
     }
    ]
   }
  ]
 },
 {
  "key": "oils",
  "title": "8 · OILS & FINISH",
  "seq": 8,
  "column": 2,
  "controls": [
   {
    "kind": "radio",
    "key": "oilType",
    "label": "Finishing oil",
    "options": [
     {
      "key": "none",
      "label": "No oil",
      "price": 0.0
     },
     {
      "key": "truffle",
      "label": "Truffle oil",
      "price": 1.0
     },
     {
      "key": "basiloil",
      "label": "Basil oil",
      "price": 0.85
     },
     {
      "key": "garlicoil",
      "label": "Garlic olive oil",
      "price": 0.8
     },
     {
      "key": "chilioil",
      "label": "Chili olive oil",
      "price": 0.75
     },
     {
      "key": "avocadooil",
      "label": "Avocado oil",
      "price": 0.7
     },
     {
      "key": "evoo",
      "label": "Extra virgin olive",
      "price": 0.6
     },
     {
      "key": "light",
      "label": "Light olive oil",
      "price": 0.5
     }
    ]
   },
   {
    "kind": "dial",
    "key": "oilAmount",
    "label": "Oil amount",
    "options": [],
    "def": 0,
    "min": 0,
    "max": 100,
    "bands": [
     {
      "from": 0,
      "label": "No finishing oil",
      "price": 0.0
     },
     {
      "from": 15,
      "label": "A light drizzle",
      "price": 0.0
     },
     {
      "from": 35,
      "label": "Even coating",
      "price": 0.0
     },
     {
      "from": 60,
      "label": "Generous",
      "price": 0.0
     },
     {
      "from": 80,
      "label": "Heavy gloss",
      "price": 0.0
     },
     {
      "from": 95,
      "label": "Drenched",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "checks",
    "key": "finishDrizzle",
    "label": "Finish drizzle",
    "options": [
     {
      "key": "pestodrizzle",
      "label": "Pesto drizzle",
      "price": 1.0
     },
     {
      "key": "hothoney",
      "label": "Hot honey",
      "price": 0.85
     },
     {
      "key": "balsamic",
      "label": "Balsamic glaze",
      "price": 0.8
     },
     {
      "key": "aioli",
      "label": "Garlic aioli",
      "price": 0.75
     },
     {
      "key": "ranch",
      "label": "Ranch",
      "price": 0.5
     }
    ]
   }
  ]
 },
 {
  "key": "bake",
  "title": "9 · BAKE & OVEN",
  "seq": 9,
  "column": 2,
  "controls": [
   {
    "kind": "radio",
    "key": "ovenType",
    "label": "Oven",
    "options": [
     {
      "key": "conveyor",
      "label": "Conveyor",
      "price": 0.0
     },
     {
      "key": "stone",
      "label": "Stone deck",
      "price": 1.0
     },
     {
      "key": "wood",
      "label": "Wood-fired",
      "price": 2.5
     },
     {
      "key": "gas",
      "label": "Gas",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "slider",
    "key": "bakeLevel",
    "label": "Bake style / level",
    "options": [],
    "def": 50,
    "min": 0,
    "max": 100,
    "bands": [
     {
      "from": 0,
      "label": "Barely warmed",
      "price": 0.0
     },
     {
      "from": 20,
      "label": "Light bake",
      "price": 0.0
     },
     {
      "from": 40,
      "label": "Just under",
      "price": 0.0
     },
     {
      "from": 60,
      "label": "Standard bake",
      "price": 0.0
     },
     {
      "from": 80,
      "label": "Well baked",
      "price": 0.0
     },
     {
      "from": 95,
      "label": "Near-charred",
      "price": 0.0
     }
    ]
   }
  ]
 },
 {
  "key": "cut",
  "title": "10 · CUT & PRESENTATION",
  "seq": 10,
  "column": 2,
  "controls": [
   {
    "kind": "radio",
    "key": "cutStyle",
    "label": "Cut",
    "options": [
     {
      "key": "six",
      "label": "6 slices",
      "price": 0.0
     },
     {
      "key": "eight",
      "label": "8 slices",
      "price": 0.0
     },
     {
      "key": "ten",
      "label": "10 slices",
      "price": 0.0
     },
     {
      "key": "twelve",
      "label": "12 slices",
      "price": 0.0
     },
     {
      "key": "squares",
      "label": "Squares",
      "price": 0.0
     },
     {
      "key": "uncut",
      "label": "Uncut",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "radio",
    "key": "boxStyle",
    "label": "Box",
    "options": [
     {
      "key": "standard",
      "label": "Standard",
      "price": 0.0
     },
     {
      "key": "insulated",
      "label": "Insulated",
      "price": 1.5
     },
     {
      "key": "eco",
      "label": "Eco",
      "price": 0.75
     }
    ]
   },
   {
    "kind": "checks",
    "key": "presentation",
    "label": "Presentation",
    "options": [
     {
      "key": "board",
      "label": "Serve on board",
      "price": 0.0
     },
     {
      "key": "utensils",
      "label": "Include utensils",
      "price": 0.0
     },
     {
      "key": "giftnote",
      "label": "Gift note",
      "price": 0.0
     }
    ]
   }
  ]
 },
 {
  "key": "delivery",
  "title": "11 · DELIVERY",
  "seq": 11,
  "column": 3,
  "controls": [
   {
    "kind": "line",
    "key": "custName",
    "label": "Full name",
    "options": []
   },
   {
    "kind": "line",
    "key": "custStreet",
    "label": "Street address",
    "options": []
   },
   {
    "kind": "line",
    "key": "custUnit",
    "label": "Apartment / unit",
    "options": []
   },
   {
    "kind": "line",
    "key": "custCity",
    "label": "City",
    "options": []
   },
   {
    "kind": "line",
    "key": "custEmail",
    "label": "Email (optional)",
    "options": []
   },
   {
    "kind": "line",
    "key": "custPostal",
    "label": "Postal code",
    "options": []
   },
   {
    "kind": "radio",
    "key": "deliveryWindow",
    "label": "Time window",
    "options": [
     {
      "key": "asap",
      "label": "ASAP",
      "price": 0.0
     },
     {
      "key": "min30",
      "label": "30 min",
      "price": 0.0
     },
     {
      "key": "min60",
      "label": "60 min",
      "price": 0.0
     },
     {
      "key": "min90",
      "label": "90 min",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "slider",
    "key": "tipPercent",
    "label": "Driver tip",
    "options": [],
    "def": 15,
    "min": 0,
    "max": 30,
    "bands": [
     {
      "from": 0,
      "label": "No tip",
      "price": 0.0
     },
     {
      "from": 5,
      "label": "Small · 5%",
      "price": 0.0
     },
     {
      "from": 10,
      "label": "Fair · 10%",
      "price": 0.0
     },
     {
      "from": 15,
      "label": "Standard · 15%",
      "price": 0.0
     },
     {
      "from": 20,
      "label": "Generous · 20%",
      "price": 0.0
     },
     {
      "from": 25,
      "label": "Very generous · 25%",
      "price": 0.0
     },
     {
      "from": 30,
      "label": "Maximum · 30%",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "checks",
    "key": "deliveryExtras",
    "label": "Delivery options",
    "options": [
     {
      "key": "contactless",
      "label": "Contactless drop-off",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "line",
    "key": "custNotes",
    "label": "Driver instructions",
    "options": []
   }
  ]
 },
 {
  "key": "payment",
  "title": "13 · PAYMENT",
  "seq": 12,
  "column": -1,
  "controls": [
   {
    "kind": "radio",
    "key": "paymentMethod",
    "label": "Payment method",
    "options": [
     {
      "key": "card",
      "label": "Credit card",
      "price": 0.0
     },
     {
      "key": "instore",
      "label": "Pay at store / on pickup",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "combo",
    "key": "cardType",
    "label": "Card type",
    "options": [
     {
      "key": "visa",
      "label": "Visa",
      "price": 0.0
     },
     {
      "key": "mastercard",
      "label": "Mastercard",
      "price": 0.0
     },
     {
      "key": "amex",
      "label": "American Express",
      "price": 0.0
     },
     {
      "key": "debit",
      "label": "Debit",
      "price": 0.0
     }
    ]
   },
   {
    "kind": "line",
    "key": "cardName",
    "label": "Name on card",
    "options": []
   },
   {
    "kind": "line",
    "key": "cardNumber",
    "label": "Card number",
    "options": []
   },
   {
    "kind": "line",
    "key": "cardExpiry",
    "label": "Expiry (MM/YY)",
    "options": []
   },
   {
    "kind": "line",
    "key": "cardCvc",
    "label": "Security code",
    "options": []
   }
  ]
 },
 {
  "key": "combo",
  "title": "12 · COMBO MEAL",
  "seq": 12,
  "column": 3,
  "controls": [
   {
    "kind": "checks",
    "key": "comboEnabled",
    "label": "Make it a combo",
    "options": [
     {
      "key": "on",
      "label": "Small fries + a drink + a dip",
      "price": 5.0
     }
    ]
   },
   {
    "kind": "radio",
    "key": "friesSize",
    "label": "Fries",
    "options": [
     {
      "key": "small",
      "label": "Small",
      "price": 0.0
     },
     {
      "key": "medium",
      "label": "Medium",
      "price": 2.0
     },
     {
      "key": "large",
      "label": "Large",
      "price": 4.0
     }
    ]
   },
   {
    "kind": "multiQty",
    "key": "comboDrink",
    "label": "Drinks",
    "options": [
     {
      "key": "coke",
      "label": "Coca-Cola",
      "price": 1.75
     },
     {
      "key": "dietcoke",
      "label": "Diet Coke",
      "price": 1.75
     },
     {
      "key": "cokezero",
      "label": "Coke Zero",
      "price": 1.75
     },
     {
      "key": "sprite",
      "label": "Sprite",
      "price": 1.75
     },
     {
      "key": "gingerale",
      "label": "Ginger ale",
      "price": 1.75
     },
     {
      "key": "fanta",
      "label": "Fanta orange",
      "price": 1.75
     },
     {
      "key": "rootbeer",
      "label": "Barq's root beer",
      "price": 1.75
     },
     {
      "key": "icedtea",
      "label": "Nestea iced tea",
      "price": 1.75
     },
     {
      "key": "water",
      "label": "Dasani water",
      "price": 1.25
     },
     {
      "key": "orangejuice",
      "label": "Orange juice",
      "price": 2.25
     },
     {
      "key": "applejuice",
      "label": "Apple juice",
      "price": 2.25
     },
     {
      "key": "sparkling",
      "label": "Perrier sparkling",
      "price": 2.5
     }
    ]
   },
   {
    "kind": "multiQty",
    "key": "comboDip",
    "label": "Dips",
    "options": [
     {
      "key": "ranch",
      "label": "Ranch",
      "price": 1.0
     },
     {
      "key": "garlic",
      "label": "Garlic dip",
      "price": 1.0
     },
     {
      "key": "chipotle",
      "label": "Chipotle mayo",
      "price": 1.0
     },
     {
      "key": "marinara",
      "label": "Marinara",
      "price": 1.0
     },
     {
      "key": "bbq",
      "label": "BBQ",
      "price": 1.0
     },
     {
      "key": "honeymustard",
      "label": "Honey mustard",
      "price": 1.0
     },
     {
      "key": "bluecheese",
      "label": "Blue cheese",
      "price": 1.0
     },
     {
      "key": "buffalo",
      "label": "Buffalo",
      "price": 1.0
     },
     {
      "key": "tzatziki",
      "label": "Tzatziki",
      "price": 1.0
     },
     {
      "key": "sweetchili",
      "label": "Sweet chili",
      "price": 1.0
     }
    ]
   }
  ]
 },
 {
  "key": "extras",
  "title": "14 · LOYALTY",
  "seq": 13,
  "column": -1,
  "controls": [
   {
    "kind": "checks",
    "key": "rewards",
    "label": "Rewards",
    "options": [
     {
      "key": "redeem",
      "label": "Redeem 750 loyalty points",
      "price": 5.0
     }
    ]
   }
  ]
 }
];

window.MONEY = {
 "freeDeliveryThreshold": 40.0,
 "deliveryFee": 3.99,
 "taxRate": 0.13,
 "loyaltyDiscount": 5.0,
 "freeToppings": 3,
 "maxToppings": 3
};
