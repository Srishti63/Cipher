import ai from "../config/gemini.js";

const testAI = async (req, res) => {
    const { feature } = req.body;

    if (!feature) {
        return res.status(400).json({
            success: false,
            error: "Feature description is required."
        });
    }

    try {
        let response;

        const plannerPrompt = `
You are a senior software architect.

Your task is to DESIGN a software feature.

DO NOT implement any code.

Return ONLY valid JSON.

Feature Request:
${feature}

=========================
GOALS
=========================

Create a production-ready architecture for a React + Vite application.

Only describe the project structure.

Do NOT generate code.

=========================
OUTPUT FORMAT
=========================

{
  "framework": "react",
  "projectType": "vite",
  "entry": "src/main.jsx",
  "featureName": "",
  "description": "",
  "frontendFiles": [...],
  "backendFiles": [],
  "dependencies": {}
}

=========================
RULES
=========================

Frontend files should include ONLY the files actually needed.

For example:

src/main.jsx
src/App.jsx
src/components/...
src/hooks/...
src/pages/...
src/services/...
src/context/...
src/styles/...

Each frontend file must contain:

{
  "path": "...",
  "purpose": "..."
}

Example:

{
    "path":"src/components/Timer.jsx",
    "purpose":"Displays the countdown timer."
}

Backend files should follow the same structure.

Example:

{
    "path":"routes/timer.js",
    "purpose":"Timer API endpoints."
}

dependencies should be an object where:

Key = npm package name

Value = version

Example:

{
  "axios": "latest",
  "react-router-dom": "latest",
  "framer-motion": "latest"
}



=========================
GUIDELINES
=========================

- Use React functional components.
- Prefer reusable components.
- Separate UI, hooks and services.
- Follow scalable folder structure.
- Do not create unnecessary files.
- Use modern React architecture.
- If backend is unnecessary, return an empty array.

=========================
IMPORTANT
=========================

Return ONLY JSON.

Do NOT wrap in markdown.

Do NOT explain anything.

Do NOT generate code.
`;

        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                response = await ai.models.generateContent({
                    model: "gemini-3.1-flash-lite",
                    contents: plannerPrompt
                });

                break;
            } catch (err) {
                if (err.status !== 503 || attempt === 3) {
                    throw err;
                }

                console.log(
                    `Gemini busy. Retrying (${attempt}/3)...`
                );

                await new Promise((resolve) =>
                    setTimeout(resolve, 2000 * attempt)
                );
            }
        }

        let text = response.text.trim();

        text = text
            .replace(/^```json/i, "")
            .replace(/^```/, "")
            .replace(/```$/, "")
            .trim();

        let parsed;

        try {
            parsed = JSON.parse(text);
        } catch (err) {
            return res.status(500).json({
                success: false,
                error: "Model returned invalid JSON.",
                raw: text
            });
        }

        return res.status(200).json({
            success: true,
            response: parsed
        });

    } catch (err) {
        console.error(err);

        return res.status(err.status || 500).json({
            success: false,
            error: err.message
        });
    }
};

export { testAI };