import { toast } from 'sonner';
import { registerSW } from 'virtual:pwa-register';

export interface PwaUpdateDependencies {
  registerSW?: typeof registerSW;
  onShowToast?: (onReload: () => void) => void;
}

function showUpdateToast(onReload: () => void): void {
  toast('Update available', {
    id: 'pwa-update',
    description: 'A new version of Moniq is ready.',
    duration: Infinity,
    action: {
      label: 'Reload',
      onClick: onReload,
    },
  });
}

/**
 * Register the PWA service worker with prompt-based updates and check for
 * new deployments whenever a suspended tab becomes visible again.
 */
export function initPwaUpdates(deps: PwaUpdateDependencies = {}): () => void {
  const register = deps.registerSW ?? registerSW;
  const showToast = deps.onShowToast ?? showUpdateToast;

  let activeRegistration: ServiceWorkerRegistration | undefined;

  const handleVisibilityChange = () => {
    if (
      document.visibilityState === 'visible' &&
      navigator.onLine !== false &&
      activeRegistration
    ) {
      void activeRegistration.update();
    }
  };

  const updateSW = register({
    onNeedRefresh() {
      showToast(() => {
        void updateSW(true);
      });
    },
    onRegisteredSW(_swUrl, registration) {
      activeRegistration = registration;
    },
  });

  document.addEventListener('visibilitychange', handleVisibilityChange);

  return () => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  };
}
