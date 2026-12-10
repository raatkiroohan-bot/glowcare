/**
 * API client for the GlowCare backend.
 * Base URL comes from VITE_API_URL, otherwise the Vite dev proxy (/api).
 */
const BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
  } catch (err) {
    throw new Error('Could not reach the GlowCare server. Please check your connection and try again.');
  }
  let data = null;
  try { data = await res.json(); } catch (e) { /* non-JSON response */ }
  if (!res.ok) {
    throw new Error((data && data.message) || `Request failed (${res.status})`);
  }
  return data;
}

export async function getProducts(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') qs.set(k, v);
  });
  const query = qs.toString();
  const data = await request(`/products${query ? `?${query}` : ''}`);
  return data.products || [];
}

export async function getProduct(slug) {
  const data = await request(`/products/${slug}`);
  return data.product;
}

export async function createOrder(payload) {
  // The server recomputes all prices — no total is sent or trusted.
  const data = await request('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return data;
}

export async function getOrder(orderId) {
  const data = await request(`/orders/${orderId}`);
  return data.order;
}

export async function subscribeNewsletter(email) {
  const data = await request('/newsletter', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
  return data;
}

/**
 * Keep-alive ping-pong against Render's 15-minute idle spin-down limit.
 * Pings immediately on mount, every 10 minutes, and when the tab becomes visible.
 */
export function startBackendKeepAlive(intervalMs = 10 * 60 * 1000) {
  let lastPingAt = 0;
  const ping = () => {
    lastPingAt = Date.now();
    fetch(`${BASE_URL}/ping`, { method: 'GET' }).catch(() => {});
  };
  ping();
  const timer = setInterval(ping, intervalMs);
  const onVisible = () => {
    if (!document.hidden && Date.now() - lastPingAt >= intervalMs - 60 * 1000) {
      ping();
    }
  };
  document.addEventListener('visibilitychange', onVisible);
  return () => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', onVisible);
  };
}
