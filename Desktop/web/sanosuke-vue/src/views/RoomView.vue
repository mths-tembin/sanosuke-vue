<template>
  <div class="fixed inset-0 bg-black z-50 transition-all duration-600 ease-in-out" :class="{ 'opacity-0 scale-90': !isVisible }">
    <!-- メインコンテンツエリア -->
    <div class="absolute inset-0 flex flex-col p-8">
      <!-- 上部エリア（時計と説明） -->
      <div class="flex-1 flex items-center justify-center relative">
        <!-- 時計（左上） -->
        <div class="absolute top-0 left-0 z-20">
          <AnalogClock :current-time="currentTime" />
        </div>
        
        <!-- 時間帯説明（右上） -->
        <div class="absolute top-0 right-0 z-20">
          <div class="bg-white bg-opacity-10 backdrop-blur-sm text-white px-6 py-4 rounded-lg max-w-xs">
            <div class="text-sm opacity-80 mb-2">さのすけの様子</div>
            <div class="text-base">{{ timeSlotDescription }}</div>
          </div>
        </div>
        
        <!-- 動画プレイヤー -->
        <div v-if="currentMode === 'observe'" class="w-full h-full max-w-4xl mx-auto">
          <VideoPlayer 
            v-if="currentVideo"
            :video-src="currentVideo"
          />
        </div>
        
        <!-- ゲームエリア -->
        <div v-else-if="currentMode === 'interact'" class="w-full h-full max-w-4xl mx-auto">
          <GameManager />
        </div>
      </div>
      
      <!-- 下部エリア（ボタン類） -->
      <div class="mt-8 flex flex-col items-center space-y-4">
        <!-- インタラクションボタン -->
        <div class="flex space-x-4">
          <!-- 観察モードボタン -->
          <button 
            @click="setMode('observe')"
            class="px-8 py-4 bg-white bg-opacity-20 text-white rounded-full hover:bg-opacity-30 transition-all backdrop-blur-sm shadow-lg font-medium"
            :class="{ 'bg-opacity-40 ring-2 ring-white ring-opacity-50': currentMode === 'observe' }"
          >
            👀 観察する
          </button>
          
          <!-- インタラクションモードボタン -->
          <button 
            @click="setMode('interact')"
            class="px-8 py-4 bg-white bg-opacity-20 text-white rounded-full hover:bg-opacity-30 transition-all backdrop-blur-sm shadow-lg font-medium"
            :class="{ 'bg-opacity-40 ring-2 ring-white ring-opacity-50': currentMode === 'interact' }"
          >
            🎮 遊ぶ
          </button>
        </div>
        
        <!-- 戻るボタン -->
        <button 
          @click="goBack"
          class="px-6 py-3 bg-white bg-opacity-20 backdrop-blur-sm text-white rounded-full hover:bg-opacity-30 transition-all duration-300 shadow-lg font-medium"
          title="戻る"
        >
          ← 戻る
        </button>
      </div>
    </div>

    <!-- 戻るボタン（右上） -->
    <div class="absolute top-8 right-8 z-20">
      <button 
        @click="goBack"
        class="bg-white bg-opacity-20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-opacity-30 transition-all duration-300 shadow-lg"
        title="戻る"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTimeSlot } from '@/composables/useTimeSlot'
import AnalogClock from '@/components/room/AnalogClock.vue'
import VideoPlayer from '@/components/room/VideoPlayer.vue'
import GameManager from '@/components/room/GameManager.vue'

const router = useRouter()
const isVisible = ref(false)
const currentMode = ref('observe')

// 時間帯システムを使用
const { currentTime, timeSlot, timeSlotDescription, timeSlotContent, updateTime } = useTimeSlot()

// 現在の動画を取得
const currentVideo = computed(() => {
  const videos = timeSlotContent.value.videos
  return videos.length > 0 ? videos[0] : null
})

const goBack = () => {
  // フェードアウトアニメーション開始
  isVisible.value = false
  
  // アニメーション完了後に戻る
  setTimeout(() => {
    router.go(-1)
  }, 400)
}

// モードを設定
const setMode = (mode) => {
  currentMode.value = mode
}

onMounted(() => {
  // フェードインアニメーション開始
  setTimeout(() => {
    isVisible.value = true
  }, 200)
  
  // 時間を更新
  updateTime()
  
  // 1秒ごとに時間を更新
  const timeInterval = setInterval(updateTime, 1000)
  
  // クリーンアップ
  onUnmounted(() => {
    clearInterval(timeInterval)
  })
})
</script>

 