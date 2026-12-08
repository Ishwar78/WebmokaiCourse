const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:5055";

export const getAdminToken = () =>
  localStorage.getItem("adminToken") ||
  sessionStorage.getItem("adminToken");

export const adminLogout = () => {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminData");
  sessionStorage.removeItem("adminToken");
  sessionStorage.removeItem("adminData");
};

export const getCurrentAdmin = async () => {
  const token = getAdminToken();
  if (!token) {
    throw new Error("No admin token found");
  }

  const response = await fetch(`${API_BASE_URL}/api/admin/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Session expired");
  }

  return data;
};

export { API_BASE_URL };

