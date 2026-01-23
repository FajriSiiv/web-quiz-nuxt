<script setup>
import { useQuizStore } from '~/stores/quiz'
const quizStore = useQuizStore()

// buat auth sederhana jika kalau nameQuestioner dan categoryQuestioner kosong maka tidak boleh lanjut
if (quizStore.nameQuestioner === '' || quizStore.categoryQuestioner === '') {
    navigateTo('/')
}

const hardResetToHome = () => {
    quizStore.resetQuiz()
    navigateTo('/')
}

</script>

<template>
    <div class="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div v-if="!quizStore.isFinished && quizStore.nameQuestioner !== '' && quizStore.categoryQuestioner !== ''"
            class="w-full min-h-[500px]">
            <CardStack />
        </div>

        <div v-else class="text-white text-center">
            <h2 class="text-4xl font-bold mb-4">Quiz Selesai! 🎉</h2>
            <h2 class="text-2xl font-bold">{{ quizStore.nameQuestioner }}</h2>
            <h2 class="text-2xl font-bold">{{ quizStore.categoryQuestioner }}</h2>
            <p class="text-xl">Skor Anda: {{ quizStore.score }}</p>
            <button @click="hardResetToHome" class="mt-6 px-8 py-3 bg-blue-600 rounded-full font-bold">
                Main Lagi
            </button>
        </div>
    </div>
</template>