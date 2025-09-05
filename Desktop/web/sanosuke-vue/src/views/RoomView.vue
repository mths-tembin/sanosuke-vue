<template>
  <div class="fixed inset-0 bg-black z-50 transition-all duration-600 ease-in-out" :class="{ 'opacity-0 scale-90': !isVisible }">
    <!-- メインコンテンツエリア -->
    <div class="absolute inset-0 flex flex-col p-4 md:p-8">
      <!-- 上部エリア（戻るボタン、ステータス、時計） -->
      <div class="flex justify-between items-center mb-4 md:mb-6">
        <!-- 戻るボタン（矢印のみ） -->
        <button 
          @click="goBack"
          class="bg-white bg-opacity-20 backdrop-blur-sm text-white p-2 md:p-3 rounded-full hover:bg-opacity-30 transition-all duration-300 shadow-lg flex-shrink-0"
          title="戻る"
        >
          <svg class="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        
        <!-- さのすけのステータス（中央固定） -->
        <div class="absolute left-1/2 transform -translate-x-1/2 bg-white text-[#3f3b35] px-3 py-2 md:px-4 md:py-3 rounded-lg shadow-lg min-w-[200px] md:min-w-[250px] text-center">
          <div class="text-xs md:text-sm opacity-80 mb-1">さのすけの様子</div>
          <div class="text-xs md:text-sm">{{ timeSlotDescription }}</div>
          <!-- 吹き出しの三角形 -->
          <div class="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
        </div>
        
        <!-- デジタル時計（白文字、ボックスなし） -->
        <div class="text-white flex-shrink-0">
          <AnalogClock :current-time="currentTime" />
        </div>
      </div>
      
      <!-- メインコンテンツエリア -->
      <div class="flex-1 flex items-center justify-center relative min-h-0">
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
      <div class="mt-4 md:mt-8 flex justify-center pb-4 md:pb-8">
        <!-- インタラクションボタン -->
        <div class="flex space-x-2 md:space-x-4">
          <!-- 観察モードボタン -->
          <button 
            @click="setMode('observe')"
            class="px-4 py-2 md:px-8 md:py-4 bg-white bg-opacity-20 text-white rounded hover:bg-opacity-30 transition-all text-sm font-medium"
            :class="{ 'bg-opacity-40': currentMode === 'observe' }"
          >
            観察する
          </button>
          
          <!-- インタラクションモードボタン -->
          <button 
            @click="setMode('interact')"
            class="px-4 py-2 md:px-8 md:py-4 bg-white bg-opacity-20 text-white rounded hover:bg-opacity-30 transition-all text-sm font-medium"
            :class="{ 'bg-opacity-40': currentMode === 'interact' }"
          >
            遊ぶ
          </button>
        </div>
      </div>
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

 