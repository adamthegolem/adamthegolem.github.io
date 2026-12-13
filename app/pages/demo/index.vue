<script setup lang="ts">
import type { ContentTocLink } from '@nuxt/ui';

const langStore = useLanguageStore()
const {t} = langStore
const demo = useDemoStore()
const {sections} = demo
const nuxtApp = useNuxtApp()

// // Call this inside onMounted() or after demo.sections finishes loading
// onMounted(async () => {
//   await nextTick()
//   await nuxtApp.callHook('page:loading:end')
// })
import type { BreadcrumbItem } from '@nuxt/ui'

const { activeHeadings, updateHeadings } = useScrollspy()

onMounted(async () => {
  await nextTick()
  const headings = demo.sections
    .map(s => document.getElementById(s.path))
    .filter((el): el is HTMLElement => el !== null)
  updateHeadings(headings)
})

const breadcrumbItems = computed<BreadcrumbItem[]>(() =>
  demo.sections.map((i) => {
    const isActive = activeHeadings.value.includes(i.path)
    return {
      label: t(i.title),
      to: `#${i.path}`,
      // Highlight the currently scrolled section
      class: isActive ? 'text-primary font-semibold' : undefined
    }
  })
)
</script>
<template>
  <UPageSection
    :title="t('Electronic Musical Instrument for Kids||Elektronisk musikinstrument til børn')"
    :headline="t('Project Demo||Projektdemo')"
    icon="lucide:galaxy"
  >
    <!-- <UTimeline
      :items=""
    
      size="2xl"
    >

    </UTimeline> -->
    <UCarousel
      :items="demo.sections"
      v-slot="{ item }"
      :ui="{
        item: 'lg:basis-1/3',
        // container: 'p-1'
        viewport: 'p-1'
      }"
      dots
      arrows
      autoplay
    >
      <UPageCard
        :title="t(item.title)"
        :icon="item.icon"
        variant="subtle"
        :description="t(item.description)"
        :ui="{
          description: 'line-clamp-3 hyphens-auto',
          leading: 'flex w-full',
          root: 'group'
        }"
        :to="`#${item.path}`"
      >
        <template #leading>
          <UIcon :name="item.icon" class="text-primary" :size="20"></UIcon>
          <div class="w-full"></div>
          <UIcon name="lucide:arrow-down" class="text-transparent group-hover:text-default transition-colors" :size="30"></UIcon>
        </template>
        <!-- <img :src="`/img/demo/${item.thumbnail}`" class=" rotate-x-40 rotate-z-20 scale-75 drop-shadow-xl"> -->
      </UPageCard>

    </UCarousel>
    
  </UPageSection>
  <UPage
    
  >
    <!-- <template #right>
      <UPageAside>
        
      </UPageAside>
    </template> -->
    <!-- <UContentToc
          :links="(demo.sections.map(i => ({
            id: i.path,
            text: t(i.title),
          })) as ContentTocLink[])"
          highlight
        ></UContentToc> -->
    <!-- <UCard
      variant="soft"
      :ui="{
        root: 'fixed pointer-events-auto max-w-full rounded-full z-50 m-auto top-1/8',
        body: 'px-4 py-2 sm:px-5 sm:py-2.5'
      }"
    >
      <UBreadcrumb
        :items="breadcrumbItems"
        :ui="{
          list: 'flex-nowrap overflow-x-auto',
          item: 'shrink-0'
        }"
      />
    </UCard> -->
    <template
        
      v-for="(section, i) in demo.sections"
    >
      <UPageSection
        :title="t(section.title)"
        :id="section.path"
        :icon="section.icon"
        :description="t(section.description)"
        orientation="horizontal"
        :reverse="i % 2 == 0"
        :features="section.features"
      >
        <USkeleton class="h-100 w-full"></USkeleton>
      </UPageSection>
      <!-- <USeparator></USeparator> -->
    </template>
  </UPage>
  
</template>