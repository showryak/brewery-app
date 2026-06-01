<script setup>
// Api to get breweries
// GET https://api.openbrewerydb.org/v1/breweries?per_page=3
const { toggleFavorite, isFavorited } = useFavorites()

useSeoMeta({
  title: 'Brewery Explorer — Discover Breweries Across the US',
  description: 'Browse and filter hundreds of breweries across the United States. Filter by type, state, or let us surprise you.',
})

const page = ref(1)
const perPage = 50
const selectedType = ref('')
const selectedState = ref('')

const breweryTypes = ['micro', 'nano', 'regional', 'brewpub', 'large', 'planning', 'bar', 'contract', 'proprietor', 'taproom']

const states = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
  'Wisconsin', 'Wyoming'
]

const { data: breweries, pending } = await useFetch(
  () => {
    const params = new URLSearchParams({
      per_page: String(perPage),
      page: String(page.value),
    })
    if (selectedType.value) params.append('by_type', selectedType.value)
    if (selectedState.value) params.append('by_state', selectedState.value.toLowerCase().replace(/ /g, '_'))
    return `/api/breweries?${params.toString()}`
  },
  {
    transform: () => [
      { id: "00950932-b737-4232-a18b-84106a891c93", name: "Westlake Brewing Company", brewery_type: "planning", city: "Dallas", state: "Texas", postal_code: "75226-1607", country: "United States", phone: "8779942337", website_url: "http://www.westlakebeer.com", street: null },
      { id: "1998961a-6504-470f-af2a-15cef23e71b0", name: "Deep Ellum Brewing Co", brewery_type: "regional", city: "Dallas", state: "Texas", postal_code: "75226-1904", country: "United States", phone: "2148883322", website_url: "http://www.deepellumbrewing.com", street: "2821 Saint Louis St" },
      { id: "2198a974-f3cd-4290-83b7-a3d0600ad12d", name: "The North Slope Brewing Company", brewery_type: "brewpub", city: "Dallas", state: "Pennsylvania", postal_code: "18612-9251", country: "United States", phone: "5702554012", website_url: "http://www.northslopebrewing.com", street: "2439 Sr 309 Hwy" },
      { id: "221f2f9d-0a0d-4a0e-812d-52a323b9b0b6", name: "Small Brewpub", brewery_type: "brewpub", city: "Dallas", state: "Texas", postal_code: "75208-4602", country: "United States", phone: "9728631594", website_url: "http://www.smallbrewpub.com", street: "333 W Jefferson Blvd" },
      { id: "24245887-9267-4799-b5a4-82e95deea0c0", name: "Ole Dallas Brewery", brewery_type: "micro", city: "Dallas", state: "North Carolina", postal_code: "28034-9793", country: "United States", phone: "7042661472", website_url: "http://www.oledallasbrewery.com", street: null },
      { id: "247250ee-18e2-4d05-b522-cd78444e34c9", name: "Humperdinks Restaurant", brewery_type: "brewpub", city: "Dallas", state: "Texas", postal_code: "75220-4305", country: "United States", phone: "2143584159", website_url: "http://www.humperdinks.com", street: "2208 W Northwest Hwy" },
      { id: "27b8a5c5-c9b0-4379-92c5-b51227419527", name: "Noble Rey Brewing Company", brewery_type: "micro", city: "Dallas", state: "Texas", postal_code: "75207-5908", country: "United States", phone: "9726777612", website_url: "http://www.noblereybrewing.com", street: "2636 Farrington St" },
      { id: "2b86493e-8c1c-496f-91e3-8b770349e281", name: "Four Corners Brewing Co", brewery_type: "micro", city: "Dallas", state: "Texas", postal_code: "75212-4104", country: "United States", phone: "2147482739", website_url: "http://www.fcbrewing.com", street: "423 Singleton Blvd" },
      { id: "532b0c2e-6f35-448e-8f77-2e4042be5e9b", name: "Deanitude Brewing Company, LLC", brewery_type: "planning", city: "Dallas", state: "Texas", postal_code: "75225-0734", country: "United States", phone: "2143600004", website_url: "http://www.deanitudebrewing.com", street: null },
      { id: "76934d0b-fc8e-4050-8138-2da6a3059081", name: "On Rotation Brewery", brewery_type: "micro", city: "Dallas", state: "Texas", postal_code: "75214-4130", country: "United States", phone: "9728072588", website_url: "http://www.on-rotation.com", street: "7328 Gaston Ave # 110" },
      { id: "7f1f3bd0-82cd-46a7-99b0-0fded816d380", name: "Oak Highlands Brewery", brewery_type: "micro", city: "Dallas", state: "Texas", postal_code: "75238-1640", country: "United States", phone: "4698029455", website_url: "http://www.ohbrewery.com", street: "10484 Brockwood Rd" },
      { id: "84d2bd86-eaec-49d4-b4b8-8076e4905e01", name: "Texas Ale Project", brewery_type: "micro", city: "Dallas", state: "Texas", postal_code: "75207-4201", country: "United States", phone: "2149650606", website_url: "http://www.texasaleproject.com", street: "1001 N Riverfront Blvd" },
      { id: "8bf7e66c-cc29-473a-adf8-b63cf5cc3e69", name: "Braindead Brewing", brewery_type: "brewpub", city: "Dallas", state: "Texas", postal_code: "75226-1411", country: "United States", phone: "4692869005", website_url: "http://www.braindeadbrewing.com", street: "2625 Main St" },
      { id: "a30a71ca-d8c6-4413-b939-f38667f4ef6e", name: "The Malai Kitchen", brewery_type: "brewpub", city: "Dallas", state: "Texas", postal_code: "75204-4563", country: "United States", phone: "2145997857", website_url: "http://www.malaikitchen.com", street: "3699 McKinney Ave Ste 319" },
      { id: "c04f39d4-df5f-48d4-9645-148072eeb9f5", name: "Steam Theory Brewing Co", brewery_type: "planning", city: "Dallas", state: "Texas", postal_code: "75212-4101", country: "United States", phone: null, website_url: "http://www.steamtheorybrewing.com", street: null },
      { id: "ce4a02f3-1dd0-4063-bf4b-ffef297c2bbc", name: "Peticolas Brewing Co", brewery_type: "micro", city: "Dallas", state: "Texas", postal_code: "75207-6616", country: "United States", phone: "2142347600", website_url: "http://www.peticolasbrewing.com", street: "2026 Farrington St" },
      { id: "d9e12659-831c-433a-9229-23f71e25c592", name: "Pegasus City Brewery", brewery_type: "micro", city: "Dallas", state: "Texas", postal_code: "75207-6102", country: "United States", phone: "9723667722", website_url: "http://www.pegasuscitybrewery.com", street: "2222 Vantage St" },
      { id: "dde3ee18-a2c9-4118-a0d1-dced77329738", name: "Four Corners Brewing Co", brewery_type: "micro", city: "Dallas", state: "Texas", postal_code: "75215", country: "United States", phone: "2147482739", website_url: null, street: "1311 S Ervay St" },
      { id: "e5b56c80-41a9-4101-aeec-ffb683617611", name: "Oak Cliff Brewing Co", brewery_type: "planning", city: "Dallas", state: "Texas", postal_code: "75224-1305", country: "United States", phone: null, website_url: null, street: null },
      { id: "ee5bf449-cae4-4ae4-a626-faa1d2ea35b5", name: "White Rock Alehouse & Brewery", brewery_type: "brewpub", city: "Dallas", state: "Texas", postal_code: "75214", country: "United States", phone: "2149897570", website_url: "http://www.whiterockalehouse.com", street: "7331 Gaston Ave, Suite 100" },
      { id: "f009d054-be17-483a-a58c-d7f9021aea80", name: "Valkyrie Brewing", brewery_type: "micro", city: "Dallas", state: "Wisconsin", postal_code: "54733-9706", country: "United States", phone: "7158371824", website_url: "http://www.valkyriebrewery.com", street: "234 W Dallas St" },
      { id: "f9e4a98f-a333-4f66-826a-6af127c1fdb7", name: "Humperdinks - Dallas (Greenville)", brewery_type: "brewpub", city: "Dallas", state: "Texas", postal_code: "75206-1909", country: "United States", phone: "2143681203", website_url: "http://www.humperdinks.com", street: "6050 Greenville Ave" },
      { id: "ff07eef9-fd76-4909-9f8b-e3d690dab516", name: "Community Beer Co", brewery_type: "regional", city: "Dallas", state: "Texas", postal_code: "75207-3703", country: "United States", phone: null, website_url: null, street: "1530 Inspiration Dr # 200" },
      { id: "1f10ffbf-b7bc-4704-bc6e-8101de47917f", name: "Wyndridge Farm Brewing", brewery_type: "brewpub", city: "Dallastown", state: "Pennsylvania", postal_code: "17313-9650", country: "United States", phone: "7172449900", website_url: "http://www.wyndridge.com", street: "885 S Pleasant Ave" },
    ]
  }
)

