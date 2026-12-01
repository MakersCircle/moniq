import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('virtual:pwa-register', () => ({
  registerSW: vi.fn(() => vi.fn()),
}));

import { initPwaUpdates } from '../pwaUpdate';

describe('initPwaUpdates', () => {
  beforeEach(() => {
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'visible',
    });
    Object.defineProperty(navigator, 'onLine', {
      configurable: true,
      value: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('registers the service worker without prompting and checks for updates when tab becomes visible while online', () => {
    const registrationUpdate = vi.fn().mockResolvedValue(undefined);
    const registration = { update: registrationUpdate } as unknown as ServiceWorkerRegistration;
    let capturedOptions: {
      onNeedRefresh?: () => void;
      onRegisteredSW?: (swUrl: string, registration?: ServiceWorkerRegistration) => void;
    } = {};

    const cleanup = initPwaUpdates({
      registerSW: (options = {}) => {
        capturedOptions = options;
        return vi.fn();
      },
    });

    expect(capturedOptions.onNeedRefresh).toBeUndefined();
    capturedOptions.onRegisteredSW?.('/sw.js', registration);

    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'hidden',
    });
    document.dispatchEvent(new Event('visibilitychange'));
    expect(registrationUpdate).not.toHaveBeenCalled();

    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'visible',
    });
    Object.defineProperty(navigator, 'onLine', {
      configurable: true,
      value: false,
    });
    document.dispatchEvent(new Event('visibilitychange'));
    expect(registrationUpdate).not.toHaveBeenCalled();

    Object.defineProperty(navigator, 'onLine', {
      configurable: true,
      value: true,
    });
    document.dispatchEvent(new Event('visibilitychange'));
    expect(registrationUpdate).toHaveBeenCalledTimes(1);

    cleanup();
    document.dispatchEvent(new Event('visibilitychange'));
    expect(registrationUpdate).toHaveBeenCalledTimes(1);
  });
});
