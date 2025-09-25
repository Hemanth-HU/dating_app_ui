<template>
  <q-layout view="lHh Lpr lFf" class="screen-gradient text-white frame-container">
    <!-- Top Toolbar -->
    <q-header elevated class="header-gradient">
      <q-toolbar class="flex justify-between items-center q-px-md">
        <q-btn round dense unelevated @click="goBack" class="icon-bg">
          <img src="../assets/Vector.svg" alt="back" style="width: 18px; height: 18px" />
        </q-btn>

        <div class="row items-center q-gutter-sm">
          <q-btn round dense unelevated class="icon-bg" icon="favorite" />
          <q-avatar size="32px">
            <img src="/src/assets/Ai Avatar.svg" alt="profile" />
          </q-avatar>
        </div>
      </q-toolbar>
    </q-header>

    <!-- Scrollable Page Content -->
    <q-page-container class="screen-gradient">
      <q-page class="q-pa-md page-gradient">
        <div class="swipe-container">
          <transition :name="transitionName" mode="out-in">
            <div
              v-if="currentProfile"
              :key="currentProfile.name"
              class="swipe-card"
              ref="card"
              @touchstart="startSwipe"
              @touchmove="onSwipe"
              @touchend="endSwipe"
              :style="{
                transform: `translateX(${offsetX}px) rotate(${offsetX / 15}deg)`,
                transition: isReleasing ? 'transform 0.3s ease-out' : 'none',
              }"
            >
              <!-- Profile Info -->
              <div class="text-h6 text-bold q-mb-sm">
                {{ currentProfile.name }}, {{ currentProfile.age }}
              </div>

              <div class="q-mb-md">
                <div class="row items-center q-gutter-sm q-mb-xs text-grey-2">
                  <q-icon name="school" size="18px" />
                  <span>{{ currentProfile.education }}</span>
                </div>
                <div class="row items-center q-gutter-sm text-grey-2">
                  <q-icon name="place" size="18px" />
                  <span>{{ currentProfile.location }}</span>
                </div>
              </div>

              <!-- Wingman Summary -->
              <q-card class="card-style q-mb-md custom-card">
                <q-card-section>
                  <div class="text-subtitle1 text-bold text-#26073D q-mb-sm">Wingman summary</div>
                  <p class="text-body2 text-dark">
                    {{ currentProfile.publicSummary }}
                  </p>
                </q-card-section>

                <q-card-actions align="right" class="q-pa-sm">
                  <q-btn outline color="black" class="see-photos-btn">
                    <q-icon name="photo_library" size="18px" class="q-mr-sm" />
                    See her photos
                  </q-btn>
                </q-card-actions>
              </q-card>

              <!-- Why I am here -->
              <q-card class="card-style q-mb-md">
                <q-card-section>
                  <div class="text-subtitle1 text-bold text-#26073D q-mb-sm">Why I am here</div>
                  <div class="row q-gutter-sm">
                    <q-chip
                      v-for="(reason, i) in currentProfile.lookingFor"
                      :key="i"
                      class="chip-dark"
                    >
                      {{ reason }}
                    </q-chip>
                  </div>
                </q-card-section>
              </q-card>

              <!-- About Me -->
              <q-card class="card-style q-mb-md">
                <q-card-section>
                  <div class="text-subtitle1 text-bold text-#26073D q-mb-sm">About Me</div>
                  <div class="row q-gutter-sm">
                    <q-chip class="chip-dark">{{ currentProfile.height }}cm</q-chip>
                    <q-chip class="chip-dark">{{ currentProfile.sign }}</q-chip>
                  </div>
                </q-card-section>
              </q-card>

              <!-- Languages -->
              <q-card class="card-style q-mb-lg">
                <q-card-section>
                  <div class="text-subtitle1 text-bold text-#26073D q-mb-sm">Languages</div>
                  <div class="row q-gutter-sm">
                    <q-chip
                      v-for="(lang, i) in currentProfile.languages"
                      :key="i"
                      class="chip-dark"
                    >
                      {{ lang }}
                    </q-chip>
                  </div>
                </q-card-section>
              </q-card>
            </div>

            <div v-else key="no-profile" class="text-center text-h6 q-mt-xl">
              No more profiles available
            </div>
          </transition>
        </div>
      </q-page>
    </q-page-container>

    <!-- Sticky Skip / Like -->
    <div class="action-bar row justify-around q-mt-md">
      <q-btn round unelevated class="action-btn">
        <q-avatar size="32px">
          <img src="/src/assets//hugeicons_ai-idea.svg" alt="Svg not Found" />
        </q-avatar>
      </q-btn>

      <!-- Skip Button -->
      <q-btn unelevated class="action-btn" @click="skipProfile">
        <q-icon name="close" size="28px" color="cream" />
      </q-btn>

      <!-- Like Button -->
      <q-btn unelevated class="action-btn" @click="likeProfile">
        <q-icon name="favorite" size="28px" color="red" />
      </q-btn>

      <q-btn unelevated class="action-btn">
        <q-avatar size="25px">
          <img src="src/assets/chat.svg" alt="chat" />
        </q-avatar>
      </q-btn>
    </div>

    <!-- Bottom Navigation -->
    <q-footer class="bg-white text-dark shadow-2">
      <q-tabs dense align="justify" indicator-color="purple" active-color="purple">
        <q-tab name="explore" icon="home" label="Explore" />
        <q-tab name="adviser" icon="psychology" label="Adviser" />
        <q-tab name="events" icon="event" label="Events" />
        <q-tab name="chats" icon="chat" label="Chats" />
      </q-tabs>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const profiles = ref([])
