export class SupplierError extends Error {}

export function createSupplier(request) {
  return {
    async products(category) {
      const response = await request(`/products?category=${encodeURIComponent(category)}&sort=newest`);
      if (response.status !== 200) throw new SupplierError(`supplier answered ${response.status}`);
      return response.body;
    },
  };
}
