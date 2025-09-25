<template>
  <q-page class="q-pa-md flex flex-center column" style="background: #fdf3e6">
    <!-- Title -->
    <div class="text-h5 text-bold q-mb-sm self-start">Add more photos</div>
    <div class="text-body2 text-grey-7 q-mb-lg self-start" style="max-width: 300px">
      Profile with more photos have better chance to finding a dater
    </div>

    <!-- 2x2 Grid -->
    <div class="row q-col-gutter-md justify-center" style="max-width: 360px">
      <div v-for="(photo, index) in photos" :key="index" class="col-6">
        <q-card flat bordered class="photo-placeholder flex flex-center cursor-pointer column">
          <!-- If photo exists -->
          <div v-if="photo" class="relative-position full-width full-height">
            <q-img
              :src="photo"
              class="full-width full-height"
              style="object-fit: cover; border-radius: 12px"
            />

            <!-- Remove Icon -->
            <q-btn
              flat
              round
              dense
              icon="close"
              size="sm"
              color="white"
              class="absolute-top-right bg-black"
              @click.stop="removePhoto(index)"
            />
          </div>

          <!-- If no photo -->
          <div v-else class="flex flex-center column" @click="selectPhoto(index)">
            <img :src="AddPhotoIcon" alt="Add Photo" width="40" height="40" />
            <div class="text-caption text-grey-6 q-mt-sm">Add Photo</div>
          </div>
        </q-card>
      </div>
    </div>

    <!-- Bottom Action Button -->
    <q-footer class="bg-cream text-dark q-pb-md q-pt-xs q-px-md fixed-bottom">
      <q-btn
        color="black"
        text-color="white"
        class="full-width q-pa-md"
        rounded
        @click="photoDialog = true"
      >
        Add Photos
      </q-btn>
    </q-footer>

    <!-- Photo Options Dialog -->
    <q-dialog v-model="photoDialog">
      <q-card style="min-width: 200px">
        <q-card-section class="text-center">
          <div class="text-h6 q-mb-md">Choose Photo</div>
          <q-btn unelevated color="black" class="full-width q-mb-sm" @click="openCamera">
            Take Photo
          </q-btn>
          <q-btn unelevated color="black" class="full-width" @click="openGallery">
            Upload from Gallery
          </q-btn>
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- Hidden file input -->
    <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="handleFile" />
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import AddPhotoIcon from '../assets/Add picture.svg'

const photos = ref([null, null, null, null])
const selectedIndex = ref(null)
const fileInput = ref(null)
const photoDialog = ref(false)

const selectPhoto = (index) => {
  selectedIndex.value = index
}

const removePhoto = (index) => {
  photos.value[index] = null
}

const openCamera = () => {
  if (selectedIndex.value === null) selectedIndex.value = photos.value.findIndex((p) => !p)
  fileInput.value.setAttribute('capture', 'environment')
  fileInput.value.click()
  photoDialog.value = false
}

const openGallery = () => {
  if (selectedIndex.value === null) selectedIndex.value = photos.value.findIndex((p) => !p)
  fileInput.value.removeAttribute('capture')
  fileInput.value.click()
  photoDialog.value = false
}

const handleFile = (e) => {
  const file = e.target.files[0]
  if (file && selectedIndex.value !== null) {
    const reader = new FileReader()
    reader.onload = (event) => {
      photos.value[selectedIndex.value] = event.target.result
    }
    reader.readAsDataURL(file)
  }
}
</script>

<style scoped>
.photo-placeholder {
  width: 160px;
  height: 160px;
  border-radius: 12px;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.hidden {
  display: none;
}
</style>
