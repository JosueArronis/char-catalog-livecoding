import { makeVar, useReactiveVar } from '@apollo/client';

/**
 * Estado de favoritos del cliente, como reactive var de Apollo.
 * (En una app real esto podría persistirse en AsyncStorage.)
 */
export const favoritesVar = makeVar<Set<string>>(new Set());

/** Hook de conveniencia para leer los favoritos de forma reactiva. */
export function useFavorites(): Set<string> {
  return useReactiveVar(favoritesVar);
}

/**
 * API SIMULADA: finge ser un endpoint que persiste el favorito en el servidor.
 * Tarda ~600ms y FALLA ~30% de las veces (para que puedas demostrar el rollback).
 *
 * 🔧 TAREA 3: implementa el toggle OPTIMISTA usando esta función:
 *    1) Actualiza `favoritesVar` de inmediato (la UI reacciona al instante).
 *    2) Llama a `toggleFavoriteOnServer`.
 *    3) Si rechaza, REVIERTE el cambio (rollback) y avisa al usuario.
 */
export function toggleFavoriteOnServer(id: string): Promise<{ id: string }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.3) {
        reject(new Error('El servidor falló al guardar el favorito'));
      } else {
        resolve({ id });
      }
    }, 600);
  });
}
