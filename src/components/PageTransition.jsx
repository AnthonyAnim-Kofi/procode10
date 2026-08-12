import { useLocation } from "react-router-dom";

/**
 * Subtle enter animation for route content. Re-triggers when the pathname changes.
 */
export function PageTransition({ children }) {
  const { pathname } = useLocation();

  return (
    <div key={pathname} className="page-transition-enter">
      {children}
    </div>
  );
}
