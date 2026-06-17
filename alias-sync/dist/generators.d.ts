/**
 * Generates the Vite resolve.alias config lines.
 */
export declare function generateViteAliases(paths: Record<string, string[]>, baseUrl: string, viteConfigPath: string): string;
/**
 * Generates the Jest moduleNameMapper config lines.
 */
export declare function generateJestAliases(paths: Record<string, string[]>, baseUrl: string, jestConfigPath: string): string;
/**
 * Generates the ESLint import/resolver alias map config lines.
 */
export declare function generateEslintAliases(paths: Record<string, string[]>, baseUrl: string, eslintConfigPath: string): string;
