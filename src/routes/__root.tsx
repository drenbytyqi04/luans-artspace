import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav, SiteFooter } from "../components/SiteNav";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-6xl text-foreground">404</h1>
        <p className="mt-4 text-sm text-muted-foreground uppercase tracking-[0.18em]">
          The page you are looking for does not exist.
        </p>
        <div className="mt-8">
          <Link to="/" className="text-xs uppercase tracking-[0.18em] border-b border-foreground pb-1">
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-2xl">Something went wrong</h1>
        <p className="mt-3 text-sm text-muted-foreground">Please try again or return home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs uppercase tracking-[0.18em]">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="border-b border-foreground pb-1"
          >
            Try again
          </button>
          <a href="/" className="border-b border-foreground pb-1">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Luan Bajraktari — Contemporary Artist" },
      { name: "description", content: "Portfolio and biography of Luan Bajraktari, contemporary artist based in Berlin." },
      { property: "og:site_name", content: "Luan Bajraktari" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Luan Bajraktari — Contemporary Artist" },
      { name: "twitter:title", content: "Luan Bajraktari — Contemporary Artist" },
      { property: "og:description", content: "Portfolio and biography of Luan Bajraktari, contemporary artist based in Berlin." },
      { name: "twitter:description", content: "Portfolio and biography of Luan Bajraktari, contemporary artist based in Berlin." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cbf1732e-cf27-4219-a624-3e9cf0d3d4c9/id-preview-21df00a8--a52f5550-04ea-4e89-a2ef-4b45db5edfc9.lovable.app-1780514005125.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cbf1732e-cf27-4219-a624-3e9cf0d3d4c9/id-preview-21df00a8--a52f5550-04ea-4e89-a2ef-4b45db5edfc9.lovable.app-1780514005125.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Inter:wght@300;400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const isHome = router.state.location.pathname === "/";
  return (
    <QueryClientProvider client={queryClient}>
      <SiteNav />
      <main className={isHome ? undefined : "pt-16"}>
        <Outlet />
      </main>
      {!isHome && <SiteFooter />}
    </QueryClientProvider>
  );
}
