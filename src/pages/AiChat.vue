<template>
  <q-page
    class="flex flex-center"
    style="
      background: linear-gradient(180deg, rgba(85, 17, 138, 1) 0%, rgba(22, 4, 36, 1) 100%);
      min-height: 100vh;
    "
  >
    <div class="chat-container">
      <!-- Speaker Toggle -->
      <div class="row justify-end q-pa-sm">
        <q-btn
          flat
          round
          dense
          :icon="isMuted ? 'volume_off' : 'volume_up'"
          :color="isMuted ? 'grey' : 'white'"
          @click="toggleMute"
        />
      </div>

      <!-- Chat Messages -->
      <div ref="chatBox" class="chat-messages">
        <div v-for="(msg, index) in chatHistory" :key="index" class="q-mb-md">
          <!-- System bubble -->
          <q-card
            v-if="msg.sender === 'system'"
            flat
            bordered
            class="q-pa-md bg-black text-white system-bubble"
          >
            <div class="row no-wrap items-start q-gutter-sm">
              <q-avatar size="28px"><img src="src/assets/Ai Avatar.svg" alt="AI" /></q-avatar>
              <div class="text-body2">{{ msg.text }}</div>
            </div>
          </q-card>

          <!-- User bubble -->
          <div v-else-if="msg.sender === 'user'" class="flex justify-end">
            <q-card flat bordered class="q-pa-sm bg-white text-dark user-bubble">
              <div class="row no-wrap items-center q-gutter-sm">
                <div class="text-body2">{{ msg.text }}</div>
                <q-avatar size="24px"><img src="src/assets/Ai Avatar.svg" alt="User" /></q-avatar>
              </div>
            </q-card>
          </div>

          <!-- Typing indicator -->
          <div v-else-if="msg.sender === 'typing'" class="row items-center q-gutter-sm">
            <q-avatar size="28px"><img src="src/assets/Ai Avatar.svg" alt="AI" /></q-avatar>
            <div class="typing-dots"><span></span><span></span><span></span></div>
          </div>
        </div>
      </div>

      <!-- Input Box -->
      <q-input
        outlined
        placeholder="Type your reply..."
        rounded
        bg-color="white"
        color="dark"
        v-model="message"
        @keyup.enter="sendMessage"
        type="textarea"
        autogrow
        :disable="isInputDisabled"
        :style="{
          minHeight: '60px',
          maxHeight: '120px',
          fontSize: '16px',
          overflowY: 'auto',
          cursor: isInputDisabled ? 'not-allowed' : 'text',
        }"
      >
        <template v-slot:append>
          <div class="row no-wrap items-center q-gutter-sm" v-if="!isInputDisabled">
            <!-- Mic Button -->
            <q-btn
              flat
              dense
              round
              :icon="isRecording ? 'mic' : 'mic_none'"
              :color="isRecording ? 'red' : 'primary'"
              @click="toggleVoiceInput"
            />
            <!-- Send Button -->
            <q-btn flat dense round icon="send" color="primary" @click="sendMessage" />
          </div>
        </template>
      </q-input>
    </div>
  </q-page>
</template>

<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useFormStore } from 'src/stores/formStore'
import { SpeechRecognition } from '@capacitor-community/speech-recognition'
import { TextToSpeech } from '@capacitor-community/text-to-speech'
import { sendToLLM } from 'src/services/llmService'
import { saveUserProfile } from 'src/services/userService'
import { getMatches } from 'src/services/matchServices'
import { useRouter } from 'vue-router'

const router = useRouter()

const formStore = useFormStore()
const chatHistory = ref([])
const message = ref('')
const chatBox = ref(null)
const isRecording = ref(false)
const isMuted = ref(false)
const currentQuestion = ref(0)
const isInputDisabled = ref(false)
const profiles = ref([])

const userResponses = ref([])
let recognition = null // webkitSpeechRecognition instance (for web)

const lookingForText = formStore.formData.lookingFor.join(', ')
const languagesText = formStore.formData.languages.join(', ')

const questions = [
  `Hi ${formStore.formData.firstName} 👋,
I understand you're looking for ${lookingForText} relationship,
prefer ${formStore.formData.sexuality} matches,
and like to speak in ${languagesText}.
Great! I’ll ask you Five simple questions to get to know you better.\n
  how would you describe yourself in three words?`,
  'What do you usually look for in a partner?',
  ' How do you usually spend your weekends?',
  ' Do you believe in love at first sight?',
  ' What’s your dream date like?',
]

const acknowledgements = [
  "That's great!",
  'Nice answer ',
  'Interesting! ',
  'Good to know ',
  'Awesome, thanks for sharing!',
]

// scroll helper
const scrollToBottom = () => {
  nextTick(() => {
    if (chatBox.value) chatBox.value.scrollTop = chatBox.value.scrollHeight
  })
}

// Text-to-speech
const speak = async (text) => {
  if (!isMuted.value) {
    await TextToSpeech.speak({ text, lang: 'en-US', rate: 1.0, pitch: 1.0 })
  }
}

// 🎤 recognition setup
onMounted(async () => {
  // Capacitor permission (mobile)
  try {
    await SpeechRecognition.requestPermission()
  } catch {
    console.warn('SpeechRecognition permission skipped (web mode).')
  }

  // Setup webkitSpeechRecognition for web
  if ('webkitSpeechRecognition' in window) {
    recognition = new window.webkitSpeechRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      message.value = message.value ? message.value + ' ' + transcript : transcript
    }

    recognition.onerror = (e) => {
      console.error('Speech recognition error:', e.error)
    }

    recognition.onend = () => {
      isRecording.value = false
    }
  }
})

