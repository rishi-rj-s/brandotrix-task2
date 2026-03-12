import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Image from "next/image";

export const metadata = {
  title: "Products | Greenergy — Green Energy Store",
  description:
    "Shop premium solar panels, inverters, batteries, and more for sustainable energy solutions.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#060d09] pt-24 pb-16">
      {/* Hero section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center flex flex-col items-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-black/50 overflow-hidden shadow-xl shadow-emerald-500/20 border border-white/10 relative group">
               <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <Image
                 src="/logo.png"
                 alt="Greenergy Logo"
                 width={80}
                 height={80}
                 className="object-cover h-full w-full transform group-hover:scale-105 transition-transform duration-500"
               />
            </div>
          <span className="inline-block rounded-full bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-400 border border-emerald-500/20 mb-4">
            ⚡ Sustainable Energy Solutions
          </span>
          <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl tracking-tight">
            Power Your World{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
              Sustainably
            </span>
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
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
