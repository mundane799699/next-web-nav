import nextVitals from "eslint-config-next/core-web-vitals"
import prettier from "eslint-config-prettier"
import tailwindcss from "eslint-plugin-tailwindcss"

const config = [
  { ignores: ["dist/**", "**/.cache/**", "public/**", "**/*.esm.js"] },
  ...nextVitals,
  prettier,
  {
    plugins: { tailwindcss },
    settings: { tailwindcss: { callees: ["cn"], config: "tailwind.config.ts" } },
    rules: {
      "@next/next/no-html-link-for-pages": "off",
      "react/jsx-key": "off",
      "tailwindcss/no-custom-classname": "off"
    }
  }
]

export default config
