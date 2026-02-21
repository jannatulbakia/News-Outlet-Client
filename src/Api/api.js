const API_BASE = "https://news-outlet-server.onrender.com"; 

export const fetchNews = async (filters = {}) => {
  try {
    const queryParams = Object.entries(filters)
      .filter(([key, value]) => value)
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join("&");

    const res = await fetch(`${API_BASE}/api/news${queryParams ? "?" + queryParams : ""}`);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error fetching news:", err);
    return [];
  }
};

export const fetchSingleNews = async (id) => {
  try {
    const res = await fetch(`${API_BASE}/api/news/${id}`);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error fetching single news:", err);
    return null;
  }
};
export const registerUser = async (userData) => {
  try {
    const res = await fetch(`${API_BASE}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("Server returned error:", text);
      return { message: "Server error" };
    }

    return await res.json();
  } catch (err) {
    console.error("Error registering user:", err);
    return { message: "Frontend fetch error" };
  }
};
export const loginUser = async (userData) => {
  try {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    if (!res.ok) {
      const text = await res.text(); 
      console.error("Server returned error (login):", text);
      return { message: "Server error" };
    }

    return await res.json();
  } catch (err) {
    console.error("Error logging in:", err);
    return { message: "Frontend fetch error" };
  }
};