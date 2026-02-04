import { User, Package, Settings, LogOut, Store } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useOrders } from "@/hooks/useOrders";
import { Link, useNavigate } from "react-router-dom";
import {BottomNavigation} from "@/components/BottomNavigation.tsx";

export const Profile = () => {
  const { toast } = useToast();
  const { user, signOut } = useAuth();
  const { data: orders = [] } = useOrders();
  const navigate = useNavigate();

  const handleAction = (action: string) => {
    toast({
      title: "Fonctionnalité à venir",
      description: `${action} sera disponible prochainement.`,
    });
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/");
      toast({
        title: "Déconnexion réussie",
        description: "Vous avez été déconnecté avec succès.",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de se déconnecter.",
        variant: "destructive",
      });
    }
  };

  if (!user) {
    return (
        <div className="min-h-screen bg-feed-bg pb-20">
          <header className="sticky top-0 z-40 bg-nav-bg/95 backdrop-blur-sm border-b border-border">
            <div className="px-4 py-3">
              <h1 className="text-2xl font-bold text-foreground">Mon Profil</h1>
            </div>
          </header>

          <div className="flex flex-col items-center justify-center py-20 px-4">
            <User className="h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Connectez-vous</h2>
            <p className="text-muted-foreground text-center mb-4">
              Vous devez être connecté pour accéder à votre profil
            </p>
            <Button asChild>
              <Link to="/auth">Se connecter</Link>
            </Button>
          </div>
        </div>
    );
  }

  const profileSections = [
    {
      title: "Mes Commandes",
      icon: Package,
      items: [
        {
          label: "Commandes en cours",
          value: orders.filter(order => order.status === 'pending').length.toString()
        },
        {
          label: "Historique",
          value: `${orders.length} commande${orders.length > 1 ? 's' : ''}`
        },
      ]
    },
    {
      title: "Mes Informations",
      icon: User,
      items: [
        { label: "Email", value: user.email || "Non renseigné" },
        { label: "Membre depuis", value: new Date(user.created_at).toLocaleDateString("fr-FR") },
      ]
    }
  ];

  return (
      <div className="min-h-screen bg-feed-bg pb-20">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-nav-bg/95 backdrop-blur-sm border-b border-border">
          <div className="px-4 py-3">
            <h1 className="text-2xl font-bold text-foreground">Mon Profil</h1>
          </div>
        </header>

        <main className="px-4 py-6 max-w-md mx-auto space-y-4">
          {/* User Card */}
          <Card className="bg-product-card border-0 shadow-[var(--shadow-card)]">
            <div className="p-6 text-center space-y-4">
              <div className="w-20 h-20 bg-gradient-to-r from-accent to-secondary rounded-full mx-auto flex items-center justify-center">
                <User className="h-10 w-10 text-accent-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  {user.user_metadata?.display_name || user.email?.split('@')[0] || "Utilisateur"}
                </h2>
                <p className="text-muted-foreground">{user.email}</p>
              </div>
            </div>
          </Card>

          {/* Profile Sections */}
          {profileSections.map((section) => {
            const Icon = section.icon;
            return (
                <Card key={section.title} className="bg-product-card border-0 shadow-[var(--shadow-card)]">
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      <Icon className="h-5 w-5 text-accent" />
                      <h3 className="font-semibold text-foreground">{section.title}</h3>
                    </div>

                    <div className="space-y-3">
                      {section.items.map((item, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="text-muted-foreground">{item.label}</span>
                            <span className="font-medium text-foreground">{item.value}</span>
                          </div>
                      ))}
                    </div>
                  </div>
                </Card>
            );
          })}

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
                variant="outline"
                className="w-full justify-start gap-3"
                onClick={() => handleAction("Devenir vendeur")}
            >
              <Store className="h-5 w-5" />
              Devenir vendeur
            </Button>

            <Button
                variant="outline"
                className="w-full justify-start gap-3"
                onClick={() => handleAction("Paramètres")}
            >
              <Settings className="h-5 w-5" />
              Paramètres
            </Button>

            <Button
                variant="outline"
                className="w-full justify-start gap-3 text-destructive hover:text-destructive"
                onClick={handleSignOut}
            >
              <LogOut className="h-5 w-5" />
              Se déconnecter
            </Button>
          </div>
        </main>
        <BottomNavigation />
      </div>
  );
};