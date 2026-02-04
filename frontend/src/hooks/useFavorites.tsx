import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "./useAuth";

export const useFavorites = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["favorites", user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from("user_favorites")
        .select("product_id")
        .eq("user_id", user.id);

      if (error) throw error;
      return data.map(item => item.product_id);
    },
    enabled: !!user,
  });
};

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (productId: string) => {
      if (!user) throw new Error("User must be logged in");

      // Check if already favorited
      const { data: existing, error: checkError } = await supabase
        .from("user_favorites")
        .select("id")
        .eq("user_id", user.id)
        .eq("product_id", productId)
        .maybeSingle();

      if (checkError) throw checkError;

      if (existing) {
        // Remove from favorites
        const { error } = await supabase
          .from("user_favorites")
          .delete()
          .eq("id", existing.id);

        if (error) throw error;
        return { action: "removed" };
      } else {
        // Add to favorites
        const { data, error } = await supabase
          .from("user_favorites")
          .insert([{
            user_id: user.id,
            product_id: productId,
          }])
          .select()
          .single();

        if (error) throw error;
        return { action: "added" };
      }
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      toast({
        title: result.action === "added" ? "Ajouté aux favoris" : "Retiré des favoris",
        description: result.action === "added" 
          ? "Le produit a été ajouté à vos favoris." 
          : "Le produit a été retiré de vos favoris.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de modifier les favoris.",
        variant: "destructive",
      });
      console.error("Error toggling favorite:", error);
    },
  });
};