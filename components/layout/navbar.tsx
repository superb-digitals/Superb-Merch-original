'use client';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/lib/store/cart-store';

const links = ['Shop', 'Men', 'Women'];

export function Navbar() {
  const open = useCartStore((state) => state.open);
  return (
    <header className="sticky top-6 z-30 mx-auto w-[min(1200px,92%)] rounded-2xl bg-white/90 px-6 py-4 shadow-sm backdrop-blur-md">
      <nav className="flex items-center justify-between">
        <Link href="/" className="text-sm font-bold tracking-[0.4em] text-zinc-800">SUPERB MERCH</Link>
        <ul className="hidden gap-8 md:flex">{links.map((link) => <li key={link}><a className="text-xs uppercase tracking-widest text-zinc-600 hover:text-zinc-900" href="#">{link}</a></li>)}</ul>
        <Button size="icon" variant="secondary" onClick={open} aria-label="Open shopping cart"><ShoppingCart className="size-5" /></Button>
      </nav>
    </header>
  );
}
