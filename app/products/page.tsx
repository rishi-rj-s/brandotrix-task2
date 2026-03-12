import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
export const metadata = {
  title: "Products | Greenergy — Green Energy Store",
  description:
    "Shop premium solar panels, inverters, batteries, and more for sustainable energy solutions.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#272727] pt-24 pb-16">
      {/* Hero section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center flex flex-col items-center">
          <h1 className="text-4xl font-bold text-[#EFFFFB] sm:text-5xl lg:text-6xl tracking-tight">
            Power Your World{" "}
            <span className="bg-gradient-to-r from-[#50D890] to-[#4F98CA] bg-clip-text text-transparent">
              Sustainably
            </span>
          </h1>
          <p className="mt-4 text-lg text-[#EFFFFB]/60 max-w-2xl mx-auto leading-relaxed">
            Premium green energy products for homes and businesses. From solar
            panels to wind turbines — everything you need for a cleaner tomorrow.
          </p>
        </div>

        {/* Product grid */}
        <div
          id="product-grid"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
