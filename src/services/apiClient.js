// Bütün API istekleri bu tek yardımcıdan geçer.
// Sayfalar fetch yazmaz; ilgili servis dosyasındaki fonksiyonu çağırır.
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5050').replace(/\/$/, '');

// API hata gövdesi ProblemDetails biçimindedir:
//  400 → { title, errors: { Name: ["Ad zorunludur."] } } veya { detail }
//  404 / 409 → { title, detail: "Piyano Odası salonunda 24 oturum var..." }
// Kullanıcıya API'nin verdiği Türkçe neden gösterilir.
function errorMessage(body, status) {
  if (body?.detail) return body.detail;
  if (body?.errors) return Object.values(body.errors).flat().join(' ');
  if (body?.title) return body.title;
  return `İstek başarısız oldu (HTTP ${status}).`;
}

export async function request(path, { method = 'GET', body } = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new Error(`API'ye ulaşılamadı. API çalışıyor mu? (${API_URL})`);
  }

  // 204 No Content: silme başarılı, gövde yok.
  if (response.status === 204) return null;

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  if (!response.ok) {
    const error = new Error(errorMessage(data, response.status));
    error.status = response.status;
    throw error;
  }
  return data;
}
