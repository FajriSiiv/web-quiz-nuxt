<script setup>
import Lenis from 'lenis'
import { scroll, animate } from 'motion-v'

const sectionContainer = ref(null)
const marqueeInner = ref(null)

onMounted(() => {
    // 1. LENIS (Wajib Aktif untuk Smoothness)
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    function raf(time) {
        lenis.raf(time)
        requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // 2. HORIZONTAL SCROLL (Perbaikan Selector)
    // Pastikan marqueeInner.value tidak null
    if (marqueeInner.value) {
        scroll(
            animate(marqueeInner.value, {
                // Kita geser sejauh -50% (karena kita menduplikasi teks di template)
                transform: ["translateX(0%)", "translateX(-10%)"]
            }),
            {
                target: sectionContainer.value,
                offset: ["start start", "end end"] // Mulai saat top section di top screen
            }
        )
    }

    // scroll(
    //     animate(".skew-element", {
    //         // Saat scroll baru mulai, miring -10 derajat
    //         // Saat di tengah, tegak (0)
    //         // Saat di akhir, miring 10 derajat
    //         skewX: [-20, 0, 20]
    //     }),
    //     {
    //         target: sectionContainer.value,
    //         offset: ["start end", "end start"]
    //     }
    // )

    // 3. SKEW EFFECT
    lenis.on('scroll', ({ velocity }) => {
        const skewAmount = Math.min(Math.max(velocity, -15), 15)
        // Gunakan selector class untuk semua teks
        animate(".skew-element", {
            skewX: -skewAmount * 1.5
        }, {
            duration: 0.4,
            easing: [0.23, 1, 0.32, 1]
        })
    })
})
</script>

<template>
    <div ref="sectionContainer" class="relative h-[400vh] bg-white">

        <div class="sticky top-0 h-screen flex items-center overflow-hidden">

            <div ref="marqueeInner" class="flex whitespace-nowrap will-change-transform">
                <div v-for="n in 4" :key="n" class="flex items-center">
                    <h2
                        class="skew-element text-[15vw] font-black uppercase tracking-tighter leading-none px-10 text-gray-900 italic">
                        Precision Code •
                    </h2>
                    <h2
                        class="skew-element text-[15vw] font-black uppercase tracking-tighter leading-none px-10 text-indigo-600 italic">
                        Nuxt 4 •
                    </h2>
                </div>
            </div>

        </div>
    </div>

    <section class="h-screen bg-gray-900 flex items-center justify-center">
        <h2 class="text-white text-3xl">Footer / Next Content</h2>
    </section>
</template>

<style scoped>
.skew-element {
    display: inline-block;
}
</style>