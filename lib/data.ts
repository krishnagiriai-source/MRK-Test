// ─── NAVIGATION ───────────────────────────────────────────────
export type NavChild = { label: string; href: string; icon?: string; desc?: string };
export type NavItem  = { label: string; href: string; children?: NavChild[] };

export const NAV_ITEMS: NavItem[] = [
  { label: "Home",     href: "/" },
  { label: "About",    href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Gifting",  href: "/gifting" },
  { label: "Events",   href: "/events" },
  { label: "Blog",     href: "/blog" },
  { label: "FAQ",      href: "/faq" },
  { label: "Contact",  href: "/contact" },
  { label: "Careers",  href: "/careers" },
];

// ─── STATS ────────────────────────────────────────────────────
export const STATS = [
  { value: 27,   suffix: "+", label: "Years of Excellence" },
  { value: 213,  suffix: "+", label: "Team Members" },
  { value: 8,    suffix: "",  label: "Pan-India Offices" },
  { value: 5000, suffix: "+", label: "Happy Customers" },
  { value: 3000, suffix: "+", label: "Products Listed" },
  { value: 500,  suffix: "+", label: "International Brands" },
];

// ─── PRODUCT CATEGORIES ───────────────────────────────────────
export const CATEGORIES = [
  { emoji: "🥢", name: "Asian Cuisine",     desc: "Lee Kum Kee sauces, condiments and authentic Asian ingredients for professional kitchens", img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&q=85", brands: ["Lee Kum Kee","Triple Elephant","Yokoso","Sriraja Panich","Kewpie"] },
  { emoji: "☕", name: "Coffee & Tea",      desc: "Nestlé, Davidoff, Twinings premium beverages for luxury hospitality establishments",          img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=85", brands: ["Nestlé","Davidoff","Twinings","Splenda"] },
  { emoji: "🍝", name: "Italian Cuisine",   desc: "Cirio, La Valle, Urbani, Molino Pagani — authentic Italian from source to kitchen",           img: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800&q=85", brands: ["Cirio","La Valle","Urbani Truffles","Gallo"] },
  { emoji: "🫒", name: "Olive Oils & Olives",desc:"Figaro, Frantoia, Barbera — premium extra virgin olive oils and speciality olives",           img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=85", brands: ["Figaro","Barbera Oleifici","Frantoia","Primagoccia","Olymp"] },
  { emoji: "🍄", name: "Gourmet & Truffle", desc: "Urbani truffles and the world's most prestigious luxury gourmet ingredients",                 img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=85", brands: ["Urbani Truffles","Forno Bonomi","Freshos"] },
  { emoji: "🌾", name: "Flour & Baking",    desc: "Molino Pagani, Ewald Gelatine and premium baking ingredients for pastry professionals",       img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=85", brands: ["Molino Pagani","Ewald Gelatine","Forno Bonomi"] },
];

// ─── INDUSTRY TABS ────────────────────────────────────────────
export const INDUSTRIES = [
  {
    id:"hotels", label:"🏨 Hotels", img:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=80",
    title:"5-Star Hotel Supply Partners",
    points:[
      "Dedicated account managers for each property — personalised service at every level.",
      "500+ brands covering all kitchen segments, from Asian sauces to truffle products.",
      "Pan-India cold-chain logistics ensuring freshness from our warehouse to your kitchen.",
    ], cta:"Enquire for Hotels",
  },
  {
    id:"restaurants", label:"🍽️ Restaurants", img:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80",
    title:"Premium Restaurant Solutions",
    points:[
      "Authentic imported ingredients that define cuisine accuracy — Italian, Asian, Mediterranean.",
      "Flexible MOQ suited to standalone restaurants and large chains across multiple locations.",
      "Chef advisory service to match the right brand and product to your exact menu.",
    ], cta:"Enquire for Restaurants",
  },
  {
    id:"cafes", label:"☕ Cafes", img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=80",
    title:"Café & Beverage Partners",
    points:[
      "Davidoff, Twinings, Nestlé Nescafé Gold — premium beverages for café environments.",
      "Molino Pagani flour, Ewald Gelatine, Forno Bonomi — complete in-house bakery range.",
      "Attractive bulk pricing with consistent quality and on-time delivery guarantees.",
    ], cta:"Enquire for Cafes",
  },
  {
    id:"caterers", label:"🍳 Caterers", img:"https://images.unsplash.com/photo-1555244162-803834f70033?w=700&q=80",
    title:"Catering Company Solutions",
    points:[
      "Large-format supply for corporate events, weddings and bulk institutional catering.",
      "Reliable delivery aligned to your event calendar — never run short on the big day.",
      "Loyalty programmes and special rates for high-volume and repeat orders.",
    ], cta:"Enquire for Caterers",
  },
  {
    id:"distributors", label:"📦 Distributors", img:"https://images.unsplash.com/photo-1553413077-190dd305871c?w=700&q=80",
    title:"Distribution Partner Programme",
    points:[
      "Become an authorised MRK Foods distributor — represent 500+ international brands.",
      "Marketing support, product training, and back-office assistance for all partners.",
      "Attractive margins and exclusivity options for high-performing regional partners.",
    ], cta:"Become a Distributor",
  },
  {
    id:"trade", label:"🏪 Modern Trade", img:"https://images.unsplash.com/photo-1542838132-92c53300491e?w=700&q=80",
    title:"Modern Trade Supply",
    points:[
      "Shelf-ready packaging for premium supermarkets, hypermarkets and specialty food stores.",
      "Planogram and category management support to maximise shelf performance.",
      "In-store promotion coordination for new brand launches and listing support.",
    ], cta:"Enquire for Retail",
  },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────
export const TESTIMONIALS = [
  { quote:"MRK Foods has been our trusted supply partner for years. Their consistency in delivering premium international brands on time, every time, is what sets them apart. They understand the exacting standards of a Taj property.", author:"Executive Chef", role:"Taj Mahal Palace, Mumbai" },
  { quote:"The quality and reliability of MRK Foods' supply chain is exceptional. From specialty sauces to imported chocolates, they ensure our kitchen never compromises on quality. Truly a world-class partner.", author:"F&B Director", role:"The Oberoi, Mumbai" },
  { quote:"We operate across multiple Marriott properties in India and MRK Foods serves all of them with the same outstanding service. Their pan-India reach and product range is truly unmatched.", author:"Procurement Head", role:"Marriott International India" },
  { quote:"MRK Foods understands the complexity of institutional food supply at scale. Proactive team, authentic products, and service that is always five-star in every sense of the word.", author:"Corporate Chef", role:"ITC Hotels" },
];

// ─── CHEF TESTIMONIALS ────────────────────────────────────────
export const CHEFS = [
  { emoji:"👨‍🍳", name:"Chef Rajesh Kumar",    title:"Executive Chef, Taj Lands End Mumbai",    tag:"🥢 Asian Cuisine Expert",   stars:5, quote:"Lee Kum Kee sauces from MRK Foods have been the backbone of our Asian kitchen for over 8 years. The authenticity is unmatched." },
  { emoji:"👨‍🍳", name:"Chef Sanjay Malhotra", title:"Head Pastry Chef, The Oberoi New Delhi",  tag:"🥐 Pastry Expert",          stars:5, quote:"Urbani Truffles and Molino Pagani flour from MRK Foods are non-negotiable in my kitchen. No substitutes accepted." },
  { emoji:"👩‍🍳", name:"Chef Priya Nair",       title:"Executive Chef, Grand Hyatt Mumbai",      tag:"🍝 Italian Specialist",     stars:5, quote:"La Valle San Marzano tomatoes from MRK Foods are what make our Italian restaurant stand apart from all competition." },
  { emoji:"👨‍🍳", name:"Chef Arun Sundaram",    title:"Corporate Chef, ITC Hotels South",        tag:"☕ Café & Beverage",        stars:5, quote:"MRK Foods simplifies procurement across 12 ITC properties. One call, every product — always on schedule without fail." },
  { emoji:"👨‍🍳", name:"Chef Marco Fernandes",  title:"Head Chef Italian, JW Marriott Juhu",     tag:"🇮🇹 Italian Fine Dining",   stars:5, quote:"I trained in Italy. When I found MRK Foods carries Frantoia olive oil and Urbani truffles — the real thing — I gave them my complete trust." },
  { emoji:"👩‍🍳", name:"Chef Ritu Dalmia",      title:"Celebrity Chef & Restaurateur",           tag:"👑 Celebrity Endorsement",  stars:5, quote:"MRK Foods' curation of European brands is exceptional. They bring genuine Italian standards to India's finest professional kitchens." },
];

// ─── BRANDS ───────────────────────────────────────────────────
export const BRANDS = [
  { name:"Lee Kum Kee",       flag:"🇭🇰", country:"hongkong",    countryName:"Hong Kong",      founded:1888, cat:"Sauces & Condiments",     row:1, desc:"The world's most trusted name in Asian sauces — oyster sauce, hoisin, and more — used in 80% of India's 5-star hotel kitchens." },
  { name:"Figaro",             flag:"🇪🇸", country:"spain",       countryName:"Spain",          founded:1905, cat:"Olives & Olive Oil",       row:1, desc:"Spain's most iconic olive oil brand trusted by chefs worldwide. India's #1 imported olive oil brand since decades." },
  { name:"La Valle",           flag:"🇮🇹", country:"italy",       countryName:"Italy",          founded:1982, cat:"Italian Foods",            row:1, desc:"Finest Italian tomatoes including legendary San Marzano DOP — the chef's choice for authentic Italian cuisine worldwide." },
  { name:"Cirio",              flag:"🇮🇹", country:"italy",       countryName:"Italy",          founded:1856, cat:"Italian Foods",            row:1, desc:"170 years of Italian culinary excellence. Cirio's tomato range is the preferred choice of Italian restaurants across India." },
  { name:"Molino Pagani",      flag:"🇮🇹", country:"italy",       countryName:"Italy",          founded:1803, cat:"Flour & Baking",           row:1, desc:"Italy's finest flour mill since 1803. Premium flours for professional pizzerias, pastry chefs, and artisan bakeries." },
  { name:"Forno Bonomi",       flag:"🇮🇹", country:"italy",       countryName:"Italy",          founded:1850, cat:"Confectionery",            row:1, desc:"Handcrafted Italian confectionery since 1850. Savoiardi, amaretti and specialty biscuits for luxury hotel menus." },
  { name:"Urbani Truffles",    flag:"🇮🇹", country:"italy",       countryName:"Italy",          founded:1852, cat:"Gourmet & Luxury",         row:1, desc:"The world's most prestigious truffle brand since 1852. Authentic Italian black and white truffles for discerning kitchens." },
  { name:"Freshos",            flag:"🇮🇳", country:"india",       countryName:"India",          founded:null, cat:"Fresh Produce",            row:1, desc:"Premium fresh fruits and vegetables curated for India's top hospitality establishments and modern trade channels." },
  { name:"Nestlé",             flag:"🇨🇭", country:"switzerland", countryName:"Switzerland",    founded:1866, cat:"Beverages & Coffee",       row:1, desc:"World's largest food company. Nescafé Professional range for institutional supply to hotels, cafes and restaurants." },
  { name:"Twinings",           flag:"🇬🇧", country:"uk",          countryName:"United Kingdom", founded:1706, cat:"Premium Tea",              row:1, desc:"The world's oldest tea company since 1706. Served exclusively in India's finest hotel suites and executive boardrooms." },
  { name:"Davidoff",           flag:"🇨🇭", country:"switzerland", countryName:"Switzerland",    founded:null, cat:"Premium Coffee",           row:1, desc:"Ultra-premium coffee. The preferred choice in India's 5-star hotel lobbies, executive lounges and business suites." },
  { name:"Gallo",              flag:"🇪🇸", country:"spain",       countryName:"Spain",          founded:1856, cat:"Pasta & Rice",             row:2, desc:"Spain's most iconic pasta brand since 1856. Wide range of pasta varieties for restaurants, hotels and catering services." },
  { name:"Triple Elephant",    flag:"🇹🇭", country:"thailand",    countryName:"Thailand",       founded:null, cat:"Asian Sauces",             row:2, desc:"Authentic Thai sauces and condiments with bold, rich flavours of authentic Thai cuisine for professional kitchens." },
  { name:"Yokoso",             flag:"🇮🇳", country:"india",       countryName:"India",          founded:null, cat:"Asian Foods",              row:2, desc:"Premium Asian condiments and specialty ingredients for India's top Asian cuisine restaurants and hotels." },
  { name:"Ewald Gelatine",     flag:"🇩🇪", country:"germany",     countryName:"Germany",        founded:null, cat:"Baking Ingredients",       row:2, desc:"Germany's finest professional-grade gelatine for pastry chefs. Trusted for precision baking and high-end dessert creation." },
  { name:"Olymp",              flag:"🇬🇷", country:"greece",      countryName:"Greece",         founded:null, cat:"Greek Foods",              row:2, desc:"Finest flavours from Greece. Authentic Greek olives, oils, herbs and specialty products for Mediterranean-inspired menus." },
  { name:"Sriraja Panich",     flag:"🇹🇭", country:"thailand",    countryName:"Thailand",       founded:1935, cat:"Sauces & Condiments",     row:2, desc:"Thailand's original authentic Sriracha chili sauce since 1935. The definitive benchmark for Thai chili sauce globally." },
  { name:"Splenda",            flag:"🇺🇸", country:"usa",         countryName:"USA",            founded:null, cat:"Sweeteners",               row:2, desc:"World's #1 sucralose-based sweetener. Preferred zero-calorie sweetener in hotels, cafes and health-conscious restaurants." },
  { name:"Kewpie",             flag:"🇯🇵", country:"japan",       countryName:"Japan",          founded:1925, cat:"Condiments",               row:2, desc:"Japan's most beloved mayonnaise brand since 1925. Unique umami-rich flavour for Japanese cuisine restaurants and hotels." },
  { name:"Barbera Oleifici",   flag:"🇮🇹", country:"italy",       countryName:"Italy",          founded:1894, cat:"Olive Oil",                row:2, desc:"Award-winning olive oils from Palermo, Sicily since 1894. Cold-pressed extra virgin of the absolute finest quality." },
  { name:"Frantoia Fattoria",  flag:"🇮🇹", country:"italy",       countryName:"Italy",          founded:null, cat:"Ultra Premium Olive Oil",  row:2, desc:"Single-estate Sicilian extra virgin olive oil. The pinnacle of Italian olive oil craftsmanship and artisan production." },
  { name:"Primagoccia",        flag:"🇮🇹", country:"italy",       countryName:"Italy",          founded:null, cat:"Premium Olive Oil",        row:2, desc:"Premium first-press Italian olive oil — 'First Drop'. The finest essence of the Italian olive harvest at its purest." },
];

export const BRANDS_ROW1 = BRANDS.filter(b => b.row === 1).map(b => b.name);
export const BRANDS_ROW2 = BRANDS.filter(b => b.row === 2).map(b => b.name);

// ─── OFFICES ──────────────────────────────────────────────────
export const OFFICES = [
  {
    id:"mumbai",    city:"Mumbai",    state:"Maharashtra",  badge:"HEAD OFFICE ⭐", isHQ:true,
    address:"Vijay House, Ground Floor, Devidayal Compound, Near Samriddhi Garden, Bhandup West, Mumbai, Maharashtra – 400078",
    phone:["1800-889-3701 (Toll Free)","+91 22 2594 3580","+91 22 2266 479999"],
    email:["customer.care@mrkfoods.in","info@mrkfoods.in"],
    mapSrc:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.5!2d72.9385!3d19.1456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63ac4b6dd35%3A0x2c59d3ef8a86d36d!2sBhandup%20West%2C%20Mumbai%2C%20Maharashtra%20400078!5e0!3m2!1sen!2sin!4v1700000000000",
    mapsUrl:"https://maps.google.com/?q=Vijay+House+Devidayal+Compound+Bhandup+West+Mumbai",
    hours:"Monday – Saturday: 9:00 AM – 6:30 PM IST",
    person:"Head Office", lat:19.1456, lng:72.9385,
  },
  {
    id:"delhi",     city:"New Delhi", state:"Delhi",        badge:"NORTH INDIA",   isHQ:false,
    address:"Ground Floor, Property No. 744, Back Side, Kh.No. 531/1531/2, Bakshi Road No. 1, Ghitorni Village, New Delhi – 110030",
    phone:["+91 98886 55521"],
    email:["northindia@mrkfoods.in"],
    mapSrc:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.2!2d77.1311!3d28.5006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1dcb51b3a0fd%3A0x52c4c53e6b2f4f9b!2sGhitorni%2C%20New%20Delhi%2C%20Delhi%20110030!5e0!3m2!1sen!2sin!4v1700000000000",
    mapsUrl:"https://share.google/mXpe4Jd3CKlpRsoE3",
    hours:"Monday – Saturday: 9:00 AM – 6:30 PM IST",
    person:"North India Sales", lat:28.5006, lng:77.1311,
  },
  {
    id:"kolkata",   city:"Kolkata",   state:"West Bengal",  badge:"EAST INDIA",    isHQ:false,
    address:"P-46, Hide Road, Extension Taratalla, Kolkata, West Bengal – 700088",
    phone:["+91 93219 92956"],
    email:["sales01@mrkfoods.in"],
    mapSrc:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.2!2d88.3212!3d22.5018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027681ccb9f097%3A0x6e3e43e67e3e43e6!2sTaratalla%2C%20Kolkata%2C%20West%20Bengal%20700088!5e0!3m2!1sen!2sin!4v1700000000000",
    mapsUrl:"https://share.google/v3Tk9k4wzcU1tDIHs",
    hours:"Monday – Saturday: 9:00 AM – 6:30 PM IST",
    person:"East India Sales", lat:22.5018, lng:88.3212,
  },
  {
    id:"jaipur",    city:"Jaipur",    state:"Rajasthan",    badge:"RAJASTHAN",     isHQ:false,
    address:"Gangapol, Samod House, Near Jorawar Singh Gate, Amer Road, Jaipur, Rajasthan – 302002",
    phone:["+91 95947 23985"],
    email:["sheetal@mrkfoods.in"],
    mapSrc:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.4!2d75.8563!3d26.9280!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db40b7df04ec9%3A0x11eb77c1f9c7fa6c!2sAmer%20Rd%2C%20Jaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1700000000000",
    mapsUrl:"https://share.google/mbidpwk2OlpJ3FTjv",
    hours:"Monday – Saturday: 9:00 AM – 6:30 PM IST",
    person:"Rajasthan Sales", lat:26.9280, lng:75.8563,
  },
  {
    id:"hyderabad", city:"Hyderabad", state:"Telangana",    badge:"SOUTH INDIA",   isHQ:false,
    address:"No. 5-9-262/I & II, Rajiv Gandhi Nagar, Prashanthi Nagar, Kukatpally, Hyderabad – 500070",
    phone:["+91 95947 23981"],
    email:["arunkumar.n@mrkfoods.in"],
    mapSrc:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.4!2d78.3996!3d17.4947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93cbb2b7f9f7%3A0x1b5e9e9e9e9e9e9e!2sKukatpally%2C%20Hyderabad%2C%20Telangana%20500070!5e0!3m2!1sen!2sin!4v1700000000000",
    mapsUrl:"https://share.google/wDpNkYdLkZlFzRnJt",
    hours:"Monday – Saturday: 9:00 AM – 6:30 PM IST",
    person:"South India Sales", lat:17.4947, lng:78.3996,
  },
  {
    id:"chennai",   city:"Chennai",   state:"Tamil Nadu",   badge:"TAMIL NADU",    isHQ:false,
    address:"Balaji Foods, No. 9/11, Jayalakshmi Nagar, Moulivakkam, Chennai – 600125",
    phone:["+91 87544 71915"],
    email:["ramamurthy@balajifoods.com"],
    mapSrc:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.3!2d80.1558!3d13.0214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5260f7c1b2f7c1%3A0x7c1b2f7c1b2f7c1b!2sMoulivakkam%2C%20Chennai%2C%20Tamil%20Nadu%20600125!5e0!3m2!1sen!2sin!4v1700000000000",
    mapsUrl:"https://share.google/o3GrqBTyjslwA87cW",
    hours:"Monday – Saturday: 9:00 AM – 6:30 PM IST",
    person:"Tamil Nadu Sales", lat:13.0214, lng:80.1558,
  },
  {
    id:"bengaluru", city:"Bengaluru", state:"Karnataka",    badge:"KARNATAKA",     isHQ:false,
    address:"Godown No. 42, 60 Feet Road, J.C. Nagar Main Road, Kurubarhalli Mahalaxmi Puram, Bengaluru – 560086",
    phone:["+91 93422 01919"],
    email:["mitesh@saifoodspvtltd.com"],
    mapSrc:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.8!2d77.5745!3d13.0227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae178fa3a2a1a1%3A0xa1a1a1a1a1a1a1a1!2sMahalaxmi%20Puram%2C%20Bengaluru%2C%20Karnataka%20560086!5e0!3m2!1sen!2sin!4v1700000000000",
    mapsUrl:"https://share.google/JEhHqSIk4XhPEuLTh",
    hours:"Monday – Saturday: 9:00 AM – 6:30 PM IST",
    person:"Karnataka Sales", lat:13.0227, lng:77.5745,
  },
  {
    id:"pune",      city:"Pune",      state:"Maharashtra",  badge:"MAHARASHTRA",   isHQ:false,
    address:"118/22, Upper Shop No. 2, Kale Ashiyana, Munt World, Pashan, Pune – 411201",
    phone:["+91 98335 05114"],
    email:["suraj.jadhav@mrkfoods.in"],
    mapSrc:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.5!2d73.7683!3d18.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf26e81a97c9%3A0x9c97c97c97c97c97!2sPashan%2C%20Pune%2C%20Maharashtra%20411021!5e0!3m2!1sen!2sin!4v1700000000000",
    mapsUrl:"https://maps.app.goo.gl/N9S2Mr2zyf7fL26p8",
    hours:"Monday – Saturday: 9:00 AM – 6:30 PM IST",
    person:"Pune & Western Maharashtra", lat:18.5204, lng:73.7683,
  },
];

// ─── SEO ──────────────────────────────────────────────────────
export const SITE_CONFIG = {
  name:        "MRK Foods Private Limited",
  url:         "https://mrkfoods.in",
  description: "India's most trusted partner for premium international food brands since 1997. Serving 5-star hotels, restaurants, cafes and modern trade. 500+ brands. 8 offices. Toll Free: 1800-889-3701.",
  keywords:    "MRK Foods, food import India, premium food brands, Lee Kum Kee India, Figaro olive oil, Urbani Truffles, La Valle, Cirio, Molino Pagani, 5-star hotel food supply, restaurant food import, Dhiraj Dama, Mumbai food distributor",
  phone:       "1800-889-3701",
  email:       "info@mrkfoods.in",
  address:     "Vijay House, Ground Floor, Devidayal Compound, Near Samriddhi Garden, Bhandup West, Mumbai, Maharashtra 400078",
  founded:     "1997",
  social: {
    facebook:  "https://facebook.com/mrkfoodspvtltd",
    instagram: "https://instagram.com/mrkfoodspvtltd",
    youtube:   "https://youtube.com/mrkfoodspvtltd",
    linkedin:  "https://linkedin.com/company/mrkfoodspvtltd",
    linktree:  "https://linktr.ee/mrkfoods",
  },
};
