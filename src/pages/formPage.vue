<template>
  <q-layout view="lHh Lpr lFf" class="bg-cream">
    <q-header class="bg-cream text-dark q-py-sm">
      <q-toolbar v-if="currentStep > 1" class="row items-center">
        <q-btn flat round icon="arrow_back" @click="previousStep" />

        <div class="q-ml-xl">
          <q-linear-progress
            :value="currentStep / totalSteps"
            color="black"
            track-color="grey-4"
            style="width: 120px; border-radius: 10px"
          />
        </div>
      </q-toolbar>
    </q-header>

    <q-page class="column items-start q-pa-md q-mt-md">
      <div v-if="currentStep === 1" class="full-width">
        <h4 class="q-mb-xs">What’s Your First Name?</h4>
        <p class="text-grey-7 q-mb-md">This is how it’ll appear on your profile</p>
        <q-input
          v-model="formData.firstName"
          placeholder="Enter your First Name"
          outlined
          class="q-mb-lg bg-white"
        />
      </div>

      <div v-if="currentStep === 2" class="full-width">
        <h4 class="q-mb-md">Date of Birth</h4>

        <q-input
          v-model="formData.dob"
          label="Enter DOB (YYYY-MM-DD)"
          outlined
          class="bg-white"
          mask="####-##-##"
          readonly
        >
          <template v-slot:append>
            <q-icon name="event" class="cursor-pointer">
              <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                <q-date v-model="formData.dob" mask="YYYY-MM-DD" color="black" />
              </q-popup-proxy>
            </q-icon>
          </template>
        </q-input>
      </div>

      <div v-if="currentStep === 3" class="full-width">
        <h4 class="q-mb-md">Get to Know You</h4>
        <div class="q-mb-md">
          <label class="text-subtitle2 q-mb-xs">I am a</label>
          <q-select
            v-model="formData.gender"
            :options="genderOptions"
            outlined
            popup-content-class="bg-white"
            class="bg-white rounded-borders"
            emit-value
            map-options
            style="min-height: 56px; font-size: 16px"
          />
        </div>
        <div class="q-mb-md">
          <label class="text-subtitle2 q-mb-xs">Sexuality</label>
          <q-select
            v-model="formData.sexuality"
            :options="sexualityOptions"
            outlined
            popup-content-class="bg-white"
            class="bg-white rounded-borders"
            emit-value
            map-options
            style="min-height: 56px; font-size: 16px"
          />
        </div>
      </div>

      <div v-if="currentStep === 4" class="full-width">
        <h4 class="q-mb-xs">How tall are you?</h4>
        <p class="text-grey-7 q-mb-md">Edit or delete your answers at any time.</p>
        <div class="q-pa-md">
          <div class="q-mb-md text-center text-h5 text-dark">
            {{ formatHeight(formData.height) }}
          </div>
          <q-slider
            v-model="formData.height"
            :min="120"
            :max="220"
            :step="1"
            color="black"
            label
            :label-value="formatHeight(formData.height)"
          />
        </div>
      </div>

      <div v-if="currentStep === 5" class="full-width">
        <h4 class="q-mb-xs">Language You Know</h4>
        <p class="text-grey-7 q-mb-md">Edit or delete your answers at any time.</p>

        <q-select
          v-model="formData.languages"
          :options="languages"
          multiple
          outlined
          emit-value
          map-options
          popup-content-class="bg-white"
          class="bg-white rounded-borders"
          label="Select Languages"
          placeholder="Choose your languages"
          style="min-height: 56px; font-size: 16px"
        />

        <div v-if="formData.languages?.length" class="row q-gutter-sm q-mt-md">
          <q-chip
            v-for="(lang, index) in formData.languages"
            :key="index"
            removable
            color="white"
            text-color="black"
            class="custom-chip"
            @remove="formData.languages.splice(index, 1)"
          >
            {{ languages.find((l) => l.value === lang)?.label || lang }}
          </q-chip>
        </div>
      </div>

      <div v-if="currentStep === 6" class="full-width">
        <h4 class="q-mb-xs">What Are You Looking For?</h4>
        <p class="text-grey-7 q-mb-md">Choose the correct option. You can select multiple</p>

        <div class="column q-gutter-md">
          <q-card
            v-for="option in lookingForOptions"
            :key="option.value"
            flat
            bordered
            class="q-pa-sm cursor-pointer"
            :class="
              formData.lookingFor.includes(option.value)
                ? 'bg-black text-white'
                : 'bg-white text-dark'
            "
            @click="toggleSelection(option.value)"
          >
            <div class="row items-center justify-between">
              <span>{{ option.label }}</span>
              <q-checkbox
                v-model="formData.lookingFor"
                :val="option.value"
                color="black"
                keep-color
              />
            </div>
          </q-card>
        </div>
      </div>

      <div v-if="currentStep === 7" class="full-width">
        <h4 class="q-mb-xs">What Your Sign ?</h4>
        <p class="text-grey-7 q-mb-md">Helps others know a little more about your vibe</p>
        <div class="column q-gutter-md">
          <q-card
            v-for="sign in zodiacSigns"
            :key="sign.value"
            flat
            bordered
            class="q-pa-sm cursor-pointer"
            :class="formData.sign === sign.value ? 'bg-black text-white' : 'bg-white text-black'"
            @click="formData.sign = sign.value"
          >
            <div class="row items-center justify-between">
              <span>{{ sign.label }}</span>
              <q-radio v-model="formData.sign" :val="sign.value" color="white" keep-color />
            </div>
          </q-card>
        </div>
      </div>

      <div v-if="currentStep === 8" class="full-width">
        <h4 class="q-mb-xs">Your Education</h4>
        <p class="text-grey-7 q-mb-md">Select your highest qualification</p>
        <div class="column q-gutter-md">
          <q-card
            v-for="edu in educationOptions"
            :key="edu.value"
            flat
            bordered
            class="q-pa-sm cursor-pointer"
            :class="
              formData.education === edu.value ? 'bg-black text-white' : 'bg-white text-black'
            "
            @click="formData.education = edu.value"
          >
            <div class="row items-center justify-between">
              <span>{{ edu.label }}</span>
              <q-radio v-model="formData.education" :val="edu.value" color="white" keep-color />
            </div>
          </q-card>
        </div>
      </div>
    </q-page>
  </q-layout>
  <q-footer class="bg-cream text-dark q-pb-md q-pt-xs q-px-md fixed-bottom">
    <q-btn
      :label="currentStep === totalSteps ? 'Complete' : 'Next'"
      color="black"
      text-color="white"
      class="full-width q-pa-md"
      rounded
      @click="nextStep"
      :disable="!isStepValid"
    />
  </q-footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useFormStore } from 'src/stores/formStore'

