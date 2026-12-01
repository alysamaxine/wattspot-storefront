import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

const HEADERS = {
  apikey: SUPABASE_PUBLISHABLE_KEY,
  Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
};

export async function fetchProducts({ search = "", category = "" } = {}) {
  const params = new URLSearchParams({
    select: "id,sku,name,category,price,stock,image_url",
    order: "id.asc",
  });

  if (category && category !== "all") {
    params.append("category", `eq.${category}`);
  }
  if (search.trim()) {
    params.append("name", `ilike.*${search.trim()}*`);
  }

  const url = `${SUPABASE_URL}/rest/v1/products?${params.toString()}`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) {
    throw new Error(`Could not load charging slots (HTTP ${res.status})`);
  }
  return await res.json();
}

export async function fetchProductById(id) {
  const url = `${SUPABASE_URL}/rest/v1/products?select=*&id=eq.${encodeURIComponent(id)}`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) {
    throw new Error(`Could not load slot details (HTTP ${res.status})`);
  }
  const rows = await res.json();
  return rows.length > 0 ? rows[0] : null;
}
