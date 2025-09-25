<template>
  <q-page class="flex flex-center">
    <q-card class="q-pa-xl" style="max-width: 400px; width: 100%">
      <q-card-section class="text-center">
        <div class="text-h6 q-mb-md">Login with Google</div>
        <q-btn
          unelevated
          rounded
          color="white"
          text-color="black"
          class="google-btn q-mt-md"
          @click="loginWithGoogle"
        >
          <q-icon name="google" size="24px" />
          <span>Sign in with Google</span>
        </q-btn>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { useQuasar } from 'quasar'

const $q = useQuasar()

function loginWithGoogle() {
  // Redirect to your backend OAuth endpoint
  // For example: /api/auth/google
  window.location.href = '/api/auth/google'
}
</script>

<style scoped>
.google-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid #dadce0;
  transition: all 0.2s;
}
.google-btn:hover {
  background-color: #f5f5f5;
}
</style>
