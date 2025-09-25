<template>
  <q-page class="flex flex-center bg-dark">
    <q-card
      class="q-pa-lg text-center shadow-2xl"
      style="max-width: 285px; min-height: 300px; border-radius: 16px; background: #2d2d2d"
    >
      <!-- Greeting Text -->
      <div class="text-body1 text-white q-mb-lg">
        Welcome, {{ formStore.formData.firstName }} 👋 <br />
        I’m your AI wingman, here to learn about you and help find your perfect match. <br />
        Relax, be yourself — let’s have fun!
      </div>

      <!-- Avatar -->
      <div class="q-mb-lg flex flex-center">
        <q-avatar size="80px">
          <img src="src\assets\Ai Avatar.svg" alt="avatar" />
        </q-avatar>
      </div>

      <!-- Button -->
      <q-btn
        label="Let's Jump"
        color="black"
        text-color="white"
        unelevated
        rounded
        class="full-width"
        style="height: 45px; font-weight: 600; border-radius: 12px"
        @click="router.push('/AiChat')"
      />
    </q-card>
  </q-page>
</template>

<script setup>
import { useFormStore } from 'src/stores/formStore'
import { useRouter } from 'vue-router'

const router = useRouter()
const formStore = useFormStore()
</script>
