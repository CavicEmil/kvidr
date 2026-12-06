import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { readFileSync } from "node:fs";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(),
    {
      /* maplibre worker to fix build missing map */
      name: "emit-maplibre-worker",
      apply: "build",                       
      generateBundle(options) {
        if (this.environment && this.environment.name !== "client") return;
        this.emitFile({
          type: "asset",
          fileName: "assets/maplibre-gl-worker.mjs",
          source: readFileSync(
            "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs",
            "utf-8",
          ),
        });
      },
    },
  ],
  resolve: {
    tsconfigPaths: true,
  },
  optimizeDeps: {
    exclude: ["maplibre-gl"],
  },
});
