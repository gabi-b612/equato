import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface Shop {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  image: string | null;
  rating: number | null;
  product_count: number | null;
  created_at: string;
  updated_at: string;
}

export const useShops = (searchQuery?: string) => {
  return useQuery({
    queryKey: ["shops", searchQuery],
    queryFn: async () => {
      let query = supabase.from("shops").select("*");

      if (searchQuery) {
        query = query.or(`name.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`);
      }

      const { data, error } = await query.order("created_at", { ascending: false });

      if (error) throw error;
      return data as Shop[];
    },
  });
};

export const useShop = (id: string) => {
  return useQuery({
    queryKey: ["shop", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("shops")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data as Shop;
    },
    enabled: !!id,
  });
};

export const useUserShops = (userId?: string) => {
  return useQuery({
    queryKey: ["user-shops", userId],
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await supabase
        .from("shops")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Shop[];
    },
    enabled: !!userId,
  });
};

export const useCreateShop = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (shopData: Omit<Shop, "id" | "created_at" | "updated_at">) => {
      const { data, error } = await supabase
        .from("shops")
        .insert([shopData])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shops"] });
      queryClient.invalidateQueries({ queryKey: ["user-shops"] });
      toast({
        title: "Boutique créée",
        description: "Votre boutique a été créée avec succès.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de créer la boutique.",
        variant: "destructive",
      });
      console.error("Error creating shop:", error);
    },
  });
};