# Character Catalog — Technical Challenge (live-coding)

A **React Native (Expo) + TypeScript + Apollo Client** app that consumes the public Rick & Morty GraphQL API (`https://rickandmortyapi.com/graphql`, no authentication required).

The project already starts in a "green" state: Apollo is configured and the query is ready. Your job is to implement the tasks the interviewer will assign you, in order.

## Requirements

- Node.js 18+
- **Expo Go** app on your phone, or an iOS/Android emulator.

## How to run

```bash
npm install
npm start
```

Scan the QR code with Expo Go, or press `i` (iOS) / `a` (Android) in the terminal.
Type-check at any time with:

```bash
npm run typecheck
```

## Structure

```
src/
├── apollo/client.ts          # Apollo client (Task 2: merge function goes here)
├── graphql/queries.ts        # GET_CHARACTERS (already done)
├── types/character.ts        # Domain types
├── lib/favorites.ts          # Favorites reactive var + simulated API (Task 3)
├── components/CharacterCard.tsx
└── screens/CharacterListScreen.tsx   # Tasks 1, 2, and 3 happen here
```

## Tasks (summary)

1. **List** — Consume `GET_CHARACTERS` with `useQuery` and render the list with loading / error / empty states.
2. **Infinite scroll** — Load the next page with `fetchMore` and correctly concatenate it in the cache.
3. **Optimistic favorite** — The ★ button updates the UI instantly, calls the simulated API, and reverts on failure.
4. **Discussion** — How would you scale this list to thousands of items (no code needed).

Look for `🔧 TASK N` comments in the code to find where to work.

> Don't worry about finishing everything: we care about **how you think**, how you debug, and how you justify your decisions. Ask whatever you need.
