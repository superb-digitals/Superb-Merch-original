import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

const products = Array.from({ length: 8 }, (_, i) => ({ id: i + 1, name: `Signature Tee ${i + 1}`, price: 34 + i }));

export function FeaturedProducts() {
  const isLoading = false;
  return (
    <section className="space-y-8 py-20">
      <div>
        <h2 className="text-xs uppercase tracking-widest text-zinc-600">Featured Products</h2>
        <p className="mt-2 text-3xl font-semibold text-zinc-900">Top Picks For This Week</p>
      </div>
      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} />)}</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article key={product.id} className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="mb-4 h-44 rounded-xl bg-zinc-100" />
              <h3 className="text-lg font-semibold text-zinc-900">{product.name}</h3>
              <p className="mt-1 text-zinc-600">${product.price.toFixed(2)}</p>
              <Button className="mt-4 w-full">Add to Cart</Button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
