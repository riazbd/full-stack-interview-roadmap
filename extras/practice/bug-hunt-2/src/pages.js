export async function categoryPage(catalogue, category) {
  try {
    const products = await catalogue.list(category);
    return { status: 200, names: products.map((p) => p.name) };
  } catch {
    return { status: 503, names: [] };
  }
}

export async function salePage(catalogue, category) {
  const products = await catalogue.list(category);
  const best = products.sort((a, b) => b.discount - a.discount).slice(0, 2);
  return { status: 200, names: best.map((p) => p.name) };
}
