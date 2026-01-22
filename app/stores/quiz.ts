import { defineStore } from 'pinia'

export const useQuizStore = defineStore('quiz', {
  state: () => ({
    questions: [
      {
        id: 'q1',
        category: 'Frontend',
        question: 'Framework apa yang sedang kita gunakan?',
        options: ['React', 'Nuxt', 'Angular', 'Svelte'],
        correctAnswer: 'Nuxt'
      },
      {
        id: 'q2',
        category: 'Styling',
        question: 'Apa utility-first CSS framework yang kita pakai?',
        options: ['Bootstrap', 'Sass', 'Tailwind', 'Bulma'],
        correctAnswer: 'Tailwind'
      },
      {
        id: 'q3',
        category: 'State',
        question: 'State management apa yang kita gunakan?',
        options: ['Vuex', 'Pinia', 'Redux', 'MobX'],
        correctAnswer: 'Pinia'
      },
       {
        id: 'q4',
        category: 'Styling',
        question: 'Apa utility-first CSS framework yang kita pakai?',
        options: ['Bootstrap', 'Sass', 'Tailwind', 'Bulma'],
        correctAnswer: 'Tailwind'
      },
      {
        id: 'q5',
        category: 'State',
        question: 'State management apa yang kita gunakan?',
        options: ['Vuex', 'Pinia', 'Redux', 'MobX'],
        correctAnswer: 'Pinia'
      }
    ] as any[], // Masukkan data JSON dari brief di sini
    currentIndex: 0,
   questionsAnswered: 0, // Tambahkan ini untuk track progress asli
    score: 0,
    isFinished: false,
    isAnimating: false,
    totalQuestions: 5,
  }),
  getters: {
    // Mengambil max 3 pertanyaan dan Dibatasi oleh sisa soal agar tidak ada bayangan card di akhir quiz
    currentStack: (state) => {
      const remaining = state.totalQuestions - state.questionsAnswered
      const limit = Math.min(3, remaining)
      return state.questions.slice(state.currentIndex, state.currentIndex + limit)
    }
  },
  actions: {
   answerQuestion(isCorrect: boolean) {
      if (this.isAnimating || this.isFinished) return
      this.isAnimating = true

      if (isCorrect) this.score += 10
      
      // Tambah hitungan soal yang sudah dijawab
      this.questionsAnswered++

      // Cek apakah sudah menjawab sebanyak jumlah soal asli
      if (this.questionsAnswered >= this.totalQuestions) {
        // Beri delay sedikit agar animasi kartu terakhir selesai dulu
        setTimeout(() => {
          this.isFinished = true
        }, 500) 
      }

      // Logika Re-stack tetap berjalan untuk visual
      const answeredCard = this.questions[this.currentIndex]
      this.questions.push(answeredCard)
      this.currentIndex++

      setTimeout(() => {
        this.isAnimating = false
      }, 2000)
    },
    resetQuiz() {
     this.currentIndex = 0
      this.questionsAnswered = 0 // Reset hitungan
      this.score = 0
      this.isFinished = false
    }
  }
})