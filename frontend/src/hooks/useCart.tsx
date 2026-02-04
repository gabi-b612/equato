import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { clientService } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "./useAuth";

export interface CartItem {
  id: string;
  cart_id: string;
  product_id: string;
  quantity: number;
  selected_size: string | null;
  selected_color: string | null;
  created_at: string;
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    shop: {
      name: string;
    };
  };
}

export const useCart = () => {
  const { user, isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["cart", user?.id],
    queryFn: async () => {
      const data = await clientService.getCart();
      return data.items || [];
    },
    enabled: isAuthenticated,
  });
};

export const useAddToCart = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();

  return useMutation({
    mutationFn: async ({
      productId,
      quantity = 1,
      selectedSize,
      selectedColor
    }: {
      productId: string;
      quantity?: number;
      selectedSize?: string;
      selectedColor?: string;
    }) => {
      if (!isAuthenticated) {
        throw new Error("Vous devez être connecté");
      }

      const data = await clientService.addToCart(
        productId,
        quantity,
        selectedSize,
        selectedColor
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast({
        title: "Ajouté au panier",
        description: "Le produit a été ajouté à votre panier.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible d'ajouter le produit au panier.",
        variant: "destructive",
      });
      console.error("Error adding to cart:", error);
    },
  });
};

export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ itemId, quantity }: { itemId: string; quantity: number }) => {
      if (quantity <= 0) {
        await clientService.removeCartItem(itemId);
      } else {
        await clientService.updateCartItem(itemId, quantity);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de mettre à jour le panier.",
        variant: "destructive",
      });
      console.error("Error updating cart item:", error);
    },
  });
};

export const useRemoveFromCart = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (itemId: string) => {
      await clientService.removeCartItem(itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast({
        title: "Produit retiré",
        description: "Le produit a été retiré du panier.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de retirer le produit du panier.",
        variant: "destructive",
      });
      console.error("Error removing from cart:", error);
    },
  });
};

export const useClearCart = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async () => {
      await clientService.clearCart();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast({
        title: "Panier vidé",
        description: "Votre panier a été vidé.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de vider le panier.",
        variant: "destructive",
      });
      console.error("Error clearing cart:", error);
    },
  });
};
