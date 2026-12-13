/**
 * Inline script for <head> that applies the stored theme before first paint (no flash).
 * Usage in Next.js: <script dangerouslySetInnerHTML={{ __html: themeInitScript() }} />
 */
export declare function themeInitScript(storageKey?: string): string;
export type ThemeToggleProps = {
    storageKey?: string;
    label?: string;
    glass?: boolean;
    className?: string;
};
export declare function ThemeToggle({ storageKey, label, glass, className }: ThemeToggleProps): import("react").JSX.Element;
