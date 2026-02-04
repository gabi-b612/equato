import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useCart, useUpdateCartItem, useRemoveFromCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";


export const Cart = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const { data: cartItems = [], isLoading } = useCart();
  const updateCartItem = useUpdateCartItem();
  const removeFromCart = useRemoveFromCart();

  const updateQuantity = (itemId: string, newQuantity: number) => {
    updateCartItem.mutate({ itemId, quantity: newQuantity });
  };

  const removeItem = (itemId: string) => {
    removeFromCart.mutate(itemId);
  };

  const total = cartItems.reduce((sum, item) => sum + (item.products.price * item.quantity), 0);

  const handleCheckout = () => {
    toast({
      title: "Commande en cours",
      description: "Votre commande sera traitée. Paiement à la livraison.",
    });
  };

  if (!user) {
    return (
        <div className="min-h-screen bg-feed-bg pb-20">
          <header className="sticky top-0 z-40 bg-nav-bg/95 backdrop-blur-sm border-b border-border">
            <div className="px-4 py-3">
              <h1 className="text-2xl font-bold text-foreground">Mon Panier</h1>
            </div>
          </header>

          <div className="flex flex-col items-center justify-center py-20 px-4">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Connectez-vous</h2>
            <p className="text-muted-foreground text-center mb-4">
              Vous devez être connecté pour voir votre panier
            </p>
            <Button asChild>
              <Link to="/auth">Se connecter</Link>
            </Button>
          </div>
        </div>
    );
  }

  if (isLoading) {
    return (
        <div className="min-h-screen bg-feed-bg pb-20">
          <header className="sticky top-0 z-40 bg-nav-bg/95 backdrop-blur-sm border-b border-border">
            <div className="px-4 py-3">
              <h1 className="text-2xl font-bold text-foreground">Mon Panier</h1>
            </div>
          </header>
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
          </div>
            <BottomNavigation cartCount={cartItems.length} />
        </div>
    );
  }

  if (cartItems.length === 0) {
    return (
        <div className="min-h-screen bg-feed-bg pb-20">
          <header className="sticky top-0 z-40 bg-nav-bg/95 backdrop-blur-sm border-b border-border">
            <div className="px-4 py-3">
              <h1 className="text-2xl font-bold text-foreground">Mon Panier</h1>
            </div>
          </header>

          <div className="flex flex-col items-center justify-center py-20 px-4">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Votre panier est vide</h2>
            <p className="text-muted-foreground text-center">
              Découvrez nos produits et ajoutez vos articles favoris
            </p>
          </div>
            <BottomNavigation cartCount={cartItems.length} />
        </div>
    );
  }

  return (
      <div className="min-h-screen bg-feed-bg pb-20">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-nav-bg/95 backdrop-blur-sm border-b border-border">
          <div className="px-4 py-3">
            <h1 className="text-2xl font-bold text-foreground">Mon Panier</h1>
            <p className="text-sm text-muted-foreground">{cartItems.length} article{cartItems.length > 1 ? 's' : ''}</p>
          </div>
        </header>

        <main className="px-4 py-6 max-w-md mx-auto space-y-4">
          {/* Cart Items */}
          {cartItems.map((item) => (
              <Card key={item.id} className="overflow-hidden border-0 bg-product-card shadow-[var(--shadow-card)]">
                <div className="flex p-4 gap-4">
                  <img
                      src={item.products.image}
                      alt={item.products.name}
                      className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div className="flex-1 space-y-2">
                    <div>
                      <h3 className="font-semibold text-foreground line-clamp-1">{item.products.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.products.shops.name}</p>
                    </div>

                    <div className="flex gap-2 text-xs">
                      {item.selected_size && (
                          <span className="bg-muted px-2 py-1 rounded">
                      Taille: {item.selected_size}
                    </span>
                      )}
                      {item.selected_color && (
                          <span className="bg-muted px-2 py-1 rounded">
                      {item.selected_color}
                    </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-bold text-price">{item.products.price}€</span>

                      <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={updateCartItem.isPending}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>

                        <span className="w-8 text-center font-medium">{item.quantity}</span>

                        <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={updateCartItem.isPending}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => removeItem(item.id)}
                            disabled={removeFromCart.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
          ))}

          {/* Total & Checkout */}
          <Card className="bg-product-card border-0 shadow-[var(--shadow-card)] mt-6">
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total</span>
                <span className="text-price">{total}€</span>
              </div>

              <Button
                  className="w-full bg-accent hover:bg-accent/90 text-white"
                  onClick={handleCheckout}
              >
                Commander (Paiement à la livraison)
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Paiement sécurisé à la livraison
              </p>
            </div>
          </Card>
        </main>
          <BottomNavigation cartCount={cartItems.length} />
      </div>
  );
};