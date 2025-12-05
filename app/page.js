// app/page.js
import Link from "next/link";
import Image from "next/image";

async function getProducts() {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 py-32 text-white">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight">
            Voxen Store
          </h1>
          <p className="mt-6 text-xl md:text-2xl font-light text-indigo-100 max-w-3xl mx-auto">
            Premium quality products that combine style, comfort, and innovation.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center">
            <Link
              href="/products"
              className="rounded-full bg-white px-10 py-4 text-lg font-bold text-indigo-600 shadow-2xl hover:bg-gray-50 hover:scale-105 transition-all duration-300"
            >
              Shop Collection
            </Link>
            <Link
              href="/about"
              className="rounded-full border-3 border-white px-10 py-4 text-lg font-bold hover:bg-white hover:text-indigo-600 transition-all duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            Featured Products
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Curated with love. Built to last.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              className="group block"
            >
              <div className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5 transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-3">
                {/* Image */}
                <div className="aspect-square relative overflow-hidden bg-gray-50">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content */}
                <div className="p-7">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {product.name}
                  </h3>

                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <span className="text-3xl font-black text-gray-900">
                        ₹{product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="ml-3 text-lg text-gray-500 line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="mt-6 inline-flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
                    View Details →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}