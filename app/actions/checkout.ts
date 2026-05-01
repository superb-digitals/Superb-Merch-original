'use server';

export async function initializePaystackCheckout() {
  const secret = process.env.PAYSTACK_TEST_SECRET_KEY;
  if (!secret) throw new Error('Missing PAYSTACK_TEST_SECRET_KEY');
  return { ok: true };
}

export async function createPrintfulOrder() {
  const token = process.env.PRINTFUL_API_TOKEN;
  if (!token) throw new Error('Missing PRINTFUL_API_TOKEN');
  return { ok: true };
}
