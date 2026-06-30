import { gql } from '@apollo/client';

/**
 * Query de personajes. La API soporta:
 *   - `page`: número de página (paginación basada en páginas).
 *   - `filter: { name }`: búsqueda por nombre (se resuelve en el servidor).
 *
 * `info.next` indica el número de la siguiente página (null en la última).
 *
 * Ya está lista para usarse. En la Tarea 1 la consumes con useQuery;
 * en la Tarea 2 la reutilizas con `fetchMore` para el scroll infinito.
 */
export const GET_CHARACTERS = gql`
  query GetCharacters($page: Int, $name: String) {
    characters(page: $page, filter: { name: $name }) {
      info {
        next
      }
      results {
        id
        name
        status
        species
        image
      }
    }
  }
`;
