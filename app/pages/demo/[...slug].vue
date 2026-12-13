<script setup lang="ts">
const lang = useLanguageStore()
const {t} = lang
const route = useRoute()
const demo = useDemoStore()
const {sections} = demo
// const section = sections.find(s => `/demo${s.path}` == route.path)
</script>
<template>
  <!-- <UPageSection
    :title="t(section?.title)"
    :description="t(section?.description)"
  >
    
  </UPageSection> -->
</template>