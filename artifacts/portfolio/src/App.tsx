import { lazy, Suspense, useEffect } from "react";
import Lenis from "lenis";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import Home from "./pages/Home";

const Admin = lazy(() => import("./pages/Admin"));

function App() {
  const [location] = useLocation();
  const isAdmin = location.startsWith("/admin");

  useEffect(() => {
    // لا نغيّر عنوان الصفحة الرئيسية (مهيّأ مسبقاً لتحسين محركات البحث)
    if (isAdmin) {
      document.title = "لوحة التحكم | محمد زياد";
    }
  }, [isAdmin]);

  useEffect(() => {
    // التمرير السلس يُفعّل على الموقع فقط وليس في لوحة التحكم
    if (isAdmin) return;

    const lenis = new Lenis({
      lerp: 0.04, // Very heavy/smooth inertia
      smoothWheel: true,
      wheelMultiplier: 0.6, // Slower scrolling per wheel tick
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (window as any).lenis;
    };
  }, [isAdmin]);

  return (
    <>
      <Switch>
        <Route path="/admin">
          {(params) => (
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center">
                  <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#4FF0A7]/30 border-t-[#4FF0A7]" />
                </div>
              }
            >
              <Admin {...params} />
            </Suspense>
          )}
        </Route>
        <Route component={Home} />
      </Switch>
      <Toaster />
    </>
  );
}

export default App;
