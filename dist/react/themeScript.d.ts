/**
 * Inline script for <head> that applies the stored theme before first paint (no flash).
 * Usage in Next.js: <script dangerouslySetInnerHTML={{ __html: themeInitScript() }} />
 */
export declare function themeInitScript(storageKey?: string): string;
