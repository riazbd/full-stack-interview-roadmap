const ONE_MINUTE = 60_000;

export function createCatalogue(supplier, cache) {
  return {
    list(category) {
      return cache.remember(`products:${category}`, ONE_MINUTE, () => supplier.products(category));
    },
  };
}
