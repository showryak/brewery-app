<script setup>
const { favorites, toggleFavorite, isFavorited } = useFavorites()
</script>

<template>
  <div>
    <!-- Page Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-medium text-slate-800">Favorites</h1>
      <p class="text-slate-500 mt-2">Breweries you've saved</p>
    </div>

    <!-- Empty State -->
    <div
      v-if="favorites.length === 0"
      class="flex flex-col items-center justify-center gap-4 py-24"
    >
      <span class="text-6xl">🤍</span>
      <p class="text-xl font-medium text-slate-600">No favorites yet</p>
      <p class="text-slate-400 text-sm">Heart a brewery to save it here</p>
      <NuxtLink
        to="/"
        class="mt-2 bg-amber-500 hover:bg-amber-600 text-white font-medium px-5 py-2.5 rounded-xl transition-colors"
      >
        Browse Breweries
      </NuxtLink>
    </div>

    <!-- Favorites Grid -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
      <NuxtLink
        v-for="brewery in favorites"
        :key="brewery.id"
        :to="`/breweries/${brewery.id}`"
      >
        <div class="relative brewery-card rounded-xl border border-slate-200 bg-white p-5 hover:shadow-md transition-shadow">
          <button
            @click.prevent="toggleFavorite(brewery)"
            class="absolute top-3 right-3 p-1.5 rounded-full bg-white shadow-sm border border-slate-100 hover:border-amber-300 transition-colors"
          >
            <span :class="isFavorited(brewery.id) ? 'text-amber-500' : 'text-slate-300'">♥</span>
          </button>
          <p class="font-medium text-slate-800 pr-8">{{ brewery.name }}</p>
          <p class="text-sm text-slate-500 mt-1">{{ brewery.city }}, {{ brewery.state }}</p>
          <span class="inline-block text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 mt-3">
            {{ brewery.brewery_type }}
          </span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>