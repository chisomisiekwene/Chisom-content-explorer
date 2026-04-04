# Pokemon Explorer

Pokemon Explorer is a responsive Next.js application for browsing and inspecting Pokemon data from the PokeAPI. It gives users a fast listing experience with search, type filtering, pagination, and a dedicated detail page for each Pokemon.
Pokemon Explorer is a responsive Next.js application for browsing the first 151 Pokemon with a fast listing experience, client-side filtering, and dedicated detail pages. The product is designed to feel lightweight for users while keeping the codebase easy to reason about for future contributors.



## Setup Instructions
```bash
git clone https://github.com/chisomisiekwene/Chisom-content-explorer.git
cd chisom_content-explorer
npm install
npm run dev
```


## Architecture Decisions

```text
src/
  app/
    page.tsx                 Home page and listing entry point
    pokemon/[id]/page.tsx    Dynamic Pokemon detail route
    layout.tsx               Root layout
    globals.css              Global styles
  components/
    ListingPage.tsx          Search, filter, pagination, listing UI
    PokemonCard.tsx          Individual Pokemon preview card
    DetailPage.tsx           Pokemon detail view
  lib/
    api.ts                   PokeAPI fetch and mapping helpers
    metadata.ts              Server-side metadata builders
  types/
    pokemon.ts               Shared TypeScript types
```


## Performance Optimizations Applied

### Dynamic component loading

Open `http://localhost:3000` in your browser.
`src/app/page.tsx` and `src/app/pokemon/[id]/page.tsx` dynamically import major page components and their skeleton states. This helps reduce the amount of code loaded up front and improves route-level loading behavior.

## Available Scripts
### Suspense fallbacks for loading states

Both the listing route and detail route use `Suspense` with skeleton UI. That improves perceived performance by giving users immediate visual feedback while route content resolves.

### Incremental revalidation on external API fetches

In `src/lib/api.ts`, all PokeAPI requests use Next.js revalidation. This avoids refetching every request from scratch while still keeping the data reasonably fresh.

### Client-side filtering on an already-fetched dataset

The app fetches the first 151 Pokemon once, then performs search, filter, and pagination locally in `src/components/ListingPage.tsx`. For this dataset size, local filtering is faster and avoids repeated network requests for every user interaction.

### Memoized derived state

`useMemo` is used in `src/components/ListingPage.tsx` for:

- available type generation
- filtered Pokemon results
- paginated result slices

This prevents unnecessary recalculation on every render and keeps interactions responsive.

### Debounced search updates

Search input updates are debounced before synchronizing to the URL. This reduces router updates and avoids excessive rerendering while the user is typing.

### Transition-based navigation updates

`startTransition` is used when updating filter and pagination routes so interface updates remain smoother and less blocking during state transitions.

### Image fallbacks

Both card and detail views swap to a fallback asset when an image fails to load. This prevents broken image UI and keeps the layout stable.

## Trade-Offs And Known Limitations

### 1. Listing fetch strategy favors simplicity over API efficiency

The list page fetches the Pokemon list and then fetches each Pokemon detail individually to build the card data. This is easy to understand and gives the UI everything it needs, but it means many requests are made for the initial listing. With more time, I would consider batching through a backend cache layer or precomputing a smaller normalized dataset.

### 2. Scope is intentionally limited to the first 151 Pokemon

This keeps the browsing experience lightweight and predictable, but it is not a full national Pokedex. With more time, I would add progressive loading or server-side pagination for a larger catalog.

### 3. Client-side filtering works well now, but may not scale forever

Filtering in the browser is a good fit for 151 records. For a much larger dataset, I would move more of that logic server-side or introduce indexed local caching.

### 4. No test suite yet

The current implementation focuses on product behavior and code structure, but it does not yet include automated unit, integration, or end-to-end tests. Given more time, I would add tests around API mapping, listing filters, pagination behavior, and route rendering.

### 5. Metadata handling is functional but could be consolidated

There is logic for metadata generation across both the component layer and `src/lib/metadata.ts`. It works, but with more time I would centralize metadata shaping into one place for consistency.

## Bonus Tasks Attempted

The implementation already includes a few quality-focused extras beyond a minimal listing/detail build:

- Dynamic metadata generation for Pokemon detail routes
- Skeleton loading states for listing and detail pages
- Graceful API and empty-state handling
- URL-persisted filters and pagination
- Fallback image handling for broken artwork URLs


