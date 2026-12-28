import { useEffect, useRef } from 'react';

const POPUNDER_SESSION_KEY = 'infuze_popunder_triggered';

function hasTriggeredInSession(): boolean {
  try {
    return window.sessionStorage.getItem(POPUNDER_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markTriggeredInSession(): void {
  try {
    window.sessionStorage.setItem(POPUNDER_SESSION_KEY, '1');
  } catch {
    // Ignore storage access errors (e.g., restricted privacy mode)
  }
}

function isExcludedTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) {
    return false;
  }

  return Boolean(
    target.closest(
      'a[download], [data-download-apk], a[href*="/releases/download/"], a[href*="/releases/latest"]'
    )
  );
}

/**
 * Opens the given URL in a background tab/window at most once per browser
 * session on the first eligible user click while leaving all link and button
 * actions (including Download APK) unblocked.
 */
export function usePopunder(url: string, enabled: boolean): void {
  const triggeredRef = useRef<boolean>(false);

  useEffect(() => {
    if (!enabled || !url) return;

    if (triggeredRef.current || hasTriggeredInSession()) {
      triggeredRef.current = true;
      return;
    }

    const handleClick = (event: MouseEvent) => {
      if (!event.isTrusted) return;
      if (triggeredRef.current || hasTriggeredInSession()) {
        triggeredRef.current = true;
        document.removeEventListener('click', handleClick);
        return;
      }

      if (isExcludedTarget(event.target)) {
        return;
      }

      triggeredRef.current = true;
      markTriggeredInSession();
      document.removeEventListener('click', handleClick);

      try {
        const popup = window.open(url, '_blank');
        if (popup) {
          try {
            popup.opener = null;
            popup.blur();
          } catch {
            // Cross-origin window restrictions may prevent blur()
          }
          window.focus();
        }
      } catch {
        // Silently ignore if blocked by browser or sandbox
      }
    };

    document.addEventListener('click', handleClick, { passive: true });
    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, [url, enabled]);
}
