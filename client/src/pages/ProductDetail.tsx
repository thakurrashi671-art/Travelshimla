import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, Star, ArrowLeft, Minus, Plus } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { SEO } from "@/components/SEO";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const [quantity, setQuantity] = useState(1);

  const productId = params?.id ? parseInt(params.id) : null;

  // Fetch product details
  const { data: product, isLoading } = trpc.products.getById.useQuery(
    { id: productId! },
    { enabled: !!productId }
  );

  const addToCartMutation = trpc.cart.addItem.useMutation();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      alert("Please log in to add items to cart");
      return;
    }
    if (!product) return;
    addToCartMutation.mutate(
      { productId: product.id, quantity },
      {
        onSuccess: () => {
          alert(`Added ${quantity} item(s) to cart!`);
          setQuantity(1);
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
            <p className="text-muted-foreground">Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white pt-20 pb-12">
        <div className="container">
          <Button
            variant="ghost"
            onClick={() => setLocation("/products")}
            className="mb-8 flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Button>
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Product not found.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20 pb-12">
      <SEO
        title={product.name}
        description={product.description || `Explore ${product.name}, a curated Travel Shimla experience in Himachal Pradesh.`}
        canonicalPath={`/product/${product.id}`}
        ogType="product"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description || undefined,
          image: product.image ? [product.image] : undefined,
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: (product.price / 100).toFixed(2),
            availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            url: `https://shimlaguide.click/product/${product.id}`,
          },
        }}
      />
      <div className="container">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => setLocation("/products")}
          className="mb-8 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Button>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          {/* Product Image */}
          <div>
            {product.image && (
              <Card className="overflow-hidden border-border">
                <div className="relative h-64 bg-muted sm:h-80 lg:h-96">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.stock === 0 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-bold text-xl">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>
              </Card>
            )}
          </div>

          {/* Product Details */}
          <div>
            {/* Title and Category */}
            <div className="mb-6">
              {product.category && (
                <p className="text-sm text-secondary font-semibold mb-2">
                  {product.category}
                </p>
              )}
              <h1
                className="mb-4 text-3xl font-bold text-foreground sm:text-4xl"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {product.name}
              </h1>

              {/* Rating */}
              {product.rating && product.rating > 0 && (
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < (product.rating || 0)
                            ? "fill-secondary text-secondary"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-muted-foreground">
                    {product.rating} out of 5 ({product.reviewCount} reviews)
                  </span>
                </div>
              )}
            </div>

            {/* Price and Stock */}
            <Card className="mb-6 border-border bg-muted/30 p-4 sm:p-6">
              <div className="flex items-baseline gap-4 mb-4">
                <p className="text-3xl font-bold text-primary sm:text-4xl">
                  ₹{(product.price / 100).toFixed(2)}
                </p>
              </div>
              <p className="text-muted-foreground">
                {product.stock > 0
                  ? `${product.stock} items available`
                  : "Currently out of stock"}
              </p>
            </Card>

            {/* Description */}
            {product.description && (
              <div className="mb-8">
                <h3 className="font-bold text-foreground mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {/* Quantity Selector */}
            {product.stock > 0 && (
              <div className="mb-8">
                <h3 className="font-bold text-foreground mb-3">Quantity</h3>
                <div className="flex items-center gap-3 sm:gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="text-lg font-semibold w-12 text-center">
                    {quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setQuantity(Math.min(product.stock, quantity + 1))
                    }
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button
                size="lg"
                disabled={product.stock === 0 || addToCartMutation.isPending}
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                {addToCartMutation.isPending ? "Adding..." : "Add to Cart"}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="flex-1 border-primary text-primary hover:bg-primary/5"
              >
                Save for Later
              </Button>
            </div>

            {/* Additional Info */}
            {product.sku && (
              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold">SKU:</span> {product.sku}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
