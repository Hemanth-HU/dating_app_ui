<template>
  <q-page class="bg-white flex flex-center q-pa-md">
    <div class="full-width" style="max-width: 420px">
      <!-- Profile Header -->
      <div class="flex items-center q-mb-md">
        <q-avatar size="48px">
          <img src="src/assets/profile picture.svg" alt="profile" />
        </q-avatar>
        <div class="q-ml-md text-subtitle1 text-dark">KARTHICK RAJ S</div>
        <q-space />
        <q-btn dense round flat icon="edit" class="text-primary" />
      </div>

      <!-- Your Summary -->
      <q-card flat bordered class="q-pa-md q-mb-md" style="background: #f3e8ff">
        <div class="text-purple text-subtitle2 q-mb-sm">
          <q-icon name="format_quote" size="20px" class="q-mr-xs" />
          Your summary
        </div>
        <div class="text-body2 text-dark">
          This person values honesty and open communication, seeking a serious, long-term
          relationship built on trust. As an ambivert, they enjoy both social activities and quiet
          time to recharge. They’re drawn to partners who are kind, ambitious, and emotionally
          mature, and they handle conflicts calmly while expecting accountability and consistency.
        </div>
        <div class="flex justify-end q-mt-sm">
          <q-icon name="format_quote" size="20px" class="text-purple" />
        </div>
      </q-card>

      <!-- Emotions Matter -->
      <q-card flat bordered class="q-pa-md q-mb-md" style="background: #ffe4e1">
        <!-- Title -->
        <div class="text-dark text-subtitle2 q-mb-xs">Your emotions matter</div>

        <!-- Subtitle + body -->
        <div class="text-body2 q-mb-md">
          <div class="text-weight-medium">Get a 3x faster match</div>
          Our wingman listen, understand, match better.
        </div>

        <!-- Talk link (left) + Button (right) -->
        <div class="row items-center justify-between">
          <div class="text-caption text-primary cursor-pointer">Talk</div>

          <q-btn unelevated color="black" text-color="white" class="q-px-md">
            <q-avatar size="20px" class="q-mr-sm">
              <img src="/src/assets/Ai Avatar.svg" alt="wingman" />
            </q-avatar>
            Talk to our wingman
          </q-btn>
        </div>
      </q-card>

      <!-- Connections by Experts -->
      <q-card flat bordered class="q-pa-md" style="background: #e6ffea">
        <!-- Title -->
        <div class="text-dark text-subtitle2 q-mb-xs">Connections by Experts</div>

        <!-- Subtitle -->
        <div class="text-body2 q-mb-md">
          Sometimes you need more than chat. Speak with experts who listen, guide, and support you.
        </div>

        <!-- Bottom row -->
        <div class="row items-center justify-between">
          <!-- Left side -->
          <div class="text-caption text-grey-8">7 days free trial</div>

          <!-- Right side button -->
          <div>
            <q-btn
              unelevated
              color="black"
              text-color="white"
              class="q-px-xs q-py-xs"
              style="font-size: 0.8rem; white-space: nowrap"
            >
              <div class="row no-wrap items-center">
                <span>Take Expert Advice</span>

                <div class="row q-pl-xs reverse-avatars">
                  <q-avatar size="20px">
                    <img src="https://cdn.quasar.dev/img/avatar.png" />
                  </q-avatar>
                  <q-avatar size="20px" style="left: -6px">
                    <img src="https://cdn.quasar.dev/img/avatar2.jpg" />
                  </q-avatar>
                  <q-avatar size="20px" style="left: -12px">
                    <img src="https://cdn.quasar.dev/img/avatar3.jpg" />
                  </q-avatar>
                </div>
              </div>
            </q-btn>
          </div>
        </div>
      </q-card>
    </div>
  </q-page>
</template>

<script setup></script>

<style scoped></style>
