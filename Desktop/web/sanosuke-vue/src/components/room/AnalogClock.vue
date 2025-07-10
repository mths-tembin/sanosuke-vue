<template>
  <div class="clock-container">
    <div class="clock-face">
      <!-- 時計の数字 -->
      <div class="clock-number clock-12">12</div>
      <div class="clock-number clock-3">3</div>
      <div class="clock-number clock-6">6</div>
      <div class="clock-number clock-9">9</div>
      
      <!-- 時針 -->
      <div 
        class="clock-hand hour-hand" 
        :style="{ transform: `rotate(${hourAngle}deg)` }"
      ></div>
      
      <!-- 分針 -->
      <div 
        class="clock-hand minute-hand" 
        :style="{ transform: `rotate(${minuteAngle}deg)` }"
      ></div>
      
      <!-- 秒針 -->
      <div 
        class="clock-hand second-hand" 
        :style="{ transform: `rotate(${secondAngle}deg)` }"
      ></div>
      
      <!-- 中心点 -->
      <div class="clock-center"></div>
    </div>
    
    <!-- 時間表示 -->
    <div class="time-display">
      {{ formattedTime }}
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  currentTime: {
    type: Date,
    required: true
  }
})

// 時計の針の角度を計算
const hourAngle = computed(() => {
  const hour = props.currentTime.getHours() % 12
  const minute = props.currentTime.getMinutes()
  return (hour * 30) + (minute * 0.5)
})

const minuteAngle = computed(() => {
  const minute = props.currentTime.getMinutes()
  return minute * 6
})

const secondAngle = computed(() => {
  const second = props.currentTime.getSeconds()
  return second * 6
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
.clock-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.clock-face {
  position: relative;
  width: 120px;
  height: 120px;
  border: 3px solid #333;
  border-radius: 50%;
  background: #f8f9fa;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.clock-number {
  position: absolute;
  font-size: 14px;
  font-weight: bold;
  color: #333;
}

.clock-12 {
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
}

.clock-3 {
  top: 50%;
  right: 8px;
  transform: translateY(-50%);
}

.clock-6 {
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
}

.clock-9 {
  top: 50%;
  left: 8px;
  transform: translateY(-50%);
}

.clock-hand {
  position: absolute;
  top: 50%;
  left: 50%;
  transform-origin: bottom center;
  background: #333;
  border-radius: 2px;
}

.hour-hand {
  width: 4px;
  height: 30px;
  margin-left: -2px;
  margin-top: -30px;
}

.minute-hand {
  width: 3px;
  height: 40px;
  margin-left: -1.5px;
  margin-top: -40px;
  background: #555;
}

.second-hand {
  width: 2px;
  height: 45px;
  margin-left: -1px;
  margin-top: -45px;
  background: #e74c3c;
}

.clock-center {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 8px;
  height: 8px;
  background: #333;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.time-display {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  font-family: monospace;
}
</style> 