import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Heart, Plus, Minus } from "lucide-react";
import { useAddToCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

interface ProductModalProps {
    product: any;
    isOpen: boolean;
    onClose: () => void;
}

export const ProductModal = ({ product, isOpen, onClose }: ProductModalProps) => {
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const [quantity, setQuantity] = useState(1);

    const { user } = useAuth();
    const addToCart = useAddToCart();
    const { data: favorites = [] } = useFavorites();

    const isLiked = Array.isArray(favorites) ? favorites.includes(product?.id) : false;

    const handleAddToCart = async () => {
        if (!user) {
            toast.error("Veuillez vous connecter pour ajouter au panier");
            return;
        }

        try {
            await addToCart.mutateAsync({
                productId: product.id,
                quantity,
                selectedSize: selectedSize || null,
                selectedColor: selectedColor || null
            });

            toast.success("Produit ajouté au panier!");
            onClose();
        } catch (error) {
            toast.error("Erreur lors de l'ajout au panier");
        }
    };

    if (!product) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">{product.name}</DialogTitle>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Image du produit */}
                    <div className="space-y-4">
                        <div className="relative">
                            <img
                                src={product.image || "/placeholder.svg"}
                                alt={product.name}
                                className="w-full h-96 object-cover rounded-lg"
                            />
                            <Button
                                variant="ghost"
                                size="sm"
                                className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                            >
                                <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                            </Button>
                        </div>

                        {/* Informations de la boutique */}
                        <div className="bg-muted p-4 rounded-lg">
                            <h4 className="font-semibold text-lg">{product.shops?.name}</h4>
                            <div className="flex items-center gap-2 mt-1">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-4 w-4 ${
                                                i < (product.shops?.rating || 0)
                                                    ? "fill-yellow-400 text-yellow-400"
                                                    : "text-gray-300"
                                            }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-muted-foreground">
                  ({product.shops?.rating || 0}/5)
                </span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">
                                {product.shops?.product_count || 0} produits disponibles
                            </p>
                        </div>
                    </div>

                    {/* Détails du produit */}
                    <div className="space-y-6">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Badge variant="secondary">{product.category}</Badge>
                                {product.stock === 0 && (
                                    <Badge variant="destructive">Rupture de stock</Badge>
                                )}
                            </div>
                            <h3 className="text-3xl font-bold text-primary">{product.price}€</h3>
                        </div>

                        {product.description && (
                            <div>
                                <h4 className="font-semibold mb-2">Description</h4>
                                <p className="text-muted-foreground">{product.description}</p>
                            </div>
                        )}

                        {/* Sélection des tailles */}
                        {product.sizes && product.sizes.length > 0 && (
                            <div>
                                <h4 className="font-semibold mb-3">Tailles disponibles</h4>
                                <div className="flex flex-wrap gap-2">
                                    {product.sizes.map((size: string) => (
                                        <Button
                                            key={size}
                                            variant={selectedSize === size ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setSelectedSize(size)}
                                        >
                                            {size}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Sélection des couleurs */}
                        {product.colors && product.colors.length > 0 && (
                            <div>
                                <h4 className="font-semibold mb-3">Couleurs disponibles</h4>
                                <div className="flex flex-wrap gap-2">
                                    {product.colors.map((color: string) => (
                                        <Button
                                            key={color}
                                            variant={selectedColor === color ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setSelectedColor(color)}
                                        >
                                            {color}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Sélection de la quantité */}
                        <div>
                            <h4 className="font-semibold mb-3">Quantité</h4>
                            <div className="flex items-center gap-3">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    disabled={quantity <= 1}
                                >
                                    <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-12 text-center font-semibold">{quantity}</span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setQuantity(quantity + 1)}
                                    disabled={quantity >= product.stock}
                                >
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">
                                Stock disponible: {product.stock} unités
                            </p>

                            <Button
                                onClick={handleAddToCart}
                                disabled={product.stock === 0 || addToCart.isPending}
                                className="w-full"
                                size="lg"
                            >
                                {addToCart.isPending
                                    ? "Ajout en cours..."
                                    : product.stock === 0
                                        ? "Produit indisponible"
                                        : `Ajouter au panier - ${(product.price * quantity).toFixed(2)}€`}
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};