import {
  lazy,
  startTransition,
  StrictMode,
  Suspense,
  useCallback,
  useEffect,
  useState,
} from "react";
import { createRoot } from "react-dom/client";
import LogoLoader from "@/components/ui/logo-loader";
import "./index.css";

// Start downloading the App chunk immediately at t=0 (parallel on Slow 4G),
// while deferring React/Three.js tree mounting until the laser intro settles so it stays 100% lag-free.
const appModulePromise = import("./App.tsx");

// eslint-disable-next-line react-refresh/only-export-components
const App = lazy(() => appModulePromise);

// eslint-disable-next-line react-refresh/only-export-components
function ReadySignal({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}

// eslint-disable-next-line react-refresh/only-export-components
function SiteBoot() {
  const [mountApp, setMountApp] = useState(false);
  const [appReady, setAppReady] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroSettled = useCallback(() => {
    startTransition(() => setMountApp(true));
  }, []);
  const handleReady = useCallback(() => setAppReady(true), []);
  const handleComplete = useCallback(() => setIntroDone(true), []);

  return (
    <>
      {mountApp ? (
        <Suspense fallback={null}>
          <App />
          <ReadySignal onReady={handleReady} />
        </Suspense>
      ) : null}
      {!introDone ? (
        <LogoLoader
          appReady={appReady}
          onIntroSettled={handleIntroSettled}
          onComplete={handleComplete}
        />
      ) : null}
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteBoot />
  </StrictMode>,
);
