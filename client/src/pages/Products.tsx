import { useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, Star, Filter } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { SEO } from "@/components/SEO";

export default function Products() {
  const { user, isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Fetch all products
  const { data: products, isLoading } = trpc.products.list.useQuery({
    limit: 100,
    offset: 0,
  });

  // Filter products by category if selected
  const filteredProducts = selectedCategory
    ? products?.filter((p) => p.category === selectedCategory)
    : products;

  // Get unique categories
  const categories = Array.from(
    new Set(products?.map((p) => p.category).filter(Boolean))
  );

  const addToCartMutation = trpc.cart.addItem.useMutation();

  const handleAddToCart = (productId: number) => {
    if (!isAuthenticated) {
      alert("Please log in to add items to cart");
      return;
    }
    addToCartMutation.mutate(
      { productId, quantity: 1 },
      {
        onSuccess: () => {
          alert("Added to cart!");
        },
        onError: (error) => {
          alert(`Error: ${error.message}`);
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <div className="text-center">
            <p className="text-muted-foreground">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20 pb-12">
      <SEO
        title="Shimla Travel Packages and Experiences"
        description="Browse curated Shimla travel packages, accommodations, and experiences for your Himachal Pradesh adventure."
        keywords="Shimla travel packages, Himachal Pradesh experiences, Shimla hotels, Shimla tours"
        canonicalPath="/products"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Shimla Travel Packages and Experiences",
          description: "Curated travel packages, accommodations, and experiences for Shimla visitors.",
          url: "https://shimlaguide.click/products",
        }}
      />
      <div className="container">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <h1
            className="mb-3 text-3xl font-bold text-foreground sm:mb-4 sm:text-4xl"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Travel Packages & Products
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
            Discover our curated collection of travel packages, accommodations,
            and experiences for your Shimla adventure.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4 lg:gap-8">
          {/* Sidebar Filters */}
          <div className="md:col-span-1">
            <div className="lg:sticky lg:top-24">
              <div className="flex items-center justify-between mb-6 md:hidden">
                <h3 className="font-bold text-foreground">Filters</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="w-4 h-4" />
                </Button>
              </div>

              {(showFilters || window.innerWidth >= 768) && (
                <Card className="border-border p-4 sm:p-6">
                  <h3 className="font-bold text-foreground mb-4">Categories</h3>
                  <div className="space-y-2">
                    <Button
                      variant={selectedCategory === null ? "default" : "outline"}
                      className="w-full justify-start"
                      onClick={() => setSelectedCategory(null)}
                    >
                      All Products
                    </Button>
                    {categories.map((category) => (
                      <Button
                        key={category}
                        variant={
                          selectedCategory === category ? "default" : "outline"
                        }
                        className="w-full justify-start"
                        onClick={() => setSelectedCategory(category)}
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="md:col-span-3">
            {filteredProducts && filteredProducts.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-border flex flex-col"
                  >
                    {/* Product Image */}
                    {product.image && (
                      <div className="relative h-48 overflow-hidden bg-muted">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          decoding="async"
                        />
                        {product.stock === 0 && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white font-bold">
                              Out of Stock
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Product Info */}
                    <div className="p-4 flex-1 flex flex-col">
                      <Link href={`/product/${product.id}`}>
                        <h3
                          className="font-bold text-foreground mb-2 line-clamp-2 hover:text-primary transition-colors cursor-pointer"
                          style={{ fontFamily: "Georgia, serif" }}
                        >
                          {product.name}
                        </h3>
                      </Link>

                      {/* Rating */}
                      {product.rating && product.rating > 0 && (
                        <div className="flex items-center gap-1 mb-2">
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < (product.rating || 0)
                                    ? "fill-secondary text-secondary"
                                    : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-muted-foreground">
                            ({product.reviewCount})
                          </span>
                        </div>
                      )}

                      {/* Description */}
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
                        {product.description}
                      </p>

                      {/* Price and Stock */}
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-2xl font-bold text-primary">
                            ₹{(product.price / 100).toFixed(2)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {product.stock > 0
                              ? `${product.stock} available`
                              : "Out of stock"}
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Link href={`/product/${product.id}`} className="flex-1">
                          <Button
                            variant="outline"
                            className="w-full border-primary text-primary hover:bg-primary/5"
                          >
                            View Details
                          </Button>
                        </Link>
                        <Button
                          size="sm"
                          disabled={product.stock === 0 || addToCartMutation.isPending}
                          onClick={() => handleAddToCart(product.id)}
                          className="flex items-center gap-2"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          {addToCartMutation.isPending ? "Adding..." : "Add"}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  No products found in this category.
                </p>
                <Button onClick={() => setSelectedCategory(null)}>
                  View All Products
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
