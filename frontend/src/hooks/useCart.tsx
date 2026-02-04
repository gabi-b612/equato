import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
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
  products: {
    id: string;
    name: string;
    price: number;
    image: string;
    shops: {
      name: string;
    };
  };
}

export const useCart = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  return useQuery({
    queryKey: ["cart", user?.id],
    queryFn: async () => {
      if (!user) return [];

      // First get or create user's cart
      let { data: cart, error: cartError } = await supabase
        .from("carts")
        .select("id")
        .eq("user_id", user.id)
        .single();

      if (cartError && cartError.code === "PGRST116") {
        // Create cart if it doesn't exist
        const { data: newCart, error: createError } = await supabase
          .from("carts")
          .insert([{ user_id: user.id }])
          .select("id")
          .single();

        if (createError) throw createError;
        cart = newCart;
      } else if (cartError) {
        throw cartError;
      }

      // Get cart items
      const { data, error } = await supabase
        .from("cart_items")
        .select(`
          *,
          products (
            id,
            name,
            price,
            image,
            shops (
              name
            )
          )
        `)
        .eq("cart_id", cart.id);

      if (error) throw error;
      return data as CartItem[];
    },
    enabled: !!user,
  });
};

export const useAddToCart = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { user } = useAuth();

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
      if (!user) throw new Error("User must be logged in");

      // Get or create user's cart
      let { data: cart, error: cartError } = await supabase
        .from("carts")
        .select("id")
        .eq("user_id", user.id)
        .single();

      if (cartError && cartError.code === "PGRST116") {
        const { data: newCart, error: createError } = await supabase
          .from("carts")
          .insert([{ user_id: user.id }])
          .select("id")
          .single();

        if (createError) throw createError;
        cart = newCart;
      } else if (cartError) {
        throw cartError;
      }

      // Check if item already exists in cart
      const { data: existingItem, error: checkError } = await supabase
        .from("cart_items")
        .select("*")
        .eq("cart_id", cart.id)
        .eq("product_id", productId)
        .eq("selected_size", selectedSize || null)
        .eq("selected_color", selectedColor || null)
        .maybeSingle();

      if (checkError) throw checkError;

      if (existingItem) {
        // Update quantity
        const { data, error } = await supabase
          .from("cart_items")
          .update({ quantity: existingItem.quantity + quantity })
          .eq("id", existingItem.id)
          .select()
          .single();

        if (error) throw error;
        return data;
      } else {
        // Add new item
        const { data, error } = await supabase
          .from("cart_items")
          .insert([{
            cart_id: cart.id,
            product_id: productId,
            quantity,
            selected_size: selectedSize || null,
            selected_color: selectedColor || null,
          }])
          .select()
          .single();

        if (error) throw error;
        return data;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast({
        title: "Ajouté au panier",
        description: "Le produit a été ajouté à votre panier.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter le produit au panier.",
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
        const { error } = await supabase
          .from("cart_items")
          .delete()
          .eq("id", itemId);

        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("cart_items")
          .update({ quantity })
          .eq("id", itemId)
          .select()
          .single();

        if (error) throw error;
        return data;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le panier.",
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
      const { error } = await supabase
        .from("cart_items")
        .delete()
        .eq("id", itemId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast({
        title: "Produit retiré",
        description: "Le produit a été retiré du panier.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de retirer le produit du panier.",
        variant: "destructive",
      });
      console.error("Error removing from cart:", error);
    },
  });
};