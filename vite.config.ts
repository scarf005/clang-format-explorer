import { defineConfig } from "vite-plus"
import preact from "@preact/preset-vite"
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [preact(), tailwindcss()],
  fmt: { semi: false, proseWrap: "preserve" },
  lint: { options: { typeAware: true, typeCheck: true } },
  staged: { "*": "vp check --no-error-on-unmatched-pattern" },
})
