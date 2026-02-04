import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Package, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SearchBar } from "@/components/SearchBar";
import { ProductModal } from "@/components/ProductModal";
import { useShop } from "@/hooks/useShops";
import { useProducts } from "@/hooks/useProducts";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/Header";
import {BottomNavigation} from "@/components/BottomNavigation.tsx";

export const ShopDetail = () => {
  const { shopId } = useParams<{ shopId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: shop, isLoading: shopLoading } = useShop(shopId!);
  const { data: allProducts = [] } = useProducts();
  
  // Filter products by shop and search query
  const shopProducts = allProducts.filter(product => {
    const matchesShop = product.shop_id === shopId;
    const matchesSearch = searchQuery 
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesShop && matchesSearch;
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold">Connexion requise</h2>
          <p className="text-muted-foreground">Connectez-vous pour voir les boutiques.</p>
          <Button onClick={() => navigate("/auth")}>Se connecter</Button>
        </div>
      </div>
    );
  }

  if (shopLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-24 px-4">
          <div className="animate-pulse space-y-6 max-w-6xl mx-auto">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="h-32 bg-muted rounded"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-64 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!shop) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-24 px-4 text-center">
          <h2 className="text-2xl font-bold">Boutique non trouvée</h2>
          <Button onClick={() => navigate(-1)} className="mt-4">
            Retour
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 px-4 pb-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Back button */}
          <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 ">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux boutiques
          </Button>

          {/* Shop header */}
          <Card className="p-6 bg-product-card">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                {shop.image ? (
                  <img src={shop.image} alt={shop.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl font-bold text-muted-foreground">
                    {shop.name.charAt(0)}
                  </span>
                )}
              </div>
              
              <div className="flex-1 space-y-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">{shop.name}</h1>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 fill-accent text-accent" />
                      <span className="font-medium">{shop.rating || 0}/5</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Package className="h-4 w-4" />
                      <span>{shop.product_count || 0} produits</span>
                    </div>
                  </div>
                </div>
                
                {shop.description && (
                  <p className="text-muted-foreground">{shop.description}</p>
                )}
              </div>
            </div>
          </Card>

          {/* Search bar */}
          <div className="max-w-md">
            <SearchBar 
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Rechercher dans cette boutique..."
            />
          </div>

          {/* Products section */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              Produits {searchQuery && `pour "${searchQuery}"`}
            </h2>
            
            {shopProducts.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg font-medium">
                  {searchQuery ? `Aucun produit trouvé pour "${searchQuery}"` : "Aucun produit dans cette boutique"}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {shopProducts.map((product) => (
                  <Card 
                    key={product.id} 
                    className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow bg-product-card border-0 shadow-[var(--shadow-card)]"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="aspect-square bg-muted flex items-center justify-center overflow-hidden">
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Package className="h-12 w-12 text-muted-foreground" />
                      )}
                    </div>
                    
                    <div className="p-4 space-y-2">
                      <h3 className="font-semibold text-foreground line-clamp-2">
                        {product.name}
                      </h3>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">
                          {product.price}€
                        </span>
                        {product.category && (
                          <Badge variant="secondary" className="text-xs">
                            {product.category}
                          </Badge>
                        )}
                      </div>
                      
                      {product.stock === 0 && (
                        <Badge variant="destructive" className="text-xs">
                          Rupture de stock
                        </Badge>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <BottomNavigation />
    </div>
  );
};