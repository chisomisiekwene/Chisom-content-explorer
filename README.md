# Pokemon Explorer

Pokemon Explorer is a responsive **Next.js application** for browsing and inspecting Pokémon data from the PokeAPI.

It provides a fast and intuitive experience with **search, filtering, pagination, and detailed Pokémon views**, while maintaining a clean and scalable codebase.

---

## Features

- Search Pokémon by name  
- Filter Pokémon by type  
- Paginated listing for smooth browsing  
- Fully responsive UI  
- Dedicated detail page for each Pokémon  
- Optimized performance with modern React/Next.js patterns  

---

## Tech Stack

- Next.js (App Router)  
- React  
- TypeScript  
- Tailwind CSS  

---

## Setup Instructions

```
git clone https://github.com/chisomisiekwene/Chisom-content-explorer.git
cd chisom_content-explorer
npm install
npm run dev
````

Open `http://localhost:3000` in your browser.

---

## Architecture Overview

```
src/
  app/
    page.tsx                 Home page (listing entry point)
    pokemon/[id]/page.tsx    Dynamic Pokémon detail route
    layout.tsx               Root layout
    globals.css              Global styles

  components/
    ListingPage.tsx          Search, filter, pagination, listing UI
    PokemonCard.tsx          Individual Pokémon card
    DetailPage.tsx           Pokémon detail view

  lib/
    api.ts                   PokeAPI fetch & data mapping
    metadata.ts              Server-side metadata handling

  types/
    pokemon.ts               Shared TypeScript types
```

---

## Performance Optimizations

### Dynamic Component Loading

Pages dynamically import major components and skeleton states to reduce initial bundle size and improve load performance.

### Suspense for Loading States

Both listing and detail pages use `Suspense` with skeleton UIs to improve perceived performance.

### Incremental Static Regeneration

API requests use Next.js revalidation to balance **fresh data** and **performance**.

### Client-Side Filtering

The first 151 Pokémon are fetched once, then filtered and paginated locally for faster interactions.

### Memoized Derived State

`useMemo` is used to optimize:

* Filtered results
* Pagination slices
* Type generation

### Debounced Search

Search input updates are debounced to reduce unnecessary rerenders and router updates.

### Smooth UI Transitions

`startTransition` is used to keep UI interactions responsive during updates.

### Image Fallback Handling

Fallback images prevent broken UI when Pokémon artwork fails to load.

---

## Trade-offs & Limitations

### 1. Multiple API Requests on Initial Load

Each Pokémon’s details are fetched individually for simplicity.
Could be optimized with batching or backend caching.

### 2. Limited Dataset (First 151 Pokémon)

Chosen to keep the app lightweight and performant.
Future improvement: pagination or infinite scrolling for full Pokédex.

### 3. Client-Side Filtering Scalability

Works well for small datasets but may not scale efficiently.
Future improvement: server-side filtering or indexed caching.

### 4. No Test Suite Yet

Focus was on product functionality and structure.
Future improvement: add unit, integration, and E2E tests.

### 5. Distributed Metadata Logic

Metadata logic exists in multiple places.
Could be centralized for better maintainability.

---

## Additional Enhancements

* Dynamic metadata for SEO
* Skeleton loading states
* URL-synced filters and pagination
* Graceful error and empty-state handling
* Clean and maintainable component structure

---

## Summary

This project focuses on delivering a **fast, user-friendly browsing experience** while applying **scalable frontend architecture and performance best practices** using modern Next.js features.
