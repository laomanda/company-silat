import { createContext, useContext } from "react";
import { useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";

// Context to prevent double-wrapping inner pages that still import PageWrapper
const PageWrapperContext = createContext(false);

export default function PageWrapper({ children, className }) {
  const isNested = useContext(PageWrapperContext);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  // If already wrapped by App.jsx, act as a transparent pass-through component
  // Ensures we keep structural integrity without touching inner page files.
  if (isNested) {
    return <>{children}</>;
  }

  return (
    <PageWrapperContext.Provider value={true}>
      <main
        className={cn(
          "flex-1 flex flex-col relative",
          !isHome && "pt-[88px]", // Offset vertical untuk navbar fixed di inner pages 
          className
        )}
      >
        {children}
      </main>
    </PageWrapperContext.Provider>
  );
}
