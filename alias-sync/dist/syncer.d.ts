/**
 * Replaces the content between the start and end markers inside a file's content,
 * preserving line endings and indentation.
 */
export declare function syncFileContent(content: string, newLines: string, startMarker?: string, endMarker?: string): {
    content: string;
    updated: boolean;
};
/**
 * Attempts to automatically inject comment markers into configuration files
 * based on standard config formats.
 */
export declare function injectMarkers(content: string, type: 'vite' | 'jest' | 'eslint'): {
    content: string;
    injected: boolean;
};
