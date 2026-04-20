import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig(function (_a) {
    var command = _a.command;
    return ({
        plugins: [react(), tailwindcss()],
        base: command === "build" ? "/BizData-PYME/" : "/",
    });
});
