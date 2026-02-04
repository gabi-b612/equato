import {useState} from "react";
import {Menu, ShoppingCart, User, Heart, Search, Plus} from "lucide-react";
import {useAuth} from "@/hooks/useAuth";
import {useCart} from "@/hooks/useCart";
import {Button} from "@/components/ui/button";
import {useNavigate} from "react-router-dom";

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const {user, signOut} = useAuth();
    const {data: cartItems = []} = useCart();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        await signOut();
        navigate("/auth");
    };

    return (
        <header className="fixed top-0 left-0 w-full bg-background shadow-md z-50 border-b">
            {/* Barre principale */}
            <div className="flex justify-between items-center px-4 sm:px-8 py-3">
                {/* Logo */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
                        <img src="/img/logo.png" className="h-14" alt="Logo"/>
                    </div>
                </div>

                {/* Barre de recherche */}
                <div className="flex-1 ml-4 hidden sm:flex">
                    <input
                        type="text"
                        placeholder="Rechercher des produits..."
                        className="flex w-10/12 px-4 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                    />
                    <button className="px-4 bg-primary text-primary-foreground rounded-r-md hover:bg-primary/90">
                        <Search size={28}/>
                    </button>
                </div>

                {/* Menu utilisateur */}
                <div className="hidden sm:flex items-center space-x-4 gap-2 text-foreground">

                    <div className="relative cursor-pointer" onClick={() => navigate("/cart")}>
                        <ShoppingCart size={36} className="hover:text-primary"/>
                        {cartItems.length > 0 && (
                            <span
                                className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {cartItems.length}
              </span>
                        )}
                    </div>

                    <div className="flex items-center gap-4 cursor-pointer">
                        <div onClick={() => navigate("/profile")}>
                            <p className="text-sm font-medium hover:text-primary">
                                Hello, {user?.user_metadata?.display_name || user?.email?.split("@")[0]}
                                <br/>
                                <span className="font-extrabold">Compte & Profil</span>
                            </p>
                        </div>
                        <img
                            className="w-12 h-12 rounded-full"
                            src="https://laravelui.spruko.com/tailwind/ynex/build/assets/images/faces/1.jpg"
                            alt="Profile"
                        />
                        <Button variant="ghost" onClick={handleSignOut} size="sm">
                            Déconnexion
                        </Button>
                    </div>
                </div>

                {/* Menu mobile */}
              {/*  <div className="flex sm:hidden items-center gap-2">*/}
              {/*      <div className="relative" onClick={() => navigate("/cart")}>*/}
              {/*          <ShoppingCart size={24} className="text-foreground"/>*/}
              {/*          {cartItems.length > 0 && (*/}
              {/*              <span*/}
              {/*                  className="absolute -top-1 -right-1 bg-primary text-primary-foreground rounded-full w-4 h-4 flex items-center justify-center text-xs">*/}
              {/*  {cartItems.length}*/}
              {/*</span>*/}
              {/*          )}*/}
              {/*      </div>*/}
              {/*      <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>*/}
              {/*          <Menu size={28} className="text-foreground"/>*/}
              {/*      </button>*/}
              {/*  </div>*/}
            </div>

            {/* Barre de recherche mobile */}
            <div className={`sm:hidden px-4 pb-2 ${mobileMenuOpen ? "block" : "hidden"}`}>
                <input
                    type="text"
                    placeholder="Rechercher des produits..."
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                />
            </div>

            {/* Menu mobile déroulant */}
            {mobileMenuOpen && (
                <nav className="sm:hidden px-4 pb-4 flex flex-col space-y-2 text-foreground bg-background border-t">
          <span
              className="hover:bg-muted px-2 py-1 rounded cursor-pointer"
              onClick={() => navigate("/add-shop")}
          >
            Créer Boutique
          </span>
                    <span
                        className="hover:bg-muted px-2 py-1 rounded cursor-pointer"
                        onClick={() => navigate("/profile")}
                    >
            Mon Profil
          </span>
                    <span
                        className="hover:bg-muted px-2 py-1 rounded cursor-pointer"
                        onClick={handleSignOut}
                    >
            Déconnexion
          </span>
                </nav>
            )}
        </header>
    );
};

export default Header;