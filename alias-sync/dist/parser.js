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
exports.parseTsConfig = parseTsConfig;
const ts = __importStar(require("typescript"));
const path = __importStar(require("path"));
/**
 * Parses a tsconfig.json file, recursively resolving any extended configs,
 * and extracts the resolved `baseUrl` and `paths` configuration.
 */
function parseTsConfig(configPath) {
    const absolutePath = path.resolve(configPath);
    const configDir = path.dirname(absolutePath);
    const readResult = ts.readConfigFile(absolutePath, ts.sys.readFile);
    if (readResult.error) {
        const message = ts.flattenDiagnosticMessageText(readResult.error.messageText, '\n');
        throw new Error(`Failed to read tsconfig at ${configPath}: ${message}`);
    }
    const parsed = ts.parseJsonConfigFileContent(readResult.config, ts.sys, configDir, undefined, absolutePath);
    // Default baseUrl to the tsconfig directory if not specified
    const resolvedBaseUrl = parsed.options.baseUrl ? path.resolve(parsed.options.baseUrl) : configDir;
    return {
        baseUrl: resolvedBaseUrl,
        paths: parsed.options.paths || {}
    };
}
