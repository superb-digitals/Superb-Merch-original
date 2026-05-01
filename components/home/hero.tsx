import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center rounded-3xl bg-[#4F888A] px-8 py-16 md:px-16">
      <div className="max-w-3xl space-y-6">
        <p className="text-xs uppercase tracking-widest text-white/80">Premium print-on-demand essentials</p>
        <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">Wear your identity with bold, custom-crafted merch.</h1>
        <p className="text-lg text-white/90">From limited drops to timeless staples, discover pieces designed for comfort, quality, and statement style.</p>
        <Button size="lg" className="bg-white text-[#4F888A] hover:bg-zinc-100">Shop the Collection</Button>
      </div>
    </section>
  );
}
