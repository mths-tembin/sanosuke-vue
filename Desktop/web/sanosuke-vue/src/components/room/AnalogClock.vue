<template>
  <div class="digital-clock">
    <div class="time-display">
      {{ formattedTime }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentTime: {
    type: Date,
    required: true
  }
})

// フォーマットされた時間
const formattedTime = computed(() => {
  return props.currentTime.toLocaleTimeString('ja-JP', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
})
</script>

<style scoped>
.digital-clock {
  display: flex;
  align-items: center;
  justify-content: center;
}

.time-display {
  font-family: "overtime-lcd-pro", sans-serif;
  font-weight: 700;
  font-style: normal;
  font-size: 1.5rem;
  color: white;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
}

@media (min-width: 768px) {
  .time-display {
    font-size: 2rem;
  }
}
</style> 