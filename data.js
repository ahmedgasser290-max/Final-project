const products = [
  {
    id: 1,
    name: "OTF Essential Hoodie",
    price: 89.99,
    category: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
    description: "Premium heavyweight cotton hoodie with oversized fit. Features kangaroo pocket, ribbed cuffs, and the signature OTF embroidered logo.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    featured: true
  },
  {
    id: 2,
    name: "OTF Stealth Runner",
    price: 139.99,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop",
    description: "Lightweight performance sneakers with responsive cushioning and breathable mesh upper.",
    sizes: ["8", "9", "10", "11", "12", "13"],
    featured: true
  },
  {
    id: 3,
    name: "OTF Tech Joggers",
    price: 69.99,
    category: "Bottoms",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=500&fit=crop",
    description: "Tapered fit joggers crafted from moisture-wicking tech fabric. Zippered pockets keep your essentials secure.",
    sizes: ["S", "M", "L", "XL"],
    featured: true
  },
  {
    id: 4,
    name: "OTF Blackout Cap",
    price: 34.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=400&h=500&fit=crop",
    description: "Structured six-panel snapback cap in premium matte black. Adjustable snap closure fits all sizes.",
    sizes: ["One Size"],
    featured: false
  },
  {
    id: 5,
    name: "OTF Performance Tee",
    price: 44.99,
    category: "Tops",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
    description: "Athletic fit crew neck t-shirt in quick-dry performance fabric. Flatlock seams prevent chafing.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    featured: true
  },
  {
    id: 6,
    name: "OTF Bomber Jacket",
    price: 159.99,
    category: "Outerwear",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
    description: "Classic MA-1 bomber silhouette with modern updates. Water-resistant shell with quilted satin lining.",
    sizes: ["S", "M", "L", "XL"],
    featured: false
  },
  {
    id: 7,
    name: "OTF Gym Duffle",
    price: 74.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop",
    description: "Spacious gym duffle bag with separate shoe compartment. Water-resistant nylon construction.",
    sizes: ["One Size"],
    featured: false
  },
  {
    id: 8,
    name: "OTF Training Shorts",
    price: 49.99,
    category: "Bottoms",
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop",
    description: "Lightweight athletic shorts with built-in compression liner. 7-inch inseam for optimal range of motion.",
    sizes: ["S", "M", "L", "XL"],
    featured: false
  }
];

const categories = ["All", "Tops", "Hoodies", "Bottoms", "Outerwear", "Footwear", "Accessories"];

const suppliers = [
  { id: 1, name: "Premium Textiles Co.", location: "Los Angeles, CA", specialty: "Cotton & Blended Fabrics", rating: 4.8 },
  { id: 2, name: "SoleCraft Industries", location: "Portland, OR", specialty: "Performance Footwear", rating: 4.9 },
  { id: 3, name: "UrbanThread Supply", location: "New York, NY", specialty: "Streetwear Accessories", rating: 4.7 },
  { id: 4, name: "TechFiber Labs", location: "San Francisco, CA", specialty: "Moisture-Wicking Materials", rating: 4.6 },
  { id: 5, name: "Heritage Stitching", location: "Chicago, IL", specialty: "Outerwear & Jackets", rating: 4.8 }
];
