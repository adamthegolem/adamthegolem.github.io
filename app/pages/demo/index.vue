<script setup lang="ts">
const langStore = useLanguageStore()
const {t} = langStore
const demoStore = useDemoStore()
const {sections} = demoStore
</script>
<template>
  <UPage
    class="scroll-smooth"
  >
<UPageSection
    :title="t('Electronic Musical Instrument for Kids||Elektronisk musikinstrument til børn')"
    :headline="t('Project Demo||Projektdemo')"
  >
    <!-- <UTimeline
      :items=""
    
      size="2xl"
    >

    </UTimeline> -->
    <UCarousel
      :items="sections"
      v-slot="{ item }"
      :ui="{
        item: 'basis-1/3',
        // container: 'p-1'
        viewport: 'p-1'
      }"
      dots
      arrows
    >
      <UPageCard
        :title="t(item.title)"
        :icon="item.icon"
        variant="subtle"
        :description="t(item.description)"
        :ui="{
          description: 'line-clamp-3 hyphens-auto'
        }"
        :to="`#${item.path}`"
      >
        <!-- <img :src="`/img/demo/${item.thumbnail}`" class=" rotate-x-40 rotate-z-20 scale-75 drop-shadow-xl"> -->
      </UPageCard>

    </UCarousel>
    <UPageSection
      v-for="section in sections"
      :title="t(section.title)"
      :id="section.path"
    ></UPageSection>
  </UPageSection>
  </UPage>
  
</template>