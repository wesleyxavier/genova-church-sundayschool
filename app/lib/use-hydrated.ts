import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * `false` no servidor e na hidratação, `true` depois no cliente.
 * Permite ler `localStorage` no estado inicial sem divergir do HTML do servidor.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
