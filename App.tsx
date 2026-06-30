import React from 'react';
import { ApolloProvider } from '@apollo/client';
import { StatusBar } from 'expo-status-bar';
import { client } from '@/apollo/client';
import { CharacterListScreen } from '@/screens/CharacterListScreen';

export default function App() {
  return (
    <ApolloProvider client={client}>
      <StatusBar style="dark" />
      <CharacterListScreen />
    </ApolloProvider>
  );
}