const currentIndex = ref(0)
const transitionName = ref('') // not needed much now, but kept
const offsetX = ref(0)
const startX = ref(0)
const isReleasing = ref(false)

const currentProfile = computed(() => profiles.value[currentIndex.value] || null)

onMounted(() => {
  const stored = localStorage.getItem('matches')
  if (stored) {
    profiles.value = JSON.parse(stored)
  }
})

const nextProfile = () => {
  if (currentIndex.value < profiles.value.length - 1) {
    currentIndex.value++
    offsetX.value = 0
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    currentIndex.value = profiles.value.length
  }
}

const skipProfile = () => {
  isReleasing.value = true
  offsetX.value = -500
  setTimeout(nextProfile, 300)
}

const likeProfile = () => {
  isReleasing.value = true
  offsetX.value = 500
  setTimeout(nextProfile, 300)
}

const startSwipe = (e) => {
  isReleasing.value = false
  startX.value = e.touches[0].clientX
}

const onSwipe = (e) => {
  offsetX.value = e.touches[0].clientX - startX.value
}

const endSwipe = () => {
  isReleasing.value = true
  if (offsetX.value > 120) {
    likeProfile()
  } else if (offsetX.value < -120) {
    skipProfile()
  } else {
    offsetX.value = 0
  }
}

const goBack = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
    offsetX.value = 0
  }
}
</script>

<style scoped>
/* Responsive frame container */
.frame-container {
  width: 100%;
  min-height: 100vh;
  max-width: 100%;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .frame-container {
    max-width: 420px;
    border-radius: 16px;
    overflow: hidden;
  }
}

.header-gradient {
  background: #55118a;
}

.action-btn {
  width: 50px;
  height: 50px;
  background-color: #000;
  border-radius: 20px;
}

.custom-card {
  border-radius: 16px;
  overflow: hidden;
}

.see-photos-btn {
  border: 1.5px solid black !important;
  border-radius: 50px;
  text-transform: none;
  padding: 6px 16px;
  font-weight: 500;
}

.screen-gradient {
  background: linear-gradient(180deg, #55118a, #160424);
}

.page-gradient {
  background: transparent;
}

.card-style {
  border-radius: 16px;
  background: #fff;
  color: #000;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
  padding: 4px;
}

.chip-dark {
  background: #f3f3f3;
  color: #000;
  font-size: 13px;
  padding: 4px 12px;
  border-radius: 12px;
}

.action-bar {
  position: sticky;
  bottom: 56px;
  padding: 12px;
  display: flex;
  justify-content: center;
  gap: 25px;
  z-index: 10;
}

.icon-bg {
  background-color: black;
  border-radius: 12px;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.text-purple {
  color: #8e24aa;
}

/* Swipe container & card */
.swipe-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.swipe-card {
  width: 100%;
  will-change: transform;
}
</style>
