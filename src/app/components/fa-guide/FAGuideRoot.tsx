import { useFAGuide } from '../../lib/fa-guide/FAGuideContext';
import { FAGuideLauncher } from './FAGuideLauncher';
import { FAGuidePanel } from './FAGuidePanel';

/** Mounted once at the app shell — renders the persistent launcher + panel. */
export function FAGuideRoot() {
  const { open } = useFAGuide();
  return (
    <>
      <FAGuideLauncher />
      <FAGuidePanel open={open} />
    </>
  );
}
