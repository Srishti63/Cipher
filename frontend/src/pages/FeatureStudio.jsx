import React, { useState } from "react";
import "../css/FeatureStudio.css";
import { callPlanner, callGenerator } from "../api/feature.js";
import Editor from "@monaco-editor/react";
import { getFileIcon } from "../utils/GetFileIcon.js";
// import Preview from "../components/Preview";
import { buildSandpackFiles } from "../utils/buildSandpackFiles";

export const FeatureStudio = () => {
    const [prompt, setPrompt] = useState("");
    const [loading, setLoading] = useState(false);
    const [planner, setPlanner] = useState(null);
    const [status, setStatus] = useState("");
    const [generatedFiles, setGeneratedFiles] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;
        try {
            setLoading(true);
            setStatus("Planning feature...");
            const plannerResponse = await callPlanner(prompt);

            setPlanner(plannerResponse);
            setStatus("Generating files...");
            const files = await callGenerator(plannerResponse);

            setGeneratedFiles(files);

            if (files.length) {
                setSelectedFile(files[0]);
            }

            setStatus("Ready");
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const sandpackFiles = buildSandpackFiles(generatedFiles);
    console.log(sandpackFiles);

    return (
        <div className="feature-studio">
            <div className="studio-header">
                <h1>AI Feature Studio</h1>
                <p>Describe a feature and let Cipher generate code and structure for you.</p>
            </div>

            <div className="prompt-box">
                <textarea
                    placeholder="Example: Build a Pomodoro timer with customizable work and break durations..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />

                <div className="prompt-actions">
                    <button
                        onClick={handleGenerate}
                        disabled={loading || !prompt.trim()}
                        className="btn-generate"
                    >
                        {loading ? (
                            <>
                                <span className="spinner"></span>
                                Generating...
                            </>
                        ) : (
                            "Generate Feature"
                        )}
                    </button>
                </div>

                {loading && (
                    <div className="generation-status">
                        <span className="pulse-dot"></span>
                        {status}
                    </div>
                )}
            </div>

            {generatedFiles.length > 0 && (
                <div className="workspace">
                    <div className="file-explorer">
                        <h3>Generated Files</h3>
                        <div className="file-list">
                            {generatedFiles.map((file) => (
                                <div
                                    key={file.path}
                                    className={`file-item ${
                                        selectedFile?.path === file.path ? "active" : ""
                                    }`}
                                    onClick={() => setSelectedFile(file)}
                                >
                                    <span className="file-icon">{getFileIcon(file.path)}</span>
                                    <span className="file-name">{file.path}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="code-preview">
                        {selectedFile ? (
                            <>
                                <div className="editor-header">
                                    <span className="editor-title">{selectedFile.path}</span>
                                    <span className="badge">Read Only</span>
                                </div>
                                <div className="monaco-wrapper">
                                    <Editor
                                        height="100%"
                                        language="typescript"
                                        theme="vs-dark"
                                        value={selectedFile?.code || ""}
                                        options={{
                                            readOnly: true,
                                            minimap: { enabled: false },
                                            fontSize: 14,
                                            wordWrap: "on",
                                            scrollBeyondLastLine: false,
                                            automaticLayout: true,
                                        }}
                                    />
                                </div>
                            </>
                        ) : (
                            <div className="empty-preview">
                                <p>Select a file from the list to view code.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};