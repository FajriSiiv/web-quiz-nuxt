export const useAudio = () => {
    const play = (fileName) => {
        const audio = new Audio(`/sounds/${fileName}`)

        // atur volume
        audio.volume = 0.5

        audio.play().catch(error => {
            console.error("Autoplay diblokir oleh browser:", error)
        })
    }

    return { play }
}