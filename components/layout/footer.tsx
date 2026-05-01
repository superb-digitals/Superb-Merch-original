import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="mt-20 rounded-3xl bg-white p-8 shadow-sm">
      <div className="grid gap-8 md:grid-cols-2 md:items-end">
        <div>
          <p className="text-xs uppercase tracking-widest text-zinc-600">Newsletter</p>
          <h3 className="mt-2 text-2xl font-semibold text-zinc-900">Get drop alerts & exclusive offers.</h3>
        </div>
        <form className="flex gap-3">
          <Input type="email" placeholder="Enter your email" />
          <Button type="submit">Subscribe</Button>
        </form>
      </div>
      <div className="mt-8 flex gap-6 text-sm text-zinc-600">
        <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Contact</a>
      </div>
    </footer>
  );
}