// cleanup
onBeforeUnmount(() => {
  if (recognition) recognition.stop()
  SpeechRecognition.removeAllListeners()
})

// Toggle mic WhatsApp-style (works on both web + mobile)
const toggleVoiceInput = async () => {
  if (!isRecording.value) {
    // Web first
    if (recognition) {
      isRecording.value = true
      recognition.start()
      return
    }

    // Capacitor (mobile)
    const available = await SpeechRecognition.isRecognitionAvailable()
    if (!available.value) return alert('Speech recognition not available')

    isRecording.value = true
    await SpeechRecognition.start({
      language: 'en-US',
      partialResults: false,
      popup: false,
    })

    SpeechRecognition.addListener('result', (data) => {
      if (data.matches && data.matches[0]) {
        const transcript = data.matches[0]
        message.value = message.value ? message.value + ' ' + transcript : transcript
      }
    })
  } else {
    // Stop
    if (recognition) recognition.stop()
    else await SpeechRecognition.stop()
    isRecording.value = false
  }
}

// Mute TTS
const toggleMute = () => {
  isMuted.value = !isMuted.value
}

// Send user message
const sendMessage = () => {
  if (!message.value.trim()) return

  // Save user response
  chatHistory.value.push({ sender: 'user', text: message.value })
  scrollToBottom()
  userResponses.value.push(message.value) // ✅ collect for summary
  message.value = ''

  // Typing
  chatHistory.value.push({ sender: 'typing' })
  scrollToBottom()

  setTimeout(async () => {
    chatHistory.value = chatHistory.value.filter((msg) => msg.sender !== 'typing')

    const ack = acknowledgements[Math.floor(Math.random() * acknowledgements.length)]
    chatHistory.value.push({ sender: 'system', text: ack })
    scrollToBottom()
    await speak(ack)

    currentQuestion.value++

    if (currentQuestion.value < questions.length) {
      setTimeout(async () => {
        chatHistory.value.push({ sender: 'system', text: questions[currentQuestion.value] })
        scrollToBottom()
        await speak(questions[currentQuestion.value])
      }, 1000)
    } else {
      setTimeout(async () => {
        const endMsg = `🎉 Thanks ${formStore.formData.firstName}, I’ve got everything I need. Let’s find your matches now!`
        chatHistory.value.push({ sender: 'system', text: endMsg })
        scrollToBottom()
        await speak(endMsg)

        // ✅ Call LLM service here
        try {
          const { self_summary, public_summary } = await sendToLLM(userResponses.value)

          isInputDisabled.value = true
          // show self summary in chat
          chatHistory.value.push({ sender: 'system', text: self_summary })
          scrollToBottom()
          await speak(self_summary)

          // ✅ Build payload for backend
          const payload = {
            ...formStore.formData, // firstName, gender, dob, height, etc
            summary: self_summary, // private reflection
            publicSummary: public_summary, // profile intro
          }

          // ✅ Save to backend
          try {
            const response = await saveUserProfile(payload)
            console.log('✅ Profile saved:', response)

            // adjust based on your API response structure
            const userId = response.id || response.data?.id
            if (!userId) {
              throw new Error('User ID not found in saveUserProfile response')
            }

            try {
              const matches = await getMatches(userId)
              profiles.value = matches

              // ✅ Save entire profiles list in localStorage
              localStorage.setItem('matches', JSON.stringify(matches))

              // Go to summary (no need to pass IDs)
              router.push({ path: '/summary' })
            } catch (err) {
              console.error('⚠️ Could not load matches:', err)
              profiles.value = []
            }

            // ✅ Navigate to summary page, pass matches
            router.push({
              path: '/summary',
              query: { ids: profiles.value.map((p) => p.id).join(',') },
            })
          } catch (err) {
            console.error('⚠️ Failed to save profile:', err)
          }
        } catch {
          chatHistory.value.push({ sender: 'system', text: '⚠️ Failed to generate summary.' })
        }
      }, 1000)
    }
  }, 1000)
}

// Initial first question
chatHistory.value.push({ sender: 'system', text: questions[0] })
if (!isMuted.value) speak(questions[0])
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 360px;
}
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  scroll-behavior: smooth;
}
.chat-input {
  position: sticky;
  bottom: 0;
  background: white;
  padding: 10px 20px;
  z-index: 10;
}
/* System & user bubbles */
.system-bubble {
  border-radius: 16px 16px 16px 0;
}
.user-bubble {
  border-radius: 16px 16px 0 16px;
  max-width: 260px;
}
/* WhatsApp-style typing dots */
.typing-dots {
  display: flex;
  gap: 4px;
  width: 24px;
}
.typing-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: white;
  display: inline-block;
  animation: blink 1.4s infinite both;
}
.typing-dots span:nth-child(2) {
  animation-delay: 0.2s;
}
.typing-dots span:nth-child(3) {
  animation-delay: 0.4s;
}
@keyframes blink {
  0% {
    opacity: 0.2;
  }
  20% {
    opacity: 1;
  }
  100% {
    opacity: 0.2;
  }
}

.q-input__control textarea {
  max-height: 120px !important;
  overflow-y: auto !important;
  resize: none;
}
</style>
