const API_BASE_URL = import.meta.env.VITE_API_URL;

export async function apiRequest(url, method, body) {
  const response = await fetch(url, {
    method: method,
    body: method === "GET" ? undefined : JSON.stringify(body),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export async function checkHealth() {
  const response = await apiRequest(`${API_BASE_URL}/api/health`, "GET", {});

  return response;
}

export async function checkMainWord(wordData) {
  const response = await apiRequest(
    `${API_BASE_URL}/api/game/main-word/check`,
    "POST",
    wordData,
  );

  return response;
}

export async function checkTurn(turnData) {
  const response = await apiRequest(
    `${API_BASE_URL}/api/game/turn/check`,
    "POST",
    turnData,
  );

  return response;
}
