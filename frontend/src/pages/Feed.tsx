import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SearchBar } from "@/components/SearchBar";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { useAddToCart } from "@/hooks/useCart";
import { useFavorites, useToggleFavorite } from "@/hooks/useFavorites";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ProductModal } from "@/components/ProductModal";
import Header from "@/components/Header";

export const Feed = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const { data: products = [], isLoading } = useProducts(searchQuery);
  const { data: favorites = [] } = useFavorites();
  const addToCart = useAddToCart();
  const toggleFavorite = useToggleFavorite();

  const handleAddToCart = (product: any) => {
    if (!user) {
      navigate("/auth");
      return;
    }
    addToCart.mutate({
      productId: product.id,
      quantity: 1,
      selectedSize: null,
      selectedColor: null
    });
  };

  const handleLike = (product: any) => {
    if (!user) {
      navigate("/auth");
      return;
    }
    toggleFavorite.mutate(product.id);
  };

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const productsWithLikes = products.map(product => ({
    ...product,
    shop: {
      id: product.shop_id,
      name: product.shop?.name || "Boutique",
    },
    isLiked: Array.isArray(favorites) ? favorites.includes(product.id) : false
  }));

  return (
      <div className="min-h-screen bg-background">
        <Header />

        <div className="pt-24 pb-20">
          {!user ? (
              <div className="flex flex-col items-center justify-center min-h-[calc(100vh-6rem)] p-4">
                <h2 className="text-2xl font-bold mb-4">Bienvenue sur notre plateforme</h2>
                <p className="text-muted-foreground mb-6 text-center">
                  Connectez-vous pour découvrir nos produits et commencer vos achats
                </p>
                <Button onClick={() => navigate("/auth")}>
                  Se connecter
                </Button>
              </div>
          ) : (
              <>

                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 p-4">
                      {[...Array(15)].map((_, i) => (
                          <div key={i} className="animate-pulse">
                            <div className="bg-muted aspect-square rounded-lg mb-3"></div>
                            <div className="h-4 bg-muted rounded mb-2"></div>
                            <div className="h-4 bg-muted rounded w-2/3"></div>
                          </div>
                      ))}
                    </div>
                ) : products && products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 p-4">
                      {productsWithLikes.map((product) => (
                          <ProductCard
                              key={product.id}
                              product={product}
                              onAddToCart={() => handleAddToCart(product)}
                              onLike={() => handleLike(product)}
                              onClick={() => handleProductClick(product)}
                          />
                      ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center min-h-[400px]">
                      <p className="text-muted-foreground">Aucun produit trouvé</p>
                    </div>
                )}
              </>
          )}
        </div>

        <ProductModal
            product={selectedProduct}
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setSelectedProduct(null);
            }}
        />
      </div>
  );
};