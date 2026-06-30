import { ApolloClient, InMemoryCache } from '@apollo/client';

/**
 * Cliente Apollo apuntando a la API pública de Rick & Morty.
 * No requiere autenticación.
 *
 * 🔧 TAREA 2: La paginación con `fetchMore` necesita una `merge` function aquí.
 *    Sin ella, cada página REEMPLAZA a la anterior en la caché en vez de
 *    concatenarse. Configura los `typePolicies` del campo `characters`.
 */
export const client = new ApolloClient({
  uri: 'https://rickandmortyapi.com/graphql',
  cache: new InMemoryCache({
    // typePolicies: { ... }   <-- Tarea 2
  }),
});
