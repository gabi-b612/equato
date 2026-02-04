import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BottomNavigation } from "@/components/BottomNavigation";
import { Feed } from "./Feed";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";

const Index = () => {
  const { user, loading } = useAuth();
  const { data: cartItems = [] } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      // User is not authenticated, redirect to auth page
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="animate-pulse">Chargement...</div>
        </div>
    );
  }

  if (!user) {
    return null; // Will redirect to auth
  }

  return (
      <div className="relative">
        <Feed />
        <BottomNavigation cartCount={cartItems.length} />
      </div>
  );
};

export default Index;