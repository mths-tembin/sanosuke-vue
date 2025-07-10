<template>
  <div class="room-transition">
    <div 
      class="transition-container"
      :class="{ 'rotate-in': isEntering, 'rotate-out': isExiting }"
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
    }, 1000) // 1秒で回転完了
  }
})

onUnmounted(() => {
  if (props.isExiting) {
    setTimeout(() => {
      emit('transition-complete')
    }, 1000) // 1秒で回転完了
  }
})
</script>

<style scoped>
.room-transition {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  perspective: 1000px;
  z-index: 9999;
}

.transition-container {
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 1s cubic-bezier(0.4, 0.0, 0.2, 1);
}

.rotate-in {
  animation: rotateIn 1s cubic-bezier(0.4, 0.0, 0.2, 1) forwards;
}

.rotate-out {
  animation: rotateOut 1s cubic-bezier(0.4, 0.0, 0.2, 1) forwards;
}

@keyframes rotateIn {
  0% {
    transform: rotateY(90deg);
    opacity: 0;
  }
  100% {
    transform: rotateY(0deg);
    opacity: 1;
  }
}

@keyframes rotateOut {
  0% {
    transform: rotateY(0deg);
    opacity: 1;
  }
  100% {
    transform: rotateY(-90deg);
    opacity: 0;
  }
}
</style> 