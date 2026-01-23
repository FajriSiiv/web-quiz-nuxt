<script setup>
const selectCategory = ref(['Teknologi', 'Matematika', 'Sejarah Indonesia', 'Seni Budaya Indonesia'])
const selectedCategory = ref('Teknologi')
const namePerson = ref('')

const quizStore = useQuizStore()
const { play } = useAudio()

onMounted(() => {
    quizStore.resetQuiz()
})

const playGame = () => {
    quizStore.nameQuestioner = namePerson.value
    quizStore.categoryQuestioner = selectedCategory.value
    play('sound-click-answer.wav')
    navigateTo('/question')
}

</script>

<template>
    <div class="bg-slate-900 w-full mx-auto min-h-screen flex justify-center items-center">
        <div class="max-w-sm w-full rounded-md bg-slate-800 h-[500px] text-white p-5 relative">
            <h1 class="text-4xl font-bold mb-5">Quiz App</h1>
            <div class="flex flex-col justify-between w-full">
                <div class="flex flex-col gap-2">
                    <div class="flex flex-col gap-1">
                        <label for="name">Nama</label>
                        <UInput v-model="namePerson" size="md" placeholder="Masukan nama kamu.."
                            trailing-icon="i-lucide-at-sign" />
                    </div>

                    <div class="flex flex-col gap-1">
                        <label for="category">Kategori Soal</label>
                        <USelect v-model="selectedCategory" :items="selectCategory" />
                    </div>
                </div>

                <UButton :disabled="namePerson === '' || selectedCategory === ''" @click="playGame" color="primary"
                    class="absolute bottom-5 right-5">Play the game
                </UButton>
            </div>
        </div>

    </div>
</template>