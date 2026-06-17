export interface TsConfigPaths {
    baseUrl: string;
    paths: Record<string, string[]>;
}
/**
 * Parses a tsconfig.json file, recursively resolving any extended configs,
 * and extracts the resolved `baseUrl` and `paths` configuration.
 */
export declare function parseTsConfig(configPath: string): TsConfigPaths;
