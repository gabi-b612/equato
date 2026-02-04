import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { clientService } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "./useAuth";

export interface Order {
  id: string;
  user_id: string;
  total: number;
  status: string;
  shipping_address: string;
  created_at: string;
  updated_at: string;
  items: Array<{
    id: string;
    order_id: string;
    product_id: string;
    quantity: number;
    price: number;
    product: {
      id: string;
      name: string;
      image: string;
    };
  }>;
}

export const useOrders = () => {
  const { user, isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["orders", user?.id],
    queryFn: async () => {
      const data = await clientService.getOrders();
      return data || [];
    },
    enabled: isAuthenticated,
  });
};

export const useOrder = (orderId: string) => {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      const data = await clientService.getOrder(orderId);
      return data as Order;
    },
    enabled: isAuthenticated && !!orderId,
  });
};

export const useCheckout = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();

  return useMutation({
    mutationFn: async (shipping_address: string) => {
      if (!isAuthenticated) {
        throw new Error("Vous devez être connecté");
      }

      const data = await clientService.checkout(shipping_address);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast({
        title: "Commande créée",
        description: "Votre commande a été créée avec succès.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de créer la commande.",
        variant: "destructive",
      });
      console.error("Error creating order:", error);
    },
  });
};

export const useCancelOrder = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (orderId: string) => {
      const data = await clientService.cancelOrder(orderId);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast({
        title: "Commande annulée",
        description: "Votre commande a été annulée.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible d'annuler la commande.",
        variant: "destructive",
      });
      console.error("Error canceling order:", error);
    },
  });
};
