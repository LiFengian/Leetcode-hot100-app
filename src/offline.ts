/// <reference types="vite/client" />
import { useEffect, useState } from 'react';

type OfflineState = 'ready' | 'preparing' | 'unavailable';

export function useOffline(): OfflineState {
  const supported = import.meta.env.PROD && window.isSecureContext && 'serviceWorker' in navigator;
  const [state, setState] = useState<OfflineState>(supported ? 'preparing' : 'unavailable');

  useEffect(() => {
    if (!supported) return;
    let disposed = false;
    let registration: ServiceWorkerRegistration | undefined;
    let observed: ServiceWorker | null = null;

    function synchronize() {
      if (disposed || !registration) return;
      const worker = registration.active || registration.installing || registration.waiting;
      if (worker !== observed) {
        observed?.removeEventListener('statechange', synchronize);
        observed = worker;
        observed?.addEventListener('statechange', synchronize);
      }
      if (!worker || worker.state === 'redundant') setState('unavailable');
      else setState(worker.state === 'activated' ? 'ready' : 'preparing');
    }

    const base = new URL(import.meta.env.BASE_URL, document.baseURI);
    const watch = (result:ServiceWorkerRegistration) => {
      if (disposed) return;
      registration = result;
      registration.addEventListener('updatefound', synchronize);
      synchronize();
    };
    navigator.serviceWorker.register(new URL('sw.js', base).href, {
      scope: base.href,
      updateViaCache: 'none',
    }).then(watch).catch(async () => {
      const installed = await navigator.serviceWorker.getRegistration(base.href).catch(() => undefined);
      if (installed) { watch(installed); return; }
      if (!disposed) setState('unavailable');
    });
    return () => {
      disposed = true;
      registration?.removeEventListener('updatefound', synchronize);
      observed?.removeEventListener('statechange', synchronize);
    };
  }, [supported]);
  return state;
}
