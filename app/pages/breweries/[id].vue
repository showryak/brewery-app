<script setup>
//  Api call to get brewery details
// GET https://api.openbrewerydb.org/v1/breweries/b54b16e1-ac3b-4bff-a11f-f7ae9ddc27e0
const route = useRoute()

const brewery = ref({
  id: "6d14b220-8926-4521-8d19-b98a2d6ec3db",
  name: "10 Barrel Brewing Co",
  brewery_type: "large",
  street: "62970 18th St",
  city: "Bend",
  state: "Oregon",
  postal_code: "97701-9847",
  country: "United States",
  phone: "5415851007",
  website_url: "http://www.10barrel.com",
})

useSeoMeta({
  title: () => brewery.value ? `${brewery.value.name} — Brewery App` : 'Brewery App',
  description: () => brewery.value
    ? `${brewery.value.name} is a ${brewery.value.brewery_type} brewery located in ${brewery.value.city}, ${brewery.value.state}.`
    : 'Brewery details',
})
</script>

<template>
  <div>
    <!-- Back Link -->
    <NuxtLink to="/" class="flex items-center gap-2 text-sm text-slate-500 hover:text-amber-600 mb-8 transition-colors">
      ← Back to breweries
    </NuxtLink>

    <div v-if="brewery" class="grid grid-cols-1 md:grid-cols-3 gap-10">

      <!-- Left Column (spans 2 of 3) -->
      <div class="md:col-span-2">
        <h1 class="text-4xl font-medium text-slate-800 mb-2">{{ brewery.name }}</h1>

        <span class="inline-block text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
          {{ brewery.brewery_type }}
        </span>

        <!-- Address -->
        <div class="text-slate-600 leading-relaxed mt-4">
          <p>{{ brewery.street }}</p>
          <p>{{ brewery.city }}, {{ brewery.texas }} {{ brewery.postalCode }}</p>
          <p>{{ brewery.country }}</p>
        </div>

        <!-- Phone -->`
        <div class="mt-4" v-if="brewery.phone">
          <span class="inline-flex items-center gap-2 text-slate-600">
            <span class="text-base">📞</span>
            {{ brewery.phoneNumber }}
          </span>
        </div>

        <!-- Website -->
        <div class="mt-2" v-if="brewery.website_url">
          <a
            :href="brewery.website_url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 transition-colors"
          >
            <span class="text-base">🌐</span>
            {{ brewery.website_url }}
          </a>
        </div>
      </div>

      <!-- Right Column (spans 1 of 3) -->
      <div>
        <div class="sticky top-6 bg-slate-50 rounded-2xl p-6 border border-slate-200">
          <h2 class="text-sm font-medium text-slate-700 mb-4">Quick Info</h2>

          <div class="space-y-4">
            <div>
              <p class="text-sm text-slate-500">Type</p>
              <p class="font-medium text-slate-800 capitalize">{{ brewery.brewery_type }}</p>
            </div>
            <div>
              <p class="text-sm text-slate-500">City</p>
              <p class="font-medium text-slate-800">{{ brewery.city }}</p>
            </div>
            <div>
              <p class="text-sm text-slate-500">State</p>
              <p class="font-medium text-slate-800">{{ brewery.state }}</p>
            </div>
            <div>
              <p class="text-sm text-slate-500">Country</p>
              <p class="font-medium text-slate-800">{{ brewery.country }}</p>
            </div>
            <div v-if="brewery.postal_code">
              <p class="text-sm text-slate-500">Postal Code</p>
              <p class="font-medium text-slate-800">{{ brewery.postal_code }}</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>
