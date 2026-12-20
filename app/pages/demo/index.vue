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
    icon="lucide:sparkle"
  >
    <!-- <UTimeline
      :items=""
    
      size="2xl"
    >

    </UTimeline> -->
    <UCard
      :ui="{
        root: 'lg:hidden',
        body: 'p-0'
      }"
      variant="subtle"
    >
      <UNavigationMenu
        orientation="vertical"
        :items="[
          {
            label: t('Contents||Indhold'),
            icon: 'lucide:table-of-contents',
            children: demo.sections.map(x => ({
              icon: x.icon,
              label: t(x.title),
              to: `#${x.path}`,
              // trailingIcon: 'lucide:arrow-down'
            }))
          }
        ]"
        :ui="{
          root: 'p-2',
          // linkTrailingIcon: 'size-4',
          // linkTrailing: 'ms-0',
          // link: 'bg-muted rounded'
        }"
      >
      </UNavigationMenu>
    </UCard>
    <!-- <UPageGrid
      class="grid-cols-2 gap-3"
    >
      <UPageCard
        v-for="section in demo.sections"
        :icon="section.icon"
        :title="t(section.title)"
        variant="subtle"
        :ui="{
          leading: 'flex w-full justify-between',
        }"
      >
        <template #leading>
          <UIcon :name="section.icon" class="text-primary" :size="20"></UIcon>
          <UIcon name="lucide:arrow-down" class="text-muted" :size="20"></UIcon>
        </template>
      </UPageCard>
    </UPageGrid> -->
    <UCarousel
      :items="demo.sections"
      v-slot="{ item }"
      :ui="{
        root: 'hidden lg:block',
        item: 'lg:basis-1/3',
        // container: 'p-1'
        viewport: 'p-1',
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
  <USeparator
    icon="lucide:arrow-down"
    :ui="{
      icon: 'text-dimmed'
    }"
  ></USeparator>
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
      :data-reverse="i % 2 == 0"
      :features="section.features"
      :ui="{
        container: 'w-full',
        wrapper: 'order-last lg:in-data-[reverse=false]:order-first'
      }"
    >
      <!-- <USkeleton class="h-100 w-full"></USkeleton> -->
      <UCarousel
        v-slot="{item}"
        :items="[1, 1, 1, 1]"
        arrows
        loop
        dots
        :ui="{
          controls: 'flex items-center justify-center gap-4 mt-4',
          arrows: 'contents',
          prev: 'static translate-y-0 order-1',
          dots: 'static order-2',
          next: 'static translate-y-0 order-3',
          viewport: 'rounded',
        }"
        :prev="{
          variant: 'ghost',
          icon: 'lucide:chevron-left',
        }"
        :next="{
          variant: 'ghost',
          icon: 'lucide:chevron-right',
        }"
      >
        <!-- <USkeleton class="h-100 w-full"></USkeleton> -->
        <!-- <img
          src="https://picsum.photos/640/728"
          width="320"
          height="364"
          alt="Illustration"
          class="w-full rounded-lg"
          loading="lazy"
        /> -->
        <ProseImg
          src="https://picsum.photos/640/728"
          alt="Image"
        ></ProseImg>
      </UCarousel>
    </UPageSection>
    <USeparator
      :icon="[
        // 'lucide:sparkle',
        // 'lucide:music',
        'lucide:sparkle',
        'lucide:audio-waveform',
        'lucide:audio-lines',
        'lucide:activity',
      ][i % 4]"
      :ui="{
        icon: 'text-dimmed',
        // border: 'border-accented'
      }"
    ></USeparator>
  </template>
  <UPageSection>
    <UPageCTA
      variant="soft"
      :title="t('These are (some of) the tools I can bring to your projects||Disse er (nogle af) de værktøjer, jeg kan bruge i jeres projekter')"
      :links="[
        // {
        //   label: t('See more of my projects||Se flere af mine projekter'),
        //   trailingIcon: 'lucide:arrow-right'
        // },
        // {
        //   label: t('Or get in touch')
        // }
      ]"
      :ui="{
        body: 'flex justify-center'
      }"
    >
      <!-- <UIcon name="lucide:toolbox" class="size-50 stroke-1"></UIcon> -->
      <template #header>
        <h2 class="text-3xl sm:text-4xl text-pretty tracking-tight font-bold text-highlighted text-center">
          <span class="me-2">{{ t('These are||Disse er') }}</span> 
          <!-- <span :data-before="t('some of||nogle af')" class="before:content-[attr(data-before)] before:font-hand"></span>  -->
          <span class="font-hand text-dimmed absolute -translate-y-10 text-lg lg:text-2xl -translate-x-1/2 font-normal rotate-3">{{ t('a few of||nogle af') }}</span>
          <UIcon name="withicons:chevron-down-sketch" class="text-dimmed absolute -translate-y-5 -translate-x-1/2"></UIcon>
          <span class="">{{ t(' the skills I can bring to your projects|| de færdigheder, jeg kan bruge i jeres projekter') }}</span>
        </h2>
      </template>
      <template #links>
        <UButton
          trailing-icon="lucide:arrow-right"
          :label="t('See more of my projects||Se flere af mine projekter')"
          size="xl"
          to="/projects"
        ></UButton>
        <ContactMultiIconButton></ContactMultiIconButton>
      </template>
    </UPageCTA>
  </UPageSection>
  
</template>