const prevPage = () => { if (page.value > 1) page.value-- }
const nextPage = () => { page.value++ }

const surpriseMe = () => {
  selectedType.value = breweryTypes[Math.floor(Math.random() * breweryTypes.length)]
  selectedState.value = states[Math.floor(Math.random() * states.length)]
  page.value = 1
}

const resetFilters = () => {
  selectedType.value = ''
  selectedState.value = ''
  page.value = 1
}
</script>

<template>
  <div>
    <!-- Page Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-medium text-slate-800">Brewery Explorer</h1>
      <p class="text-slate-500 mt-2">Discover breweries from across the country</p>
    </div>

    <!-- Filters -->
    <div class="flex flex-wrap gap-4 mb-8">
      <select
        v-model="selectedType"
        @change="page = 1"
        class="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
      >
        <option value="">All Types</option>
        <option v-for="type in breweryTypes" :key="type" :value="type">
          {{ type.charAt(0).toUpperCase() + type.slice(1) }}
        </option>
      </select>

      <select
        v-model="selectedState"
        @change="page = 1"
        class="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
      >
        <option value="">All States</option>
        <option v-for="state in states" :key="state" :value="state">{{ state }}</option>
      </select>

      <button
        @click="surpriseMe"
        class="bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
      >
        🎲 Surprise me
      </button>

      <button
        v-if="selectedType || selectedState"
        @click="resetFilters"
        class="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-500 hover:text-slate-700 transition-colors"
      >
        Clear filters
      </button>
    </div>

    <!-- Skeleton Loading State -->
    <div v-if="pending" class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
      <div v-for="n in 10" :key="n" class="rounded-xl bg-slate-100 animate-pulse h-40" />
    </div>

    <!-- Brewery Cards -->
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
          <p class="text-sm text-slate-500 mt-1">Missing brewery City, Missing brewery state</p>
          <span class="inline-block text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 mt-3">
            Missing brewery type
          </span>
        </div>
      </NuxtLink>
    </div>

    <!-- Pagination -->
    <div class="flex items-center justify-center gap-4 mt-10">
      <button
        @click="prevPage"
        :disabled="page === 1"
        class="px-4 py-2 text-sm rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        ← Previous
      </button>

      <span class="text-sm text-slate-500">Page {{ page }}</span>

      <button
        @click="nextPage"
        :disabled="breweries?.length < perPage"
        class="px-4 py-2 text-sm rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Next →
      </button>
    </div>
  </div>
</template>