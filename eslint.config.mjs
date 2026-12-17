import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    // Vendored shadcn/ui primitives — keep close to upstream, relax React Compiler lint rules.
    files: ['src/components/ui/**'],
    rules: { 'react-hooks/set-state-in-effect': 'off', 'react-hooks/purity': 'off' },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // Cloudflare (OpenNext / wrangler) build output
    '.open-next/**',
    '.wrangler/**',
    'cloudflare-env.d.ts',
  ]),
]);

export default eslintConfig;
