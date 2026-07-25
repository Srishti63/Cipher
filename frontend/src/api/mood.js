const BASE_URL = import.meta.env.VITE_API_URL;

/* ---------------- Get All Mood Items ---------------- */

export async function getMoodItems() {
  const response = await fetch(`${BASE_URL}/moodboard`, {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to fetch mood items");
  }

  return data.data;
}

/* ---------------- Create Mood Item ---------------- */

export async function createMood(input) {
  const body = input.trim().startsWith("#")
    ? {
        colorHex: input.trim(),
      }
    : {
        imageURL: input.trim(),
      };

  const response = await fetch(`${BASE_URL}/moodboard/createMood`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to create mood item");
  }

  return data.data;
}

/* ---------------- Delete Mood Item ---------------- */

export async function deleteMood(id) {
  const response = await fetch(`${BASE_URL}/moodboard/deleteMood/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to delete mood item");
  }

  return data;
}