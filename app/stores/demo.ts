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
          description: t("An idea catalogue was used to categorize, combine, and evaluate ideas.||Et idékatalog blev brugt til at kategorisere, kombinere, og evaluere idéer."),
          icon: 'lucide:table-2'
        },
        {
          description: t("The selected idea included and simplified multiple musical concepts.||Den udvalgte idé inkluderede og simplificerede samtlige musikkoncepter."),
          icon: 'lucide:music',
        },
      ],
    },
    {
      title: t('CAD'),
      icon: 'lucide:file-box',
      description: "Through 3D modeling and dimensioning in CAD software, the concept went from the abstract to the concrete.||Gennem 3D-modellering og dimensionering førtes konceptet fra det abstrakte til det konkrete.",
      path: "cad",
      features: [
        {
          icon: 'lucide:pencil-ruler',
          description: t("One primary constrained sketch was used to determine the exact layout and positioning of components in the interface.||Én primær bundet sketch blev brugt til at bestemme det præcise layout og positionering af komponenterne i brugerfladen."),
        },
        {
          icon: 'lucide:layer-arrow-up',
          description: t("This is the foundation for materialization, whether through product rendering, physical prototyping, or manufacturing.||Det er et springbræt for virkeliggørelse via produktrendering, fysisk prototyping eller produktion."),
        },
        {
          icon: 'thesvg:fusion',
          description: t("The modeling was done in Autodesk Fusion, but I have experience with Inventor and SolidWorks as well.||Modellen blev designet i Autodesk Fusion, men jeg har også erfaring i Inventor og SolidWorks."),
        }
      ],
    },
    {
      title: 'Vector Graphics||Vektorgrafik',
      icon: 'lucide:vector-polygon',
      description: "The concept requires graphical elements to be applied to the user interface in the product render.||Konceptet kræver grafiske elementer, der påføres brugerfladen i produktrenderingen.",
      path: "vector-graphics",
      features: [
        {
          icon: 'lucide:file-axis-3d',
          description: t("A sketch from CAD was exported as a DXF file and used as the basis for the graphics.||En sketch fra CAD blev eksporteret som en DXF-fil og brugt som grundlag for grafikken."),
        },
        {
          icon: 'lucide:pen-tool',
          description: t("The icons and other elements were designed as scalable vector graphics and exported as high-resolution PNG files.||Ikonerne og andre elementer blev designet som skalerbar vektorgrafik og eksporteret som PNG-filer i høj opløsning."),
        },
        {
          icon: 'custom:affinity2',
          description: t("The graphics were designed in Affinity, with skills accrued from experience with Adobe Illustrator.||Grafikken blev designet i Affinity med færdigheder, jeg har fået fra erfaring med Adobe Illustrator."),
        },
      ],
    },
    {
      title: '3D Rendering||3D-rendering',
      icon: 'lucide:scan-box',
      description: "The concept was rendered with realistic materials and lighting, to visualize how the product would look in real life.||Konceptet blev renderet med realistiske materialer og lys, for at vise hvordan produktet ville se ud i virkeligheden.",
      path: "rendering",
      features: [
        {
          icon: 'lucide:file-axis-3d',
          description: t("The CAD model was imported as one OBJ file but as multiple objects for separate components to be given different materials.||CAD-modellen blev importeret som én OBJ-fil men som separate objekter, der hver fik forskellige materialer."),
        },
        {
          icon: 'lucide:spline-pointer',
          description: t("The vector graphics were imported as one aggregate PNG file and overlaid on various materials to stylize the interface.||Vektorgrafikken blev importeret som en samlet PNG-fil og pålagt diverse materialer for at stilisere brugerfladen."),
        },
        {
          icon: 'lucide:sliders-horizontal',
          description: t("The visualization was set up to quickly and automatically be customized with the appropriate UI configurations, display material, and LED states and colors for different points in the product's use.||Visualiseringen blev sat op til hurtigt og automatisk blive ændret med de rette brugerfladekonfigurationer, display-materiale og LED stadier og farver til forskellige punkter under produktets brug."),
        },
        {
          icon: 'file-icons:blender',
          description: t("The open source 3D rendering software Blender was used for this visualization.||Blender, der er et open-source program til 3D rendering, blev brugt til visualiseringen."),
        },
      ],
    },
    {
      title: 'Video Demonstration||Videodemo',
      icon: 'lucide:image-play',
      description: "A video demonstration of the concept and its use was produced by rendering and editing together frames from the product visualization.||En videodemonstration af konceptet og dets brug blev produceret ved at rendere og redigere frames fra produktrenderingen.",
      path: "video",
      features: [
        {
          icon: 'lucide:film',
          description: t("To minimize render time to the bare essentials, different rendered images were composited together to produce the right combined frames.||For at minimere renderingstiden og skære ind til benet blev forskellige renderede billeder klippet sammen for at skabe de rette kombinerede frames."),
        },
        {
          icon: 'thesvg:davinci-resolve',
          description: t("The free version of DaVinci Resolve, the video editing software, was used to edit this demonstration.||Den gratis udgave af videoredigeringsprogrammet DaVinci Resolve blev brugt til at redigere denne demo."),
        },
        {
          icon: 'lucide:sixteenth-notes',
          description: t("The music and sound was produced using dedicated music production software (Reason).||Musikken og lyden blev produceret ved brug af dedikeret software til musikproduktion (Reason)."),
        },
      ],
    },
    // {
    //   title: 'Manual Layout||Manual-layout',
    //   icon: 'lucide:file-question-mark',
    //   path: "manual",
    // },
    // {
    //   title: 'Physical Prototyping||Fysisk prototyping',
    //   icon: 'lucide:printer-3d',
    //   path: "physical-prototyping",
    // },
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