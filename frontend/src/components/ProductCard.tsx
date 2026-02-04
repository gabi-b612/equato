import { ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  shop: {
    name: string;
    id: string;
  };
  sizes?: string[];
  isLiked?: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: string) => void;
  onLike?: (productId: string) => void;
  onClick?: (productId: string) => void;
}

export const ProductCard = ({ product, onAddToCart, onLike, onClick }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden border-0 bg-product-card shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-floating)] transition-all duration-300">
      <div 
        className="aspect-square relative overflow-hidden bg-feed-bg cursor-pointer"
        onClick={() => onClick?.(product.id)}
      >
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 bg-white/90 hover:bg-white shadow-md"
          onClick={(e) => {
            e.stopPropagation();
            onLike?.(product.id);
          }}
        >
          <Heart className={`h-4 w-4 ${product.isLiked ? 'fill-destructive text-destructive' : ''}`} />
        </Button>
      </div>
      
      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground font-medium">{product.shop.name}</p>
          <h3 className="font-semibold text-foreground line-clamp-2 leading-tight">{product.name}</h3>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-price">{product.price}€</span>
          <Button 
            variant="default"
            size="sm"
            className="bg-accent hover:bg-accent/90 text-white"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart?.(product.id);
            }}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Ajouter
          </Button>
        </div>
        
        {product.sizes && product.sizes.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {product.sizes.slice(0, 4).map((size) => (
              <span 
                key={size} 
                className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-md"
              >
                {size}
              </span>
            ))}
            {product.sizes.length > 4 && (
              <span className="px-2 py-1 text-xs text-muted-foreground">
                +{product.sizes.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};