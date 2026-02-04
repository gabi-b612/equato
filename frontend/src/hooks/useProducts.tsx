import { useQuery } from "@tanstack/react-query";
import { visitorService } from "@/lib/api";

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

export const useProducts = (page = 1) => {
  return useQuery({
    queryKey: ["products", page],
    queryFn: async () => {
      const response = await visitorService.getProducts(page);
      return response;
    },
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const data = await visitorService.getProduct(id);
      return data as Product;
    },
    enabled: !!id,
  });
};
