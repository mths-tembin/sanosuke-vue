<template>
  <div class="room-fade-transition">
    <div 
      class="transition-container"
      :class="{ 'fade-in': isEntering, 'fade-out': isExiting }"
    >
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  isEntering: {
    type: Boolean,
    default: false
  },
  isExiting: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['transition-complete'])

onMounted(() => {
  if (props.isEntering) {
    setTimeout(() => {
      emit('transition-complete')
    }, 800) // 0.8秒でフェードイン完了
  }
})

onUnmounted(() => {
  if (props.isExiting) {
    setTimeout(() => {
      emit('transition-complete')
    }, 800) // 0.8秒でフェードアウト完了
  }
})
</script>

<style scoped>
.room-fade-transition {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 9999;
}

.transition-container {
  width: 100%;
  height: 100%;
  transition: opacity 0.8s cubic-bezier(0.4, 0.0, 0.2, 1);
}

.fade-in {
  animation: fadeIn 0.8s cubic-bezier(0.4, 0.0, 0.2, 1) forwards;
}

.fade-out {
  animation: fadeOut 0.8s cubic-bezier(0.4, 0.0, 0.2, 1) forwards;
}

@keyframes fadeIn {
  0% {
    opacity: 0;
    transform: scale(0.95);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes fadeOut {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.95);
  }
}
</style> 