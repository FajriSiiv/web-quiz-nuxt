<script setup>
import { useQuizStore } from '~/stores/quiz'
import { useAudio } from '~/composables/useAudio'
const quizStore = useQuizStore()
const { play } = useAudio()

const filteredQuestions = computed(() => {
    return quizStore.questions.filter((q) => q.category === quizStore.categoryQuestioner)
})
const quizWithCategoryCurrentIndex = computed(() => {
    const remaining = quizStore.totalQuestions - quizStore.questionsAnswered
    const limit = Math.min(3, remaining)

    return filteredQuestions.value.slice(quizStore.currentIndex, quizStore.currentIndex + limit)
})



const getStackStyle = (index) => {
    return {
        transform: `translateY(${index * 20}px) scale(${1 - index * 0.08})`,
        zIndex: 10 - index,
        pointerEvents: index === 0 ? 'auto' : 'none',
    }
}

const onAnswer = (option) => {
    const isCorrect = option === quizWithCategoryCurrentIndex.value[0].correctAnswer
    // beri sedikit delay agar user bisa melihat feedback (opsional nanti)
    play('sound-click-answer.wav')
    quizStore.answerQuestion(isCorrect)
}

// menghitung nomor soal yang sedang ditampilkan
const questionInNumber = computed(() => {
    return (quizStore.currentIndex ?? 0) + 1
})

</script>

<template>
    <div class="relative w-full max-w-sm mx-auto h-[500px]">
        <TransitionGroup :name="quizStore.questionsAnswered >= quizStore.totalQuestions ? 'fade' : 'stack'">
            <div v-for="(q, index) in quizWithCategoryCurrentIndex" :key="q.id"
                class="absolute inset-0 transition-all duration-[2s]" :style="getStackStyle(index)">
                <QuestCard :question="q" :is-top-card="index === 0" @select-answer="onAnswer"
                    :question-number="questionInNumber" />
            </div>
        </TransitionGroup>
    </div>
</template>

<style scoped>
/* Animasi khusus untuk kartu terakhir agar langsung menghilang */
.fade-leave-active {
    transition: all 0.5s ease-in;
    z-index: 20 !important;
}

.fade-leave-to {
    opacity: 0;
    transform: scale(0.9) translateY(-30px);
}

.stack-leave-to {
    opacity: 1 !important;
    animation: exit-and-back 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    z-index: 0 !important;
}

@keyframes exit-and-back {
    0% {
        transform: translateX(0) skew(0deg);
        opacity: 1;
    }

    50% {
        /* Kartu keluar ke kiri dan miring */
        transform: skew(5deg) translateX(-100%);
        opacity: 0.8;
    }

    80% {
        /* Kartu "mendarat" di posisi belakang (tengah bawah) */
        transform: translateX(0) translateY(10px) skew(2.5deg) scale(0.95);
        opacity: 0.5;
    }

    100% {
        /* Kartu "mendarat" di posisi belakang (tengah bawah) */
        transform: translateX(0) translateY(0px) skew(0deg) scale(0.85);
        opacity: 0;
    }
}

/* Kartu yang naik ke depan tetap menggunakan transisi smooth */
.stack-move {
    transition: all 5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Kartu baru yang muncul di paling belakang (jika ada) */
.stack-enter-from {
    opacity: 0;
    transform: translateY(60px) scale(0.6);
}
</style>