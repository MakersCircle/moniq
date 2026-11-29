import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { mockToast } = vi.hoisted(() => ({
  mockToast: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: mockToast,
}));

vi.mock('virtual:pwa-register', () => ({
  registerSW: vi.fn(() => vi.fn()),
}));

import { initPwaUpdates } from '../pwaUpdate';

describe('initPwaUpdates', () => {
  beforeEach(() => {
    mockToast.mockReset();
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

  it('shows an update toast on need-refresh and reloads via updateSW(true)', () => {
    const updateSW = vi.fn().mockResolvedValue(undefined);
    let capturedOptions: {
      onNeedRefresh?: () => void;
      onRegisteredSW?: (swUrl: string, registration?: ServiceWorkerRegistration) => void;
    } = {};

    const cleanup = initPwaUpdates({
      registerSW: (options = {}) => {
        capturedOptions = options;
        return updateSW;
      },
    });

    capturedOptions.onNeedRefresh?.();

    expect(mockToast).toHaveBeenCalledTimes(1);
    const [title, toastOptions] = mockToast.mock.calls[0] as [
      string,
      { id: string; duration: number; action: { label: string; onClick: () => void } },
    ];
    expect(title).toBe('Update available');
    expect(toastOptions.id).toBe('pwa-update');
    expect(toastOptions.duration).toBe(Infinity);
    expect(toastOptions.action.label).toBe('Reload');

    toastOptions.action.onClick();
    expect(updateSW).toHaveBeenCalledWith(true);

    cleanup();
  });

  it('checks for service worker updates when tab becomes visible while online', () => {
    const registrationUpdate = vi.fn().mockResolvedValue(undefined);
    const registration = { update: registrationUpdate } as unknown as ServiceWorkerRegistration;
    let capturedOptions: {
      onRegisteredSW?: (swUrl: string, registration?: ServiceWorkerRegistration) => void;
    } = {};

    const cleanup = initPwaUpdates({
      registerSW: (options = {}) => {
        capturedOptions = options;
        return vi.fn();
      },
    });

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
