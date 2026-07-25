const BASE_URL = import.meta.env.VITE_API_URL;

export async function getGoals() {
  const response = await fetch(`${BASE_URL}/goalboard`, {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to fetch goals");
  }

  // Returns array of goals
  return data.data;
}

export async function createGoal(title) {
  const response = await fetch(`${BASE_URL}/goalboard`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  console.log(response)

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to create goal");
  }

  return data.data;
}

export async function updateGoalInc(id) {
  const response = await fetch(`${BASE_URL}/goalboard/incGoal/${id}`, {
    method: "PUT",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to increment goal");
  }

  // Returns updated goal object
  return data.data;
}

export async function updateGoalDec(id) {
  const response = await fetch(`${BASE_URL}/goalboard/decGoal/${id}`, {
    method: "PUT",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to decrement goal");
  }

  // Returns updated goal object
  return data.data;
}

export async function deleteGoal(id) {
  const response = await fetch(`${BASE_URL}/goalboard/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to delete goal");
  }
//   console.log(data)
  return data;
}

// Aliases in case you prefer function names like incrementGoal/decrementGoal elsewhere
export { updateGoalInc as incrementGoal, updateGoalDec as decrementGoal };