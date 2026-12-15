<script setup lang="ts">
const info = useInfoStore()
const langStore = useLanguageStore()
const {t} = langStore
</script>
<template>
  <MultiIconButton :label="t('Or get in touch||Eller tag kontakt')"
    :icons="[
      {
        icon: info.links.linkedIn.icon,
        to: info.links.linkedIn.to
      },
      {
        icon: info.links.email.icon,
        to: info.links.email.to
      }
    ]"
    size="xl"
  ></MultiIconButton>
</template>