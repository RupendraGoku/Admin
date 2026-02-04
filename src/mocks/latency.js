// src/mocks/latency.js

export function delay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function simulateLatency(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function simulateError(message = "Network error") {
  const error = new Error(message);
  error.code = "MOCK_ERROR";
  return error;
}
