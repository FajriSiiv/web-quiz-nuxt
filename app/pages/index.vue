<script setup>
import { useQuizStore } from '~/stores/quiz'
const quizStore = useQuizStore()
</script>

<template>
    <div class="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div v-if="!quizStore.isFinished" class="w-full min-h-[500px]">
            <CardStack />
        </div>

        <div v-else class="text-white text-center">
            <h1 class="text-4xl font-bold mb-4">Quiz Selesai! 🎉</h1>
            <p class="text-xl">Skor Anda: {{ quizStore.score }}</p>
            <button @click="quizStore.resetQuiz" class="mt-6 px-8 py-3 bg-blue-600 rounded-full font-bold">
                Main Lagi
            </button>
        </div>
    </div>
</template>