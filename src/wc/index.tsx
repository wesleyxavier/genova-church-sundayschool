import { createRoot, type Root } from "react-dom/client";
import Layout from "@/app/components/Layout";
import { NavigationProvider } from "@/app/lib/navigation";
import globalsCss from "@/app/globals.css?inline";
import hostCss from "./host.css?inline";
import { WcRouter } from "./routes";

export const TAG_NAME = "genova-sundayschool-app";

const FONTS_LINK_ID = "genova-sundayschool-fonts";
const PROPERTIES_STYLE_ID = "genova-sundayschool-properties";
const FONT_URLS = [
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block",
  "https://fonts.googleapis.com/css2?family=Alata&family=Instrument+Sans:wght@400;500;600;700&family=Spline+Sans+Mono:wght@500&display=swap",
];

/**
 * `@font-face` e `@property` não funcionam dentro de Shadow DOM: precisam estar no `document`.
 * Injeta uma única vez (idempotente) no <head> do host.
 */
function ensureDocumentResources() {
  FONT_URLS.forEach((href, i) => {
    const id = `${FONTS_LINK_ID}-${i}`;
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  });

  if (!document.getElementById(PROPERTIES_STYLE_ID)) {
    const rules = globalsCss.match(/@property\s+--[\w-]+\s*\{[^}]*\}/g);
    if (rules?.length) {
      const style = document.createElement("style");
      style.id = PROPERTIES_STYLE_ID;
      style.textContent = rules.join("\n");
      document.head.appendChild(style);
    }
  }
}

function App({ basePath, theme, route, embedded }: { basePath: string; theme: "light" | "dark"; route?: string; embedded: boolean }) {
  return (
    <div className={`genova-wc-root${theme === "dark" ? " dark" : ""}`}>
      <NavigationProvider basePath={basePath} route={route} embedded={embedded}>
        <Layout>
          <WcRouter />
        </Layout>
      </NavigationProvider>
    </div>
  );
}

export class GenovaSundaySchoolApp extends HTMLElement {
  static observedAttributes = ["base-path", "theme", "route", "embedded"];

  private root: Root | null = null;
  private shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    ensureDocumentResources();
    if (!this.root) {
      const style = document.createElement("style");
      style.textContent = `${globalsCss}\n${hostCss}`;
      const mount = document.createElement("div");
      mount.style.display = "contents";
      this.shadow.append(style, mount);
      this.root = createRoot(mount);
    }
    this.render();
  }

  disconnectedCallback() {
    this.root?.unmount();
    this.root = null;
    this.shadow.replaceChildren();
  }

  attributeChangedCallback() {
    if (this.root) this.render();
  }

  private render() {
    this.root?.render(
      <App
        basePath={this.getAttribute("base-path") ?? ""}
        theme={this.getAttribute("theme") === "dark" ? "dark" : "light"}
        route={this.getAttribute("route") ?? undefined}
        embedded={this.getAttribute("embedded") === "true"}
      />,
    );
  }
}

// Registro idempotente: carregar o bundle duas vezes não lança exceção.
if (!customElements.get(TAG_NAME)) {
  customElements.define(TAG_NAME, GenovaSundaySchoolApp);
}
