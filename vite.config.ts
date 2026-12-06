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
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "maplibre-gl-worker.mjs",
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
