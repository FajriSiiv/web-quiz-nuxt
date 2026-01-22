<script setup lang="ts">
import { VueLenis, useLenis } from 'lenis/vue'

const lenisOptions = {
    // lenis options (optional)
}

const lenis = useLenis((lenis) => {
    // called every scroll
    // console.log(lenis)
})


watch(
    lenis,
    (lenis) => {
        // lenis instance
        // console.log(lenis)
    },
    { immediate: true }
)

</script>

<template>
    <VueLenis root :options="lenisOptions" />
    <div class="">
        <slot />
    </div>
</template>