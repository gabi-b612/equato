import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { clientService } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "./useAuth";

export const useFavorites = () => {
  const { user, isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["favorites", user?.id],
    queryFn: async () => {
      const data = await clientService.getFavorites();
      return data || [];
    },
    enabled: isAuthenticated,
  });
};

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();

  return useMutation({
    mutationFn: async (productId: string) => {
      if (!isAuthenticated) {
        throw new Error("Vous devez être connecté");
      }

      const data = await clientService.toggleFavorite(productId);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      toast({
        title: data.message || "Favoris mis à jour",
        description: data.message || "",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de modifier les favoris.",
        variant: "destructive",
      });
      console.error("Error toggling favorite:", error);
    },
  });
};
