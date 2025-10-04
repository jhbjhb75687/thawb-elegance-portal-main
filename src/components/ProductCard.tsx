import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  image: string;
  colors?: string[];
}

const ProductCard = ({ id, title, price, image, colors }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden border-border hover:shadow-xl transition-all duration-500">
      <Link to={`/product/${id}`} className="block relative overflow-hidden">
        <div className="aspect-[3/4] overflow-hidden bg-muted">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Link>
      
      <div className="p-4 space-y-3">
        <Link to={`/product/${id}`}>
          <h3 className="font-playfair text-lg font-semibold group-hover:text-primary transition-colors">
            {title}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">
            ${price.toFixed(2)}
          </span>
          
          {colors && colors.length > 0 && (
            <div className="flex gap-1">
              {colors.slice(0, 3).map((color, index) => (
                <div
                  key={index}
                  className="w-5 h-5 rounded-full border-2 border-border"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          )}
        </div>
        
        <Button className="w-full group/btn bg-primary hover:bg-primary/90 transition-all duration-300">
          <ShoppingCart className="h-4 w-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
          Add to Cart
        </Button>
      </div>
    </Card>
  );
};

export default ProductCard;
