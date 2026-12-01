import { registerSW } from 'virtual:pwa-register';

export interface PwaUpdateDependencies {
  registerSW?: typeof registerSW;
}

/**
 * Register the PWA service worker with silent auto-updates and check for new
 * deployments whenever a suspended tab or PWA becomes visible again.
 */
export function initPwaUpdates(deps: PwaUpdateDependencies = {}): () => void {
  const register = deps.registerSW ?? registerSW;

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

  register({
    onRegisteredSW(_swUrl, registration) {
      activeRegistration = registration;
    },
  });

  document.addEventListener('visibilitychange', handleVisibilityChange);

  return () => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  };
}
