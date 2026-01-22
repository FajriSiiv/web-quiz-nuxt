<script setup>
import { useQuizStore } from '~/stores/quiz'
const quizStore = useQuizStore()

defineProps({
    question: Object,
    isTopCard: Boolean,// Kita gunakan ini untuk mengontrol interaksi
    questionNumber: Number
})

defineEmits(['select-answer'])

const hoveredOption = ref(null)

const getOptionLabel = (index) => {
    return String.fromCharCode(65 + index)
}

</script>

<template>
    <div class="w-full h-full flex flex-col justify-between transition-all duration-[1.2s] text-white rounded-lg overflow-hidden border-2 border-white"
        :class="[
            isTopCard ? 'bg-[#1e2b4a] opacity-100' : 'bg-gray-100 opacity-100 translate-x-5 -skew-x-5'
        ]">
        <div class="mb-5 bg-white p-4 text-[#1e2b4a] max-h-[200px] overflow-y-auto custom-scrollbar">
            <span class="font-semibold text-sm">Soal No. {{ questionNumber }}</span>
            <h2 class="font-bold leading-tight transition-all duration-300 wrap-break-word" :class="{
                'text-2xl': question.question.length <= 50,
                'text-xl': question.question.length > 50 && question.question.length <= 100,
                'text-lg': question.question.length > 100
            }">
                {{ question.question }}
            </h2>
        </div>
        <div class="space-y-3 p-4">
            <button v-for="(option, index) in question.options" :key="option" @mouseenter="hoveredOption = option"
                @mouseleave="hoveredOption = null"
                @click="!isTopCard || quizStore.isAnimating ? null : $emit('select-answer', option);"
                class="w-full pr-3 text-left rounded-md bg-gray-100 flex justify-between items-center group relative overflow-hidden transition-all duration-200 text-[#1e2b4a] disabled:cursor-not-allowed"
                :class="{ 'hover:text-emerald-500 hover:bg-emerald-50': isTopCard }"
                :disabled="!isTopCard || quizStore.isAnimating">
                <div class="flex items-center gap-2 min-w-0 flex-1">
                    <span
                        class="relative z-10 px-5 self-stretch flex items-center bg-gray-300 text-[#1e2b4a] font-bold shrink-0">
                        {{ getOptionLabel(index) }}
                    </span>
                    <span class="relative z-10 py-2 wrap-break-word whitespace-normal text-left h-full">
                        {{ option }}
                    </span>
                </div>
                <div class="w-6 h-6 flex items-center justify-center">
                    <Motion v-if="isTopCard && hoveredOption === option" :initial="{ opacity: 0, scale: 0.8, x: -10 }"
                        :animate="{ opacity: 1, scale: 1, x: 0 }" :exit="{ opacity: 0, scale: 0.8, x: 5 }" :transition="{
                            duration: 0.3,
                            easing: [0.34, 1.56, 0.64, 1] /* Efek bouncy spring */
                        }">
                        <UIcon name="material-symbols:arrow-forward-rounded" class="w-6 h-6 text-emerald-500 -mb-1.5" />
                    </Motion>
                </div>
            </button>
        </div>
    </div>


</template>