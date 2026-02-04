import { Home, Store, ShoppingCart, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate, useLocation } from "react-router-dom";

interface NavigationItem {
  icon: React.ElementType;
  label: string;
  path: string;
  badge?: number;
}

interface BottomNavigationProps {
  cartCount?: number;
}

export const BottomNavigation = ({ cartCount = 0 }: BottomNavigationProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const navigationItems: NavigationItem[] = [
    { icon: Home, label: "Acceuil", path: "/" },
    { icon: Store, label: "Boutiques", path: "/shops" },
    { icon: ShoppingCart, label: "Panier", path: "/cart", badge: cartCount },
    { icon: User, label: "Profil", path: "/profile" },
  ];

  return (
      <nav className="fixed bottom-0 left-0 right-0 bg-nav-bg border-t border-border shadow-lg z-50">
        <div className="flex items-center justify-around py-2 px-4 max-w-md mx-auto">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
                <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={cn(
                        "flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-colors min-w-[60px] relative",
                        isActive
                            ? "text-accent"
                            : "text-muted-foreground hover:text-foreground"
                    )}
                >
                  <div className="relative">
                    <Icon className={cn("h-6 w-6", isActive && "scale-110")} />
                    {item.badge !== undefined && (
                        <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                        {item.badge > 9 ? '9+' : item.badge}
                        </span>
                    )}
                  </div>
                  <span className={cn(
                      "text-xs mt-1 font-medium",
                      isActive && "text-accent"
                  )}>
                {item.label}
              </span>
                </button>
            );
          })}
        </div>
      </nav>
  );
};