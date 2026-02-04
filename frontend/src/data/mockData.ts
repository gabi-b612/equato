// Mock data for development
export const mockProducts = [
    {
        id: "1",
        name: "Robe d'été fleurie",
        price: 89,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=500&fit=crop",
        shop: { name: "Boutique Élégance", id: "shop1" },
        sizes: ["S", "M", "L", "XL"],
        isLiked: false
    },
    {
        id: "2",
        name: "Sneakers urbaines",
        price: 129,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop",
        shop: { name: "Street Style", id: "shop2" },
        sizes: ["39", "40", "41", "42", "43"],
        isLiked: true
    },
    {
        id: "3",
        name: "Sac à main cuir",
        price: 159,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop",
        shop: { name: "Maroquinerie Luxe", id: "shop3" },
        sizes: ["Unique"],
        isLiked: false
    },
    {
        id: "4",
        name: "T-shirt vintage",
        price: 35,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
        shop: { name: "Vintage Corner", id: "shop4" },
        sizes: ["XS", "S", "M", "L"],
        isLiked: false
    },
    {
        id: "5",
        name: "Jupe plissée",
        price: 67,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a13d27?w=500&h=500&fit=crop",
        shop: { name: "Mode Parisienne", id: "shop5" },
        sizes: ["34", "36", "38", "40", "42"],
        isLiked: true
    },
    {
        id: "6",
        name: "Veste en jean",
        price: 95,
        image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
        shop: { name: "Denim Factory", id: "shop6" },
        sizes: ["S", "M", "L", "XL"],
        isLiked: false
    }
];

export const mockShops = [
    {
        id: "shop1",
        name: "Boutique Élégance",
        description: "Mode féminine raffinée et moderne",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
        rating: 4.8,
        products: 156
    },
    {
        id: "shop2",
        name: "Street Style",
        description: "Streetwear et sneakers tendance",
        image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
        rating: 4.6,
        products: 89
    },
    {
        id: "shop3",
        name: "Maroquinerie Luxe",
        description: "Sacs et accessoires en cuir premium",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
        rating: 4.9,
        products: 67
    },
    {
        id: "shop4",
        name: "Vintage Corner",
        description: "Pièces vintage authentiques et uniques",
        image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400&h=300&fit=crop",
        rating: 4.5,
        products: 203
    }
];

export const mockUser = {
    id: "user1",
    name: "Marie Dubois",
    email: "marie.dubois@email.com",
    phone: "06 12 34 56 78",
    address: "123 Rue de la Mode, 75001 Paris",
    role: "buyer" as const,
    shoeSize: 38,
    clothesSize: "M"
};