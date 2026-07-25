import ai from "../config/gemini.js";

const generateFile = async (req, res) => {
    try {
        const { planner } = req.body;

        if (!planner) {
            return res.status(400).json({
                success: false,
                error: "Planner data is required."
            });
        }

        const prompt = `
You are a senior software engineer.

Your task is to generate a COMPLETE React project from the following plan.

Plan:
${JSON.stringify(planner, null, 2)}

========================
REQUIREMENTS
========================

Return ONLY valid JSON.

DO NOT wrap the response inside markdown.

DO NOT explain anything.

Output format:

{
  "files": [
    {
      "path": "src/main.jsx",
      "code": "..."
    }
  ]
}

========================
RULES
========================

- Generate every planned frontend file.
- Use React + Vite.
- Use functional components.
- Use React hooks.
- Generate production-quality code.
- Every import MUST exist.
- Every exported symbol MUST match its imports.
- Every CSS import must exist.
- Every component should compile successfully.
- Do not leave TODOs or placeholders.
- Do not omit implementations.
- Do not generate markdown.

========================
ENTRY FILE
========================

Always include:

src/main.jsx

Example:

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);

========================
FINAL SELF CHECK
========================

Before returning the JSON, verify:

✓ Every import exists.

✓ Every exported function matches imports.

✓ Props match component definitions.

✓ Hook APIs match their usage.

✓ CSS files exist.

✓ The React project compiles successfully.

Return ONLY the JSON object.
`;

        let response;

        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                response = await ai.models.generateContent({
                    model: "gemini-3.1-flash-lite",
                    contents: prompt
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

        if (!parsed.files || !Array.isArray(parsed.files)) {
            return res.status(500).json({
                success: false,
                error: "Model response missing 'files' array.",
                raw: parsed
            });
        }

        return res.status(200).json({
            success: true,
            files: parsed.files
        });

    } catch (err) {
        console.error(err);

        return res.status(err.status || 500).json({
            success: false,
            error: err.message
        });
    }
};

export default generateFile;