window.API = {
  async call(path, options = {}, token) {
    const res = await fetch(`${window.CONFIG.BACKEND_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      const e   = new Error(err.detail || "Request failed");
      e.status  = res.status;
      throw e;
    }
    return res.json();
  },

  getMe(token)          { return this.call("/api/me", {}, token); },
  search(token, query)  {
    return this.call("/api/search", {
      method: "POST",
      body:   JSON.stringify({ query }),
    }, token);
  },
};