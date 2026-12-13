// Packs jb4rt-design, installs it into a fresh Next.js 16 app in a temp dir and runs `next build`.
// Proves: package exports resolve, CSS (with fonts) imports, Server Components render, ThemeToggle is a client component.
import { execSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const repo = resolve(import.meta.dirname, "..");
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: "inherit", shell: true });

const tarball = execSync("npm pack --silent", { cwd: repo, encoding: "utf8" }).trim().split("\n").pop();
const app = mkdtempSync(join(tmpdir(), "jb4rt-smoke-"));
console.log(`smoke: ${app}`);

try {
  writeFileSync(join(app, "package.json"), JSON.stringify({
    name: "jb4rt-smoke", private: true,
    scripts: { build: "next build" },
    dependencies: {
      next: "16.2.10", react: "19.2.7", "react-dom": "19.2.7", "lucide-react": "^1.0.0",
      "jb4rt-design": `file:${join(repo, tarball).replaceAll("\\", "/")}`,
    },
    devDependencies: { typescript: "^5", "@types/react": "^19", "@types/node": "^24" },
  }, null, 2));
  mkdirSync(join(app, "app"));
  writeFileSync(join(app, "app", "layout.tsx"), `import "jb4rt-design/css";
import { themeInitScript } from "jb4rt-design/react";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitScript() }} /></head>
      <body>{children}</body>
    </html>
  );
}
`);
  writeFileSync(join(app, "app", "page.tsx"), `import Link from "next/link";
import { Download } from "lucide-react";
import { Button, Chip, ChipGroup, InputGroup, Nav, PageTitle, ProductCard, ThemeToggle } from "jb4rt-design/react";
export default function Page() {
  return (
    <main>
      <Nav brand="Toolbox" actions={<ThemeToggle />} aria-label="Główna" />
      <PageTitle accent="wideo">Pobierz wideo</PageTitle>
      <InputGroup aria-label="Link" action={<Button icon={Download}>Pobierz</Button>} />
      <ChipGroup label="Jakość"><Chip selected>Najlepsza</Chip><Chip count={4}>4K</Chip></ChipGroup>
      <ProductCard index={1} title="MacBook Air M5" meta={["Apple", "Tech"]} href="/p/1" linkAs={Link} />
      <Button asChild variant="primary"><Link href="/">Start</Link></Button>
    </main>
  );
}
`);
  run("npm install --no-audit --no-fund --loglevel=error", app);
  run("npx next build", app);
  console.log("smoke: next build OK");
} finally {
  rmSync(join(repo, tarball), { force: true });
  if (!process.env.KEEP_SMOKE) rmSync(app, { recursive: true, force: true });
}
