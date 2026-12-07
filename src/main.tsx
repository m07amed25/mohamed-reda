import { lazy, StrictMode, Suspense, useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import LogoLoader from "@/components/ui/logo-loader";
import "./index.css";

// The entry point mounts the app, and App.tsx owns its Fast Refresh boundary.
// eslint-disable-next-line react-refresh/only-export-components
const App = lazy(() => import("./App.tsx"));

// eslint-disable-next-line react-refresh/only-export-components
function ReadySignal({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}

// eslint-disable-next-line react-refresh/only-export-components
function SiteBoot() {
  const [appReady, setAppReady] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const handleReady = useCallback(() => setAppReady(true), []);
  const handleComplete = useCallback(() => setIntroDone(true), []);

  return (
    <>
      <Suspense fallback={null}>
        <App />
        <ReadySignal onReady={handleReady} />
      </Suspense>
      {!introDone ? (
        <LogoLoader appReady={appReady} onComplete={handleComplete} />
      ) : null}
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteBoot />
  </StrictMode>,
);
