import { VlyToolbar } from "../vly-toolbar-readonly.tsx";
import React, { StrictMode, useEffect, lazy, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router";
import {
  LanguageProvider,
  isLangCode,
  localePath,
  preferredLang,
  splitLocale,
} from "./i18n";
import Landing from "./pages/Landing.tsx";
import "./index.css";

// Lazy load secondary route components for better code splitting.
// Landing is eager: it is the entry route, and lazily loading it made the
// Suspense fallback flash on every fresh visit.
const Guide = lazy(() => import("./pages/Guide.tsx"));
const Terms = lazy(() => import("./pages/Terms.tsx"));
const Privacy = lazy(() => import("./pages/Privacy.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

/** Silent fallback for lazy route transitions — background only, no text. */
function RouteLoading() {
  return <div className="bg-background min-h-screen" />;
}

/**
 * Guards the `/:lang` routes: the first segment must be a language we ship,
 * otherwise the URL is a genuine 404 rather than silently English content.
 */
function LocaleGuard({ children }: { children: ReactNode }) {
  const { lang } = useParams();
  if (!isLangCode(lang)) return <NotFound />;
  return <>{children}</>;
}

/**
 * Unprefixed URLs (the bare domain, and old links such as `/guide`) continue to
 * the visitor's language: `/` → `/en`, `/es` for a Spanish reader. English is
 * prefixed too, so every language — English included — has exactly one
 * indexable address instead of sharing the root.
 */
function LocaleRedirect() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const { path } = splitLocale(location.pathname);
    navigate(
      `${localePath(preferredLang(), path)}${location.search}${location.hash}`,
      { replace: true },
    );
  }, [location.hash, location.pathname, location.search, navigate]);

  return <RouteLoading />;
}

/** Silent error boundary — if VlyToolbar crashes it renders nothing instead of
 *  crashing the whole app (e.g. hook errors in the browser runtime). */
class ToolbarErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err: Error) {
    console.warn("[VlyToolbar] Caught error, toolbar disabled:", err.message);
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

/** Hard guard so runtime errors never leave the preview as a blank page. */
class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string; stack: string }
> {
  state = { hasError: false, message: "", stack: "" };
  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      message: error.message || "Unknown runtime error",
      stack: error.stack || "",
    };
  }
  componentDidCatch(err: Error) {
    console.error("[Preview] Root crash:", err);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground p-6">
          <div className="max-w-lg text-center">
            <p className="text-sm font-semibold">Preview runtime error</p>
            <p className="mt-2 text-xs text-muted-foreground break-words">
              {this.state.message}
            </p>
            {this.state.stack && (
              <pre className="mt-3 text-left text-[10px] leading-4 text-muted-foreground/80 max-h-40 overflow-auto rounded border border-border/60 p-2">
                {this.state.stack}
              </pre>
            )}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function RouteSyncer() {
  const location = useLocation();
  useEffect(() => {
    window.parent.postMessage(
      { type: "iframe-route-change", path: location.pathname },
      "*",
    );
  }, [location.pathname]);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.data?.type === "navigate") {
        if (event.data.direction === "back") window.history.back();
        if (event.data.direction === "forward") window.history.forward();
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return null;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RootErrorBoundary>
      <ToolbarErrorBoundary>
        <VlyToolbar />
      </ToolbarErrorBoundary>
      <BrowserRouter>
        {/* The language lives in the URL, so the provider has to sit inside
            the router: `/es`, `/es/guide` and `/fr/guide/start-here` are all
            separately addressable and indexable pages. */}
        <LanguageProvider>
          <RouteSyncer />
          <Suspense fallback={<RouteLoading />}>
            <Routes>
              {/* Every language has a prefix; bare paths redirect into one. */}
              <Route path="/" element={<LocaleRedirect />} />
              <Route path="/guide" element={<LocaleRedirect />} />
              <Route path="/guide/:slug" element={<LocaleRedirect />} />
              <Route path="/terms" element={<LocaleRedirect />} />
              <Route path="/privacy" element={<LocaleRedirect />} />

              <Route
                path="/:lang"
                element={
                  <LocaleGuard>
                    <Landing />
                  </LocaleGuard>
                }
              />
              <Route
                path="/:lang/guide"
                element={
                  <LocaleGuard>
                    <Guide />
                  </LocaleGuard>
                }
              />
              <Route
                path="/:lang/guide/:slug"
                element={
                  <LocaleGuard>
                    <Guide />
                  </LocaleGuard>
                }
              />
              <Route
                path="/:lang/terms"
                element={
                  <LocaleGuard>
                    <Terms />
                  </LocaleGuard>
                }
              />
              <Route
                path="/:lang/privacy"
                element={
                  <LocaleGuard>
                    <Privacy />
                  </LocaleGuard>
                }
              />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </LanguageProvider>
      </BrowserRouter>
    </RootErrorBoundary>
  </StrictMode>,
);
