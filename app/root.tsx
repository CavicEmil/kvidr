import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  Link,
  NavLink,
  useRouteLoaderData,
  useLocation
} from "react-router";

import type { Route } from "./+types/root";
import { getSession } from "./api/auth";
import "./app.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export async function clientLoader() {
  const session = await getSession();
  return { user: session?.user ?? null };
}


export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest"></link>
        <link rel="stylesheet" href="https://use.typekit.net/qyy4gnx.css" media="print" onLoad="this.media='all'" />
        <Meta />
        <Links />
        <title>kvidr.</title>
        <script dangerouslySetInnerHTML={{ __html: `
            (function () {
              try {
                var t = localStorage.getItem("theme");
                var dark = t === "dark" || (t !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
                document.documentElement.classList.toggle("dark", dark);
                document.documentElement.style.colorScheme = dark ? "dark" : "light";
              } catch (e) {}
            })();
          ` }} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

const CHROMELESS = ["/dashboard","/profile"];

export default function App() {
  const { pathname } = useLocation();
  const showChrome = !CHROMELESS.some((p) => pathname.startsWith(p));
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <a href="#footer-nav"
        className="absolute left-4 top-4 z-50 -translate-y-24 rounded-button
                    bg-herbes-prevence px-4 py-2 text-white-lilac transition
                    focus:translate-y-0 focus-visible:outline-2
                    focus-visible:outline-offset-2 focus-visible:outline-decor-yellow">
        Gå til navigation
      </a>
      <a href="#main"
        className="absolute left-4 top-4 z-50 -translate-y-24 rounded-button
                    bg-herbes-prevence px-4 py-2 text-white-lilac transition
                    focus:translate-y-0 focus-visible:outline-2
                    focus-visible:outline-offset-2 focus-visible:outline-decor-yellow">
        Gå til kortet
      </a>
      {showChrome && <Header />}               
      <main className="flex-1" id="main">
        <Outlet />
      </main>
      {showChrome && 
      <Footer />}
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
