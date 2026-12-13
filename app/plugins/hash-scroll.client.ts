// app/plugins/hash-scroll.client.ts
export default defineNuxtPlugin(() => {
  const router = useRouter()

  router.beforeEach((to, from) => {
    const html = document.documentElement

    // Enable CSS smooth scroll ONLY for same-page hash links
    if (to.hash && to.path === from.path) {
      html.classList.add('scroll-smooth')
    } else {
      html.classList.remove('scroll-smooth')
    }
  })

  // Remove the class after scrolling finishes so normal page changes stay instant
  router.afterEach((to) => {
    if (to.hash) {
      setTimeout(() => {
        document.documentElement.classList.remove('scroll-smooth')
      }, 1000)
    }
  })
})
