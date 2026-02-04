import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image: string;
  sizes: string[] | null;
  colors: string[] | null;
  category: string | null;
  stock: number | null;
  shop_id: string;
  shop?: {
    id: string;
    name: string;
  };
  created_at: string;
  updated_at: string;
}

export const useProducts = (searchQuery?: string) => {
  return useQuery({
    queryKey: ["products", searchQuery],
    queryFn: async () => {
      let query = supabase
        .from("products")
        .select(`
          *,
          shops:shop_id (
            id,
            name
          )
        `);

      if (searchQuery) {
        query = query.ilike("name", `%${searchQuery}%`);
      }

      const { data, error } = await query.order("created_at", { ascending: false });

      if (error) throw error;

      return data.map((product: any) => ({
        ...product,
        shop: product.shops
      })) as Product[];
    },
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          shops:shop_id (
            id,
            name,
            description,
            rating
          )
        `)
        .eq("id", id)
        .single();

      if (error) throw error;

      return {
        ...data,
        shop: data.shops
      } as Product & {
        shop: {
          id: string;
          name: string;
          description: string | null;
          rating: number | null;
        };
      };
    },
    enabled: !!id,
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (productData: Omit<Product, "id" | "created_at" | "updated_at">) => {
      const { data, error } = await supabase
        .from("products")
        .insert([productData])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast({
        title: "Produit créé",
        description: "Le produit a été ajouté avec succès.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de créer le produit.",
        variant: "destructive",
      });
      console.error("Error creating product:", error);
    },
  });
};