import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SearchBar } from "@/components/SearchBar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Package } from "lucide-react";
import { useShops } from "@/hooks/useShops";
import { useAuth } from "@/hooks/useAuth";
import {BottomNavigation} from "@/components/BottomNavigation.tsx";

export const Shops = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();
    const { user } = useAuth();
    const { data: shops = [], isLoading } = useShops(searchQuery);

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

    return (
        <div className="min-h-screen bg-background">
            <header className="sticky top-0 z-40 bg-nav-bg/95 backdrop-blur-sm border-b border-border">
                <div className="px-4 py-3 space-y-3">
                    <h1 className="text-2xl font-bold text-foreground">Boutiques</h1>
                    <SearchBar
                        value={searchQuery}
                        onChange={setSearchQuery}
                        placeholder="Rechercher une boutique..."
                    />
                </div>
            </header>

            <main className="px-4 py-6 max-w-6xl mx-auto">
                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <Card key={i} className="p-6 animate-pulse">
                                <div className="space-y-4">
                                    <div className="w-full h-48 bg-muted rounded-lg"></div>
                                    <div className="space-y-2">
                                        <div className="h-4 bg-muted rounded w-3/4"></div>
                                        <div className="h-3 bg-muted rounded w-1/2"></div>
                                        <div className="h-3 bg-muted rounded w-full"></div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {shops.map((shop) => (
                            <Card
                                key={shop.id}
                                className="overflow-hidden border-0 bg-product-card shadow-[var(--shadow-card)] hover:shadow-lg transition-shadow cursor-pointer"
                                onClick={() => navigate(`/shop/${shop.id}`)}
                            >
                                <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden">
                                    {shop.image ? (
                                        <img src={shop.image} alt={shop.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-4xl font-bold text-muted-foreground">
                      {shop.name.charAt(0)}
                    </span>
                                    )}
                                </div>

                                <div className="p-6 space-y-4">
                                    <div className="space-y-2">
                                        <div className="flex items-start justify-between">
                                            <h3 className="text-xl font-bold text-foreground">{shop.name}</h3>
                                            <div className="flex items-center gap-1">
                                                <Star className="h-4 w-4 fill-accent text-accent" />
                                                <span className="text-sm font-medium">{shop.rating || 0}</span>
                                            </div>
                                        </div>

                                        {shop.description && (
                                            <p className="text-sm text-muted-foreground line-clamp-3">
                                                {shop.description}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1 text-muted-foreground">
                                            <Package className="h-4 w-4" />
                                            <span className="text-sm">{shop.product_count || 0} produits</span>
                                        </div>
                                        <Button variant="default" size="sm">
                                            Visiter la boutique
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}

                {shops.length === 0 && searchQuery && !isLoading && (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">
                            Aucune boutique trouvée pour "{searchQuery}"
                        </p>
                    </div>
                )}
            </main>
            <BottomNavigation />
        </div>
    );
};