<script setup>
const { toggleFavorite, isFavorited } = useFavorites()

useSeoMeta({
  title: 'Search Breweries — Brewery App',
  description: 'Search for breweries by name, city, or type using the Open Brewery DB.',
})

const query = ref('')
const breweries = ref([])
const pending = ref(false)
const searched = ref(false)

const search = async () => {
  if (!query.value.trim()) return
  pending.value = true
  searched.value = true
  breweries.value = await $fetch(`https://api.openbrewerydb.org/v1/breweries/search?query=${encodeURIComponent(query.value)}&per_page=24`)
  pending.value = false
}
</script>

<template>
  <div>
    <!-- Page Header -->
    <div class="mb-6">
      <h1 class="text-3xl font-medium text-slate-800">Search Breweries</h1>
    </div>

    <!-- Search Input -->
    <div class="flex max-w-xl mx-auto gap-2">
      <input
        v-model="query"
        type="text"
        placeholder="Search by name, city, or type..."
        @keyup.enter="search"
        class="w-full text-base border border-slate-200 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm"
      />
      <button
        @click="search"
        class="bg-amber-500 hover:bg-amber-600 text-white font-medium px-5 py-3 rounded-xl transition-colors shadow-sm whitespace-nowrap"
      >
        Search
      </button>
    </div>

    <!-- Result Count -->
    <p v-if="query && !pending" class="text-sm text-slate-400 text-center mt-3 mb-8">
      {{ breweries.length }} {{ breweries.length === 1 ? 'brewery' : 'breweries' }} found
    </p>
    <div v-else class="mt-3 mb-8" />

    <!-- Skeleton Loading -->
    <div v-if="pending" class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
      <div v-for="n in 10" :key="n" class="rounded-xl bg-slate-100 animate-pulse h-40" />
    </div>

    <!-- Empty State -->
    <div
      v-else-if="!searched"
      class="flex flex-col items-center justify-center gap-3 py-20"
    >
      <span class="text-5xl">🍺</span>
      <p class="text-slate-700 font-medium">Search for a brewery</p>
      <p class="text-slate-400 text-sm">Type a name, city, or brewery type above</p>
    </div>

    <!-- No Results -->
    <div
      v-else-if="!pending && breweries.length === 0"
      class="flex flex-col items-center justify-center gap-3 py-20"
    >
      <span class="text-5xl">🔍</span>
      <p class="text-slate-700 font-medium">No breweries found</p>
      <p class="text-slate-400 text-sm">Try a different search term</p>
    </div>

    <!-- Results Grid -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
      <NuxtLink
        v-for="brewery in breweries"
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
          <p class="font-medium text-slate-800 pr-8">Missing brewery name</p>
          <p class="text-sm text-slate-500 mt-1">Missing brewery city, Missing brewery state</p>
          <span class="inline-block text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 mt-3">
            Missing brewery type
          </span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>