const formStore = useFormStore()
const formData = formStore.formData // ✅ Use Pinia store only
const router = useRouter()

const currentStep = ref(1)
const totalSteps = 8

// ✅ validation rules
const isStepValid = computed(() => {
  switch (currentStep.value) {
    case 1: // First Name
      return !!formData.firstName?.trim()

    case 2: // DOB (manual input)
      return !!formData.dob?.trim()

    case 3: // Gender + Sexuality
      return formData.gender && formData.sexuality

    case 4: // Height
      return formData.height >= 120 && formData.height <= 220

    case 5: // Languages
      return formData.languages?.length > 0

    case 6: // Looking for
      return formData.lookingFor?.length > 0

    case 7: // Zodiac Sign
      return !!formData.sign

    case 8: // Education
      return !!formData.education

    default:
      return false
  }
})

// dropdown options
const genderOptions = [
  { label: 'a man', value: 'MALE' },
  { label: 'a woman', value: 'FEMALE' },
  { label: 'non-binary', value: 'NON_BINARY' },
]
const sexualityOptions = [
  { label: 'hetero', value: 'hetero' },
  { label: 'bi', value: 'bi' },
  { label: 'gay', value: 'gay' },
  { label: 'queer', value: 'queer' },
  { label: 'asexual', value: 'asexual' },
]
const formatHeight = (cm) => {
  if (!cm) return 'Not set'
  const totalInches = Math.round(cm / 2.54)
  const feet = Math.floor(totalInches / 12)
  const inches = totalInches % 12
  return `${cm} cm (${feet}'${inches}")`
}
const languages = [
  { label: 'Kannada', value: 'Kannada' },
  { label: 'Tamil', value: 'Tamil' },
  { label: 'Malyalam', value: 'Malyalam' },
  { label: 'Telugu', value: 'Telugu' },
  { label: 'Hindi', value: 'Hindi' },
  { label: 'English', value: 'English' },
]
const lookingForOptions = [
  { label: 'Long-term relationship', value: 'Long-term relationship' },
  { label: 'Short-term relationship', value: 'Short-term relationship' },
  { label: 'We’ll see (if vibe matching)', value: 'We’ll see (if vibe matching)' },
  { label: 'Friendship', value: 'Friendship' },
  { label: 'Friends with benefits', value: 'Friends with benefits' },
]
const zodiacSigns = [
  { label: 'Aries', value: 'ARIES' },
  { label: 'Taurus', value: 'TAURUS' },
  { label: 'Gemini', value: 'GEMINI' },
  { label: 'Cancer', value: 'CANCER' },
  { label: 'Leo', value: 'LEO' },
  { label: 'Virgo', value: 'VIRGO' },
  { label: 'Libra', value: 'LIBRA' },
  { label: 'Scorpio', value: 'SCORPIO' },
  { label: 'Sagittarius', value: 'SAGITTARIUS' },
  { label: 'Capricorn', value: 'CAPRICORN' },
  { label: 'Aquarius', value: 'AQUARIUS' },
  { label: 'Pisces', value: 'PISCES' },
]
const educationOptions = [
  { label: 'High School', value: 'High School' },
  { label: 'Diploma', value: 'Diploma' },
  { label: "Bachelor's Degree", value: "Bachelor's Degree" },
  { label: "Master's Degree", value: "Master's Degree" },
  { label: 'Doctorate Degree', value: 'Doctorate Degree' },
]

// step navigation
const nextStep = () => {
  if (currentStep.value < totalSteps) {
    currentStep.value++
  } else {
    console.log('Form completed:', formData)
    router.push('/Welcome') // ✅ navigate
  }
}
const previousStep = () => {
  if (currentStep.value > 1) currentStep.value--
}

// ✅ toggle function for step 6
const toggleSelection = (value) => {
  const index = formData.lookingFor.indexOf(value)
  if (index === -1) {
    formData.lookingFor.push(value) // select
  } else {
    formData.lookingFor.splice(index, 1) // unselect
  }
}
</script>

<style>
.bg-cream {
  background-color: #fef1de;
}
.full-width {
  width: 100%;
}
.custom-chip {
  border: 1.5px solid black !important;
  font-size: 16px !important;
  padding: 6px 12px !important;
  border-radius: 999px !important;
}
</style>
