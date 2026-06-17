"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateViteAliases = generateViteAliases;
exports.generateJestAliases = generateJestAliases;
exports.generateEslintAliases = generateEslintAliases;
const path = __importStar(require("path"));
/**
 * Normalizes a path to use forward slashes.
 */
function toForwardSlashes(p) {
    return p.split(path.sep).join('/');
}
/**
 * Calculates a relative path and normalizes it to use forward slashes.
 */
function getRelativePath(fromDir, toAbsolute) {
    const rel = path.relative(fromDir, toAbsolute);
    return toForwardSlashes(rel);
}
/**
 * Formats a relative path for Vite/ESLint (ensures leading `./` or `../`).
 */
function formatRelativePath(rel) {
    if (rel === '')
        return '.';
    if (!rel.startsWith('.') && !rel.startsWith('/')) {
        return './' + rel;
    }
    return rel;
}
/**
 * Formats a relative path for Jest (prefixed with `<rootDir>`).
 */
function formatJestPath(rel) {
    if (rel === '')
        return '<rootDir>';
    if (rel.startsWith('..')) {
        return `<rootDir>/${rel}`;
    }
    let clean = rel;
    if (clean.startsWith('./')) {
        clean = clean.substring(2);
    }
    return `<rootDir>/${clean}`;
}
/**
 * Generates the Vite resolve.alias config lines.
 */
function generateViteAliases(paths, baseUrl, viteConfigPath) {
    const configDir = path.dirname(path.resolve(viteConfigPath));
    const lines = [];
    for (const [key, targets] of Object.entries(paths)) {
        if (!targets || targets.length === 0)
            continue;
        // Strip trailing /*
        const cleanKey = key.endsWith('/*') ? key.slice(0, -2) : key;
        const firstTarget = targets[0];
        const cleanTarget = firstTarget.endsWith('/*') ? firstTarget.slice(0, -2) : firstTarget;
        const absoluteTarget = path.resolve(baseUrl, cleanTarget);
        const relPath = formatRelativePath(getRelativePath(configDir, absoluteTarget));
        // Vite alias line: 'key': path.resolve(__dirname, 'relPath')
        lines.push(`'${cleanKey}': path.resolve(__dirname, '${relPath}'),`);
    }
    return lines.join('\n');
}
/**
 * Generates the Jest moduleNameMapper config lines.
 */
function generateJestAliases(paths, baseUrl, jestConfigPath) {
    const configDir = path.dirname(path.resolve(jestConfigPath));
    const lines = [];
    for (const [key, targets] of Object.entries(paths)) {
        if (!targets || targets.length === 0)
            continue;
        const firstTarget = targets[0];
        if (key.endsWith('/*') && firstTarget.endsWith('/*')) {
            const cleanKey = key.slice(0, -2);
            const cleanTarget = firstTarget.slice(0, -2);
            const absoluteTarget = path.resolve(baseUrl, cleanTarget);
            const relPath = getRelativePath(configDir, absoluteTarget);
            const jestTarget = formatJestPath(relPath);
            // Jest regex mapping: '^cleanKey/(.*)$': 'jestTarget/$1'
            lines.push(`'^${cleanKey}/(.*)$': '${jestTarget}/$1',`);
        }
        else {
            // Exact mapping
            const absoluteTarget = path.resolve(baseUrl, firstTarget);
            const relPath = getRelativePath(configDir, absoluteTarget);
            const jestTarget = formatJestPath(relPath);
            // Jest exact mapping: '^key$': 'jestTarget'
            lines.push(`'^${key}$': '${jestTarget}',`);
        }
    }
    return lines.join('\n');
}
/**
 * Generates the ESLint import/resolver alias map config lines.
 */
function generateEslintAliases(paths, baseUrl, eslintConfigPath) {
    const configDir = path.dirname(path.resolve(eslintConfigPath));
    const lines = [];
    for (const [key, targets] of Object.entries(paths)) {
        if (!targets || targets.length === 0)
            continue;
        // Strip trailing /*
        const cleanKey = key.endsWith('/*') ? key.slice(0, -2) : key;
        const firstTarget = targets[0];
        const cleanTarget = firstTarget.endsWith('/*') ? firstTarget.slice(0, -2) : firstTarget;
        const absoluteTarget = path.resolve(baseUrl, cleanTarget);
        const relPath = formatRelativePath(getRelativePath(configDir, absoluteTarget));
        // ESLint map line: ['key', 'relPath']
        lines.push(`['${cleanKey}', '${relPath}'],`);
    }
    return lines.join('\n');
}
