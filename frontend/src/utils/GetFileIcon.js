export const getFileIcon = (path) => {

    if(path.endsWith(".tsx")) return "⚛️";

    if(path.endsWith(".ts")) return "🟦";

    if(path.endsWith(".js")) return "🟨";

    if(path.endsWith(".css")) return "🎨";

    if(path.endsWith(".html")) return "🌐";

    if(path.endsWith(".json")) return "📦";

    return "📄";
}

