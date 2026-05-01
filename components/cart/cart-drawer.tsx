'use client';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart-store';
import { Sheet, SheetContent } from '@/components/ui/sheet';

export function CartDrawer() {
  const { isOpen, close, items } = useCartStore();
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && close()}>
      <SheetContent>
        <h2 className="text-xl font-semibold text-zinc-900">Shopping Cart</h2>
        {items.length === 0 ? (
          <div className="mt-6 flex items-center gap-2 text-zinc-600"><ShoppingCart className="size-4" /> Your cart is empty.</div>
        ) : (
          <ul className="mt-6 space-y-4">{items.map((item) => <li key={item.id}>{item.name}</li>)}</ul>
        )}
      </SheetContent>
    </Sheet>
  );
}
