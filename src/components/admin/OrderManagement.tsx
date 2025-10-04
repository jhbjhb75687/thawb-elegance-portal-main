import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { format } from "date-fns";

// Helper function to convert hex color to readable name
const getColorName = (hexColor: string): string => {
  if (!hexColor || !hexColor.startsWith("#")) return hexColor;
  
  const hex = hexColor.toLowerCase();
  const colorMap: { [key: string]: string } = {
    "#000000": "Black",
    "#ffffff": "White",
    "#ff0000": "Red",
    "#00ff00": "Green",
    "#0000ff": "Blue",
    "#ffff00": "Yellow",
    "#ff00ff": "Magenta",
    "#00ffff": "Cyan",
    "#800000": "Maroon",
    "#808000": "Olive",
    "#008000": "Dark Green",
    "#800080": "Purple",
    "#008080": "Teal",
    "#000080": "Navy",
    "#ffa500": "Orange",
    "#ffc0cb": "Pink",
    "#a52a2a": "Brown",
    "#808080": "Gray",
    "#c0c0c0": "Silver",
    "#ffd700": "Gold",
    "#4b0082": "Indigo",
    "#ee82ee": "Violet",
    "#f5f5dc": "Beige",
    "#deb887": "Tan",
  };
  
  return colorMap[hex] || hexColor;
};

interface Order {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  items: any[];
  total: number;
  status: string;
  created_at: string;
}

const OrderManagement = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setOrders(data as Order[]);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId);

    if (error) {
      toast.error("Failed to update order status");
    } else {
      toast.success("Order status updated");
      
      // Remind admin to update stock when confirming order
      if (newStatus === "processing") {
        setTimeout(() => {
          toast.info("Remember to update the product stock quantities!", {
            duration: 5000,
          });
        }, 1000);
      }
      
      fetchOrders();
    }
  };

  const deleteOrder = async (orderId: string) => {
    const { error } = await supabase
      .from("orders")
      .delete()
      .eq("id", orderId);

    if (error) {
      toast.error("Failed to delete order");
    } else {
      toast.success("Order deleted successfully");
      fetchOrders();
    }
  };

  const handleCall = (phone: string) => {
    // Copy phone number to clipboard
    navigator.clipboard.writeText(phone);
    toast.success("Phone number copied!");
    // Open phone dialer
    window.location.href = `tel:${phone}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500";
      case "processing":
        return "bg-blue-500";
      case "shipped":
        return "bg-purple-500";
      case "delivered":
        return "bg-green-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const filteredOrders = statusFilter === "all" 
    ? orders 
    : orders.filter(order => order.status === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="font-playfair text-3xl font-bold">Order Management</h2>
        
        <div className="flex flex-wrap gap-2">
          <Button
            variant={statusFilter === "all" ? "default" : "outline"}
            onClick={() => setStatusFilter("all")}
            size="sm"
          >
            All
          </Button>
          <Button
            variant={statusFilter === "pending" ? "default" : "outline"}
            onClick={() => setStatusFilter("pending")}
            size="sm"
          >
            Waiting
          </Button>
          <Button
            variant={statusFilter === "processing" ? "default" : "outline"}
            onClick={() => setStatusFilter("processing")}
            size="sm"
          >
            Confirmed
          </Button>
          <Button
            variant={statusFilter === "cancelled" ? "default" : "outline"}
            onClick={() => setStatusFilter("cancelled")}
            size="sm"
          >
            Cancelled
          </Button>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <p className="text-center text-muted-foreground py-12">
          {statusFilter === "all" ? "No orders yet" : `No ${statusFilter} orders`}
        </p>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">Order #{order.id.slice(0, 8)}</h3>
                    <Badge className={getStatusColor(order.status)}>
                      {order.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(order.created_at), "PPpp")}
                  </p>
                  <div className="space-y-1">
                    <p className="text-sm">
                      <span className="font-medium">Customer:</span> {order.customer_name}
                    </p>
                    <div className="flex items-center gap-2">
                      <p className="text-sm">
                        <span className="font-medium">Phone:</span> {order.phone}
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleCall(order.phone)}
                        className="h-7 px-2"
                      >
                        Call
                      </Button>
                    </div>
                    <p className="text-sm">
                      <span className="font-medium">Address:</span> {order.address}
                    </p>
                  </div>
                  <p className="text-xl font-bold text-primary">
                    Total: ${order.total.toFixed(2)}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">Order Items</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {order.items.map((item: any, index: number) => (
                      <div key={index} className="text-sm flex justify-between">
                        <span>
                          {item.title} ({item.size}, {getColorName(item.color)}) x{item.quantity}
                        </span>
                        <span className="font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-3 space-y-2">
                    <label className="text-sm font-medium mb-2 block">Update Status</label>
                    <Select
                      value={order.status}
                      onValueChange={(value) => updateOrderStatus(order.id, value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="processing">Processing</SelectItem>
                        <SelectItem value="shipped">Shipped</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteOrder(order.id)}
                      className="w-full"
                    >
                      Delete Order
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
