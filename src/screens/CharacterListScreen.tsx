import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { CharacterCard } from '@/components/CharacterCard';
// import { useQuery } from '@apollo/client';
// import { GET_CHARACTERS } from '@/graphql/queries';
// import type { CharactersData, CharactersVars } from '@/types/character';
// import { favoritesVar, useFavorites, toggleFavoriteOnServer } from '@/lib/favorites';

/**
 * PANTALLA PRINCIPAL — aquí ocurren las Tareas 1, 2 y 3.
 *
 * Tarea 1 (15 min): Consumir GET_CHARACTERS con useQuery y renderizar la lista.
 *                   Maneja loading / error / vacío.
 * Tarea 2 (20 min): Scroll infinito con fetchMore + merge en la caché
 *                   (la merge va en src/apollo/client.ts).
 * Tarea 3 (15 min): Botón de favorito con actualización OPTIMISTA y rollback
 *                   usando src/lib/favorites.ts.
 * Tarea 4 (10 min): Discusión de rendimiento (sin código). Ver INTERVIEWER_GUIDE.md.
 *
 * El stub de abajo solo muestra un placeholder para que el proyecto arranque
 * en verde. Reemplázalo al implementar la Tarea 1.
 */
export function CharacterListScreen() {
  // 🔧 TAREA 1: descomenta y usa useQuery<CharactersData, CharactersVars>(GET_CHARACTERS)
  //
  // const { data, loading, error, fetchMore } = useQuery<CharactersData, CharactersVars>(
  //   GET_CHARACTERS,
  // );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Personajes</Text>

      {/* 🔧 Reemplaza este placeholder por tu FlatList (Tarea 1). */}
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>
          TODO: implementa la Tarea 1 — renderiza la lista de personajes.
        </Text>
      </View>

      {/*
        Referencia de cómo se vería una fila (la usarás en renderItem):

        <CharacterCard
          character={item}
          isFavorite={favorites.has(item.id)}
          onToggleFavorite={handleToggleFavorite}
        />
      */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: '700', padding: 16 },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  placeholderText: { color: '#888', textAlign: 'center' },
});
