import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import type { Character } from '@/types/character';

interface Props {
  character: Character;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

/**
 * Tarjeta de un personaje. Memoizada para no re-renderizar filas que no cambian.
 *
 * 🔧 TAREA 3: el botón ☆/★ debe disparar el toggle optimista de favoritos.
 *    La lógica optimista + rollback va en la pantalla / hook, no aquí:
 *    este componente solo refleja `isFavorite` y avisa con `onToggleFavorite`.
 */
function CharacterCardComponent({ character, isFavorite, onToggleFavorite }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: character.image }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {character.name}
        </Text>
        <Text style={styles.meta}>
          {character.status} · {character.species}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        hitSlop={12}
        onPress={() => onToggleFavorite(character.id)}
        style={styles.favBtn}
      >
        <Text style={styles.favIcon}>{isFavorite ? '★' : '☆'}</Text>
      </Pressable>
    </View>
  );
}

export const CharacterCard = React.memo(CharacterCardComponent);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e2e2e2',
  },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#eee' },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600' },
  meta: { fontSize: 13, color: '#666', marginTop: 2 },
  favBtn: { padding: 4 },
  favIcon: { fontSize: 26, color: '#f5a623' },
});
