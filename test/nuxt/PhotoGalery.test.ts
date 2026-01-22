import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeEach } from 'vitest'
import PhotoGalery from '~/components/home/PhotoGalery.vue'

describe('PhotoGalery Modal Logic', () => {
  // Karena menggunakan Teleport ke 'body', kita perlu menyiapkan targetnya
  beforeEach(() => {
    const el = document.createElement('div')
    el.id = 'body' // atau sesuaikan jika Teleport Anda ke element spesifik
    document.body.appendChild(el)
  })

  it('harus membuka modal saat gambar project diklik', async () => {
    const wrapper = mount(PhotoGalery, {
      global: {
        stubs: {
          NuxtLink: true, // Stub NuxtLink agar tidak error saat test
          Teleport: true  // Kita bisa stub teleport agar kontennya muncul di dalam wrapper test
        }
      }
    })

    // 1. Pastikan modal awalnya tidak ada
    expect(wrapper.find('.fixed.inset-0').exists()).toBe(false)

    // 2. Simulasi klik pada item project pertama
    const firstProject = wrapper.find('.group.cursor-pointer')
    await firstProject.trigger('click')

    // 3. Cek apakah modal muncul
    // Note: Karena kita stub Teleport, modal akan ada di dalam wrapper
    expect(wrapper.find('.fixed.inset-0').exists()).toBe(true)

    // 4. Pastikan data yang ditampilkan benar (Contoh: "The Glass House")
    const modalTitle = wrapper.find('h4')
    expect(modalTitle.text()).toContain('The Glass House')
  })

  it('harus menutup modal saat tombol close diklik', async () => {
    const wrapper = mount(PhotoGalery, {
      global: {
        stubs: { NuxtLink: true, Teleport: true }
      }
    })

    // Buka modal dulu
    await wrapper.find('.group.cursor-pointer').trigger('click')
    expect(wrapper.find('.fixed.inset-0').exists()).toBe(true)

    // Klik tombol close
    const closeButton = wrapper.find('button.absolute.top-10')
    await closeButton.trigger('click')

    // Pastikan modal hilang
    expect(wrapper.find('.fixed.inset-0').exists()).toBe(false)
  })
})