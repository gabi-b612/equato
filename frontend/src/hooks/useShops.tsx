import { useQuery } from "@tanstack/react-query";
import { visitorService } from "@/lib/api";

export interface Shop {
  id: string;
  name: string;
  description: string | null;
  image: string | null;
  rating: number | null;
  created_at: string;
  updated_at: string;
  products_count?: number;
  products?: any[];
}

export const useShops = (page = 1) => {
  return useQuery({
    queryKey: ["shops", page],
    queryFn: async () => {
      const response = await visitorService.getShops(page);
      return response;
    },
  });
};

export const useShop = (id: string) => {
  return useQuery({
    queryKey: ["shop", id],
    queryFn: async () => {
      const data = await visitorService.getShop(id);
      return data as Shop;
    },
    enabled: !!id,
  });
};
