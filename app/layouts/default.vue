<template>
  <header class="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white">
    <NuxtLink to="/" class="text-xl font-medium text-amber-600">Brewery App</NuxtLink>
    <nav class="flex gap-6">
      <NuxtLink to="/" class="text-sm text-slate-600 hover:text-amber-600 transition-colors">Home</NuxtLink>
      <NuxtLink to="/favorites" class="text-sm text-slate-600 hover:text-amber-600 transition-colors">Favorites</NuxtLink>
      <NuxtLink to="/search" class="text-sm text-slate-600 hover:text-amber-600 transition-colors">Search</NuxtLink>
    </nav>
  </header>

  <main class="max-w-5xl mx-auto px-6 py-10">
    <NuxtPage :page-key="$route.path" />
  </main>

  <footer class="text-center text-sm text-slate-400 py-6 border-t border-slate-100">
    <p>Data provided by <a href="https://www.openbrewerydb.org/" class="hover:text-amber-600 transition-colors">Open Brewery DB</a></p>
  </footer>
</template>