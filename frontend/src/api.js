// api.js — every call to the backend lives here
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/students";

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const getStudents = (search = "") =>
  request(`${API_URL}?search=${encodeURIComponent(search)}`);

export const getStudent = (id) => request(`${API_URL}/${id}`);

export const createStudent = (student) =>
  request(API_URL, { method: "POST", body: JSON.stringify(student) });

export const updateStudent = (id, student) =>
  request(`${API_URL}/${id}`, { method: "PUT", body: JSON.stringify(student) });

export const deleteStudent = (id) => request(`${API_URL}/${id}`, { method: "DELETE" });
