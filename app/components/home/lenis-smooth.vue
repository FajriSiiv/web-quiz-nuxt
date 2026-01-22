<script setup lang="ts">
import Lenis from 'lenis'
import { scroll, animate, inView } from 'motion-v'

const container = ref(null)
const cardWrapper = ref(null)
const items = [
    { title: 'Modern Architecture', desc: 'Built with Nuxt 4 for speed.', color: 'bg-indigo-500' },
    { title: 'Smooth Motion', desc: 'Powered by Motion One engine.', color: 'bg-emerald-500' },
    { title: 'Fluid Scrolling', desc: 'Lenis makes it feel premium.', color: 'bg-amber-500' }
]

onMounted(() => {
    // 1. Inisialisasi Lenis (Smooth Scroll)
    // const lenis = new Lenis({
    //     duration: 1.5,
    //     easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    //     smoothWheel: true
    // })

    // function raf(time: number) {
    //     lenis.raf(time)
    //     requestAnimationFrame(raf)
    // }
    // requestAnimationFrame(raf)

    // 2. Scroll Animation (Parallax & Scale)
    // Kita menganimasikan kartu utama saat section di-scroll
    scroll(
        animate(".scrolling-card", {
            rotateX: [0, -15],
            scale: [1, 0.9],
            opacity: [1, 0.8]
        }),
        {
            target: container.value,
            offset: ["start start", "end start"]
        }
    )

    // 3. Stagger In-View untuk teks di bawah
    inView(".stagger-text", (info) => {
        animate(info.target, { opacity: 1, y: 0 }, {
            delay: 0.2,
            duration: 0.8,
            easing: [0.17, 0.67, 0.83, 0.67]
        })
    })
})
</script>

<template>
    <div ref="container" class="relative bg-slate-50">
        <section class="h-[300vh] relative">
            <div class="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">

                <h2 class="absolute text-[20vw] font-black text-gray-200/50 select-none -z-10 whitespace-nowrap">
                    EXPERIENCE
                </h2>

                <div
                    class="scrolling-card w-[80vw] md:w-[60vw] aspect-video bg-white rounded-[2rem] shadow-2xl border border-gray-100 p-8 flex flex-col justify-between perspective-1000">
                    <div class="flex justify-between items-start">
                        <div
                            class="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold italic">
                            N4</div>
                        <div class="text-right">
                            <p class="text-xs font-bold uppercase tracking-widest text-gray-400">Project v4.0</p>
                            <h3 class="text-2xl font-bold">Innovation Space</h3>
                        </div>
                    </div>

                    <div class="bg-gray-50 rounded-xl h-2/3 mt-6 overflow-hidden relative">
                        <div class="absolute inset-0 bg-linear-to-br from-indigo-500/20 to-emerald-500/20"></div>
                        <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000"
                            class="w-full h-full object-cover" alt="abstract" />
                    </div>
                </div>

                <p class="mt-12 text-gray-500 font-medium animate-bounce">Scroll down to explore</p>
            </div>
        </section>

    </div>
</template>

<style scoped>
/* Menambahkan efek 3D */
.perspective-1000 {
    perspective: 1000px;
}
</style>