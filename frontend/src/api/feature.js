const BASE_URL = import.meta.env.VITE_API_URL;

export const callPlanner = async (prompt) => {
    const response = await fetch(`${BASE_URL}/ai/test`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            feature: prompt,
        }),
    });

    const data = await response.json();
    // console.log(data)

    if (!response.ok) {
        throw new Error(data.error || "Failed to create planner");
    }

    return data.response;
};

export const callGenerator = async (planner) => {
    const response = await fetch(`${BASE_URL}/ai/generate-file`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            planner,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to generate feature");
    }

    return data.files;
};