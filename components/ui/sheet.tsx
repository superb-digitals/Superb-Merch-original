'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;

export function SheetContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-40 bg-zinc-900/30" />
      <Dialog.Content className={cn('fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white p-6 shadow-xl', className)}>
        <Dialog.Close className="absolute right-4 top-4 rounded-full p-2 hover:bg-zinc-100"><X className="size-4" /></Dialog.Close>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
