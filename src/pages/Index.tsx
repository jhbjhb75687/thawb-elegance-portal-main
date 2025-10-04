import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import heroBanner from "@/assets/hero-banner.jpg";

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  main_image_index: number;
  colors: string[];
  featured: boolean;
}

const Index = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      // First try to get featured products
      let { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("featured", true)
        .limit(4);

      // If no featured products, get any products
      if (!error && (!data || data.length === 0)) {
        const result = await supabase
          .from("products")
          .select("*")
          .limit(4);
        
        data = result.data;
        error = result.error;
      }

      if (!error && data) {
        setFeaturedProducts(data);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBanner}
            alt="THAWB EL-HUSAM Collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white space-y-6 animate-fade-in">
            <h1 className="font-playfair text-5xl md:text-7xl font-bold leading-tight">
              Elegance in
              <span className="block text-secondary">Islamic Tradition</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Discover premium Islamic clothing crafted with tradition, elegance, and modern sophistication
            </p>
            <div className="flex gap-4 pt-4">
              <Link to="/shop">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold">
                  Shop Collection
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            Featured Collection
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our handpicked selection of premium Islamic clothing
          </p>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                image={product.images[product.main_image_index || 0] || "/placeholder.svg"}
                colors={product.colors}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-12">
            No featured products available yet
          </p>
        )}

        <div className="text-center">
          <Link to="/shop">
            <Button size="lg" variant="outline" className="hover:bg-primary hover:text-primary-foreground">
              View All Products
            </Button>
          </Link>
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold">
              The THAWB EL-HUSAM Story
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded on the principles of faith, tradition, and excellence, THAWB EL-HUSAM brings you
              premium Islamic clothing that honors our heritage while embracing contemporary elegance.
              Each piece is carefully crafted to provide comfort, modesty, and timeless style.
            </p>
            <Link to="/about">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
