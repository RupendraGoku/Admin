// src/services/http.js
export async function http(handler, context) {
  try {
    return await handler(context);
  } catch (err) {
    throw err;
  }
}
