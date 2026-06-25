// ==========================================================================
// PRODUCTS DATA & HELPER LOGIC - v2
// ==========================================================================

const PRODUCTS = [
    {
        id: "oak-chair",
        name: "Minimalist Oak Armchair",
        category: "Furniture",
        brand: "Samsung",
        price: 349.00,
        oldPrice: 429.00,
        badge: "New",
        rating: 4.8,
        reviewsCount: 34,
        description: "Crafted with clean lines and premium solid white oak, this armchair blends mid-century design with modern ergonomics. Includes high-density foam cushions covered in sustainable linen fabric.",
        details: "An architectural statement piece built for comfort. The minimalist frame showcases the natural grain of solid white oak, while the premium linen cushions are stain-resistant and fully removable for easy cleaning. Perfect for living rooms, reading nooks, or home offices.",
        specifications: {
            "Material": "Solid White Oak, Premium Linen Blend",
            "Dimensions": "H: 78cm x W: 68cm x D: 72cm",
            "Weight Capacity": "120 kg (265 lbs)",
            "Origin": "Designed in Denmark, Crafted in Portugal",
            "Assembly": "Fully Assembled"
        },
        images: [
            "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600",
            "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600",
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600"
        ],
        colors: [
            { name: "Natural Oak", code: "#D2B48C" },
            { name: "Obsidian Black", code: "#1C1C1E" },
            { name: "Smoked Walnut", code: "#5A4D41" }
        ],
        features: ["Metallic", "Super power"],
        condition: "Brand new",
        verified: true,
        inStock: true
    },
    {
        id: "ambient-lamp",
        name: "Brass Ambient Lamp",
        category: "Lighting",
        brand: "Apple",
        price: 189.00,
        oldPrice: 249.00,
        badge: "Featured",
        rating: 4.9,
        reviewsCount: 56,
        description: "A sculptural lighting fixture designed to cast a warm, atmospheric glow. Crafted from brushed brass with a sandblasted frosted glass orb diffuser, complete with three-stage touch dimming.",
        details: "Perfect for bedside tables or credenzas, this brass ambient lamp makes a subtle yet powerful design statement. Its frosted glass globe diffuses light evenly, eliminating harsh glare, while the solid metal base provides stability and a premium tactile touch dimmer.",
        specifications: {
            "Material": "Brushed Brass, Frosted Opal Glass",
            "Dimensions": "Height: 35cm, Globe Diameter: 18cm",
            "Light Source": "LED G9 Max 5W (Bulb Included)",
            "Dimming": "3-Stage Touch Dimmer (High, Medium, Low)",
            "Cable": "2m Black Textile Cord"
        },
        images: [
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600",
            "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600"
        ],
        colors: [
            { name: "Brushed Brass", code: "#D4AF37" },
            { name: "Satin Nickel", code: "#A0A0A0" }
        ],
        features: ["Metallic", "Large Memory"],
        condition: "Brand new",
        verified: true,
        inStock: true
    },
    {
        id: "wireless-speaker",
        name: "Concrete Wireless Speaker",
        category: "Smart Devices",
        brand: "Huawei",
        price: 279.00,
        oldPrice: 319.00,
        badge: "Limited",
        rating: 4.7,
        reviewsCount: 28,
        description: "An audio masterpiece cast in structural concrete. Featuring high-fidelity Bluetooth 5.2 connectivity, custom drivers, and a 16-hour rechargeable battery, packaged in a solid mineral housing.",
        details: "Defying the conventional plastic housings of consumer electronics, this speaker is individually cast in dense, fine-grade concrete. This heavy acoustic casing eliminates resonance and vibration, resulting in incredibly clear midtones and deep, natural bass responses.",
        specifications: {
            "Material": "Cast Fine-grain Concrete, Aluminium Mesh",
            "Connectivity": "Bluetooth 5.2, 3.5mm Aux Input",
            "Power Output": "30W RMS Class D Amplifier",
            "Battery": "3600mAh Li-ion (Up to 16 Hours Playback)",
            "Weight": "2.4 kg (5.3 lbs)"
        },
        images: [
            "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600",
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
        ],
        colors: [
            { name: "Raw Slate Concrete", code: "#808080" },
            { name: "Alabaster White Concrete", code: "#EAE6DF" }
        ],
        features: ["8GB Ram", "Super power", "Metallic"],
        condition: "Refurbished",
        verified: false,
        inStock: true
    },
    {
        id: "teapot-set",
        name: "Terracotta Teapot Set",
        category: "Lifestyle",
        brand: "Pocco",
        price: 115.00,
        oldPrice: 145.00,
        badge: "",
        rating: 3.2,
        reviewsCount: 19,
        description: "An organic ceramic tea set comprising a hand-thrown terracotta teapot and four matching cups. Featuring a raw textured exterior and a clean, food-safe glazed interior.",
        details: "Celebrate the ritual of tea. This set is crafted using locally-sourced terracotta clay, highlighting the beautiful earthy orange color. The glazed interior makes cleaning effortless, while the raw exterior preserves the earthy texture and natural grip of the ceramic.",
        specifications: {
            "Material": "Natural Terracotta Clay (Food-safe glazed inside)",
            "Capacity": "Teapot: 850ml, Cups: 150ml (each)",
            "Care": "Hand Wash Recommended",
            "Heat Resistance": "Dishwasher-safe, Do not microwave",
            "Package Includes": "1 Teapot with lid, 4 Cups"
        },
        images: [
            "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=600",
            "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600"
        ],
        colors: [
            { name: "Terracotta Clay", code: "#D87A56" }
        ],
        features: ["Plastic cover"],
        condition: "Old items",
        verified: true,
        inStock: true
    },
    {
        id: "french-press",
        name: "Premium Ceramic French Press",
        category: "Lifestyle",
        brand: "Lenovo",
        price: 95.00,
        oldPrice: 120.00,
        badge: "Popular",
        rating: 4.2,
        reviewsCount: 42,
        description: "Double-walled ceramic coffee press designed to maintain brewing temperature. Includes a matte charcoal ceramic finish and a copper-plated stainless steel filtration plunger.",
        details: "Enjoy coffee at its absolute peak. Standard glass presses lose heat rapidly; this press uses double-walled insulating stoneware to keep coffee hot for up to an hour. The fine mesh copper plunger filters out sediment perfectly for a full-bodied, clean brew.",
        specifications: {
            "Material": "Double-walled Stoneware Ceramic, Copper Plated Stainless Steel",
            "Capacity": "950ml (approx. 8 cups of espresso size)",
            "Filter System": "Dual-stage Micro-mesh Filter",
            "Insulation": "Double-wall thermal insulation",
            "Finish": "Matte Charcoal Exterior"
        },
        images: [
            "https://images.unsplash.com/photo-1570222034659-c2241c0a004a?w=600",
            "https://images.unsplash.com/photo-1598908314732-07113901949e?w=600"
        ],
        colors: [
            { name: "Matte Charcoal", code: "#2B2B2B" },
            { name: "Sage Grey", code: "#8A9A86" }
        ],
        features: ["Metallic", "Plastic cover"],
        condition: "Brand new",
        verified: false,
        inStock: true
    },
    {
        id: "soy-candle",
        name: "Organic Soy Wax Candle",
        category: "Lifestyle",
        brand: "Apple",
        price: 45.00,
        oldPrice: 58.00,
        badge: "",
        rating: 4.5,
        reviewsCount: 12,
        description: "A clean-burning soy wax candle hand-poured into a reusable ceramic tumbler. Infused with natural essential oils of cedarwood, amber, and mountain moss.",
        details: "Scent your space naturally. Made from 100% sustainable soy wax with a lead-free organic cotton wick, this candle has a clean, slow burn of up to 50 hours. The custom blended essential oils create a subtle, soothing aroma reminiscent of a pine forest after rain.",
        specifications: {
            "Ingredients": "100% Soy Wax, Natural Essential Oils",
            "Burn Time": "45 - 50 Hours",
            "Container": "Handmade Speckled Ceramic Tumbler",
            "Wick": "Single Organic Cotton Wick",
            "Net Weight": "260g (9.2 oz)"
        },
        images: [
            "https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=600",
            "https://images.unsplash.com/photo-1612196808178-a75cf0a1f1c1?w=600"
        ],
        colors: [
            { name: "Speckled White", code: "#F2F0EA" }
        ],
        features: ["Large Memory"],
        condition: "Old items",
        verified: true,
        inStock: false
    },
    {
        id: "smart-watch",
        name: "Smart Fitness Watch",
        category: "Smart Devices",
        brand: "Samsung",
        price: 299.00,
        oldPrice: 399.00,
        badge: "Hot",
        rating: 4.6,
        reviewsCount: 88,
        description: "Advanced fitness tracking smartwatch with heart rate monitor, GPS, and 5-day battery life. Features AMOLED display and water resistance up to 50 meters.",
        details: "Your ultimate health companion. Monitor your heart rate 24/7, track over 100 workout modes, and get real-time GPS navigation on your wrist. The always-on AMOLED display is vibrant in any lighting condition.",
        specifications: {
            "Display": "1.4-inch AMOLED, 454x454 resolution",
            "Battery": "Up to 5 days typical use",
            "Water Resistance": "5ATM + IP68",
            "Sensors": "Heart Rate, SpO2, GPS, Accelerometer",
            "Compatibility": "Android 6.0+, iOS 12.0+"
        },
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
            "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600",
            "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600"
        ],
        colors: [
            { name: "Midnight Black", code: "#1C1C1E" },
            { name: "Silver", code: "#C0C0C0" },
            { name: "Rose Gold", code: "#B76E79" }
        ],
        features: ["Metallic", "8GB Ram"],
        condition: "Brand new",
        verified: true,
        inStock: true
    },
    {
        id: "camera-pro",
        name: "Canon EOS Digital Camera",
        category: "Smart Devices",
        brand: "Apple",
        price: 649.00,
        oldPrice: 799.00,
        badge: "Sale",
        rating: 4.8,
        reviewsCount: 124,
        description: "Professional-grade DSLR camera with 24.1MP APS-C sensor, 4K video recording, and built-in Wi-Fi for instant sharing. Perfect for both beginners and professionals.",
        details: "Capture the world in stunning detail. The 24.1MP CMOS sensor delivers exceptional image quality in any lighting condition, while the advanced autofocus system ensures every shot is pin-sharp. Shoot 4K UHD video at 30fps for cinematic results.",
        specifications: {
            "Sensor": "24.1MP APS-C CMOS",
            "Video": "4K UHD 30fps, Full HD 120fps",
            "ISO Range": "100-25600 (expandable to 51200)",
            "Autofocus": "45-point all cross-type AF",
            "Connectivity": "Wi-Fi, Bluetooth, NFC"
        },
        images: [
            "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600",
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
            "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=600"
        ],
        colors: [
            { name: "Classic Black", code: "#1C1C1C" },
            { name: "Silver Kit", code: "#C8C8C8" }
        ],
        features: ["8GB Ram", "Large Memory", "Metallic"],
        condition: "Brand new",
        verified: true,
        inStock: true
    },
    {
        id: "tshirt-multicolor",
        name: "T-Shirts with Multiple Colors",
        category: "Clothing",
        brand: "Samsung",
        price: 10.30,
        oldPrice: 15.00,
        badge: "Popular",
        rating: 4.4,
        reviewsCount: 210,
        description: "Premium quality cotton t-shirts available in a wide range of colors. Comfortable fit for everyday wear with a classic crew neck design.",
        details: "Made from 100% premium ring-spun cotton, these t-shirts offer exceptional softness and durability. The classic fit provides a relaxed, comfortable silhouette that looks great on all body types. Machine washable and resistant to shrinkage.",
        specifications: {
            "Material": "100% Ring-Spun Cotton",
            "Fit": "Classic / Regular Fit",
            "Neck": "Crew Neck",
            "Care": "Machine Wash Cold, Tumble Dry Low",
            "Available Sizes": "S, M, L, XL, XXL"
        },
        images: [
            "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600",
            "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600",
            "https://images.unsplash.com/photo-1503341960582-b45751874cf0?w=600"
        ],
        colors: [
            { name: "White", code: "#FFFFFF" },
            { name: "Black", code: "#1C1C1C" },
            { name: "Navy Blue", code: "#000080" },
            { name: "Red", code: "#FF0000" }
        ],
        features: ["Plastic cover"],
        condition: "Brand new",
        verified: true,
        inStock: true
    },
    {
        id: "jeans-jacket",
        name: "Jeans Jacket with Fur, Winter Style",
        category: "Clothing",
        brand: "Pocco",
        price: 42.00,
        oldPrice: 65.00,
        badge: "Winter",
        rating: 4.3,
        reviewsCount: 76,
        description: "Stylish winter jeans jacket with cozy fur lining. Features multiple pockets and adjustable waist for a perfect fit.",
        details: "Stay warm in style this winter. This premium denim jacket features a luxurious faux fur collar and lining that provides exceptional warmth without the weight. The classic denim exterior adds a timeless aesthetic that pairs with any outfit.",
        specifications: {
            "Material": "98% Cotton Denim, 2% Elastane",
            "Lining": "Faux Fur",
            "Pockets": "4 pockets (2 chest, 2 side)",
            "Closure": "Button Front",
            "Care": "Machine Wash, Do not bleach"
        },
        images: [
            "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600",
            "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600"
        ],
        colors: [
            { name: "Classic Blue", code: "#1560BD" },
            { name: "Dark Wash", code: "#2D3A5F" }
        ],
        features: ["Plastic cover"],
        condition: "Brand new",
        verified: true,
        inStock: true
    },
    {
        id: "winter-coat",
        name: "Brown Winter Coat, Formal Wear",
        category: "Clothing",
        brand: "Lenovo",
        price: 12.50,
        oldPrice: 18.00,
        badge: "",
        rating: 4.1,
        reviewsCount: 43,
        description: "Elegant brown winter coat for formal occasions. Features a tailored fit with premium wool blend fabric.",
        details: "Make a refined statement this season. This formal winter coat is crafted from a premium wool-polyester blend that provides warmth without bulk. The tailored silhouette and classic brown colorway make it versatile for both office and evening wear.",
        specifications: {
            "Material": "60% Wool, 40% Polyester",
            "Lining": "100% Polyester Satin",
            "Closure": "Hidden button closure",
            "Length": "Below knee",
            "Care": "Dry Clean Only"
        },
        images: [
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600",
            "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600"
        ],
        colors: [
            { name: "Caramel Brown", code: "#8B4513" },
            { name: "Charcoal Grey", code: "#4A4A4A" }
        ],
        features: ["Metallic"],
        condition: "Brand new",
        verified: true,
        inStock: true
    },
    {
        id: "travel-backpack",
        name: "Jeans Travel Bag, Dual Zip",
        category: "Clothing",
        brand: "Apple",
        price: 34.00,
        oldPrice: 49.00,
        badge: "New",
        rating: 4.5,
        reviewsCount: 67,
        description: "Durable denim travel bag with dual zip compartments and ergonomic straps. Perfect for day trips and everyday use.",
        details: "The ultimate travel companion. This spacious backpack features dual zip compartments, multiple interior pockets, and water-resistant denim fabric. The padded back panel and adjustable straps ensure all-day comfort even when fully loaded.",
        specifications: {
            "Material": "Heavy-duty Denim, Polyester lining",
            "Capacity": "35 Liters",
            "Pockets": "2 main + 4 side + laptop pocket",
            "Dimensions": "47cm x 30cm x 18cm",
            "Features": "Dual zip, water-resistant base"
        },
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
            "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600"
        ],
        colors: [
            { name: "Denim Blue", code: "#1560BD" },
            { name: "Black Denim", code: "#1C1C2E" }
        ],
        features: ["Large Memory"],
        condition: "Brand new",
        verified: true,
        inStock: true
    }
];

