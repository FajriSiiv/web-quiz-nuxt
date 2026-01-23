<script setup>
const quizStore = useQuizStore()
const route = useRoute()

const seoTitle = computed(() => {
  return quizStore.categoryQuestioner || 'Uji Kemampuan Anda'
})

const seoDescription = computed(() => {
  return `Ikuti kuis ${seoTitle.value} dan lihat sejauh mana pemahaman Anda. Tantang diri Anda sekarang!`
})

useSeoMeta({
  title: seoTitle,
  titleTemplate: '%s - Quiz Platform',
  description: seoDescription,
  ogTitle: () => `${seoTitle.value} - Quiz Online`,
  ogDescription: seoDescription,
  // ogUrl: `https://localhost:3000${route.fullPath}`,
  ogType: 'website',
  ogImage: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=1200',
  twitterCard: 'summary_large_image',
  twitterTitle: seoTitle,
  twitterDescription: seoDescription,
})
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>

</template>
