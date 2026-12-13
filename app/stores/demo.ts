import type { PageFeatureProps } from "@nuxt/ui"

export const useDemoStore = defineStore('demoStore', () => {
  const langStore = useLanguageStore()
  const { t } = langStore
  const sections = computed((): {
    icon: string,
    title: string,
    description?: string,
    path: string,
    thumbnail?: string,
    features?: PageFeatureProps[]
  }[] => [
    {
      icon: 'lucide:notebook-pen',
      title: 'Ideation||Idégenerering',
      description: "Bringing this concept to life started with defining a solid base of ideas, generated and developed through creative techniques.||At føre dette koncept ud i livet startede med et solidt grundlag af idéer, der blev genereret og udviklet gennem kreativ teknik.",
      path: "ideation",
      thumbnail: "sketch1.svg",
      features: [
        {
          description: t("An ideation session resulted in many similar ideas.||En idégenererings-session mundede ud i mange lignende idéer."),
          icon: 'lucide:lightbulb',
        },
        {
          description: t("The ideas were sketched and iterated on on paper and digitally.||Idéerne blev skitseret i iterationer på papir og digitalt."),
          icon: 'lucide:pencil',
        },
        {
          description: t("This one included and simplified multiple musical concepts.||Denne inkluderede og simplificerede samtlige musikkoncepter."),
          icon: 'lucide:music',
        },
      ],
    },
    {
      title: t('CAD'),
      icon: 'lucide:file-box',
      description: "Through 3D modeling and dimensioning in CAD software, the concept went from the abstract to the concrete. This is the foundation for materialization, whether through product rendering, physical prototyping, or manufacturing.||Gennem 3D-modellering og dimensionering førtes konceptet fra det abstrakte til det konkrete. Det er et springbræt for virkeliggørelse via produktrendering, fysisk prototyping eller produktion.",
      path: "cad",
    },
    {
      title: 'Vector Graphics||Vektorgrafik',
      icon: 'lucide:vector-polygon',
      description: "The concept requires graphical elements to be applied to the user interface. These elements are designed as scalable vector graphics using sketches exported from CAD.||Konceptet kræver grafiske elementer, der påføres brugerfladen. Disse elementer er designet som skalerbar vektorgrafik ved brug af sketches eksporteret fra CAD.",
      path: "vector-graphics",
    },
    {
      title: '3D Rendering||3D-rendering',
      icon: 'lucide:scan-box',
      description: "Using Blender, the concept was rendered with realistic materials and lighting. The CAD files vector graphics were imported and edited, set up to quickly and automatically be customized with the appropriate UI configurations, display material, and LED states and colors for different points in the product's use.||Ved brug af Blender blev konceptet renderet med realistiske materialer og lys. CAD-filerne og vektorgrafikken blev importeret og redigeret, samt sat op til hurtigt og automatisk blive ændret med de rette brugerfladekonfigurationer, display-materiale og LED stadier og farver til forskellige punkter under produktets brug.",
      path: "rendering",
    },
    {
      title: 'Video Demonstration||Videodemo',
      icon: 'lucide:image-play',
      description: "Using Blender to render different product states and DaVinci Resolve to edit it all together, a video demonstration of the concept was produced. To minimize render time to the bare essentials, different rendered images were composited together to produce the right combined frames. The music and sound was produced using dedicated music production software (Reason).||En videodemonstration af konceptet blev produceret ved brug af Blender til at rendere forskellige stadier af produktet og DaVinci Resolve til at redigere det hele sammen. For at minimere renderingstiden og skære ind til benet blev forskellige renderede billeder klippet sammen for at skabe de rette kombinerede frames. Musikken og lyden blev produceret ved brug af dedikeret software til musikproduktion (Reason).",
      path: "video",
    },
    {
      title: 'Manual Layout||Manual-layout',
      icon: 'lucide:file-question-mark',
      path: "manual",
    },
    {
      title: 'Physical Prototyping||Fysisk prototyping',
      icon: 'lucide:printer-3d',
      path: "physical-prototyping",
    },
  ])
  // const compSections = computed(() => sections.map(i => ({
  //   ...i,
  //   features: i.features?.map(j => ({
  //     ...j,
  //     description: langStore.t(j.description)
  //   }))
  // })))
  return {
    sections,
  }
})