// Helper Functions
function getAllProducts() {
    return [...PRODUCTS];
}

function getProductById(id) {
    return PRODUCTS.find(product => product.id === id);
}

function getRelatedProducts(category, excludeId, limit = 3) {
    const sameCategory = PRODUCTS.filter(p => p.category === category && p.id !== excludeId);
    if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
    
    // Fill remaining with other products
    const others = PRODUCTS.filter(p => p.category !== category && p.id !== excludeId);
    return [...sameCategory, ...others].slice(0, limit);
}

function filterAndSortProducts({ 
    categories = [], 
    brands = [],
    features = [],
    minPrice = 0, 
    maxPrice = 10000, 
    condition = "Any",
    ratings = [],
    verifiedOnly = false,
    searchQuery = "", 
    sortBy = "featured" 
}) {
    let filtered = [...PRODUCTS];

    if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
    }

    if (categories.length > 0) {
        filtered = filtered.filter(p => categories.includes(p.category));
    }

    if (brands.length > 0) {
        filtered = filtered.filter(p => brands.includes(p.brand));
    }

    if (features.length > 0) {
        filtered = filtered.filter(p => p.features && p.features.some(f => features.includes(f)));
    }

    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);

    if (condition !== "Any") {
        filtered = filtered.filter(p => p.condition === condition);
    }

    if (ratings.length > 0) {
        filtered = filtered.filter(p => {
            const floorRating = Math.floor(p.rating);
            return ratings.includes(floorRating);
        });
    }

    if (verifiedOnly) {
        filtered = filtered.filter(p => p.verified);
    }

    if (sortBy === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
}

function getCategoriesList() {
    const categoriesSet = new Set(PRODUCTS.map(p => p.category));
    return Array.from(categoriesSet);
}

function getMaxPrice() {
    return Math.max(...PRODUCTS.map(p => p.price));
}
