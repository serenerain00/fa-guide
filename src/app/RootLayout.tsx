import { Outlet } from 'react-router';
import { FAGuideProvider, useFAGuide } from './lib/fa-guide/FAGuideContext';
import { FAGuideRoot } from './components/fa-guide/FAGuideRoot';
import { cn } from './components/ui/utils';

/**
 * App shell. FAGuideProvider lives inside the router so its hooks (useLocation,
 * useNavigate, useParams) work, and FAGuideRoot mounts once across all routes.
 *
 * The shell also reflows the main content when the FA Guide drawer is open
 * on wide viewports — main content gets a 420px right margin, so the drawer
 * pushes the UI rather than overlaying it. Below the `lg` breakpoint, where
 * losing 420px would crush the underlying view, the drawer falls back to
 * overlay mode (margin stays 0).
 */
export function RootLayout() {
  return (
    <FAGuideProvider>
      <ResponsiveShell />
    </FAGuideProvider>
  );
}

function ResponsiveShell() {
  const { open } = useFAGuide();
  return (
    <div className="min-h-screen w-full">
      <main
        className={cn(
          'min-h-screen min-w-0',
          // The transition only kicks in at lg+ since that's where mr-[420px]
          // applies. Below lg the value never changes, so no animation.
          'lg:transition-[margin-right] lg:duration-300 lg:ease-in-out',
          open && 'lg:mr-[420px]',
        )}
      >
        <Outlet />
      </main>
      <FAGuideRoot />
    </div>
  );
}
