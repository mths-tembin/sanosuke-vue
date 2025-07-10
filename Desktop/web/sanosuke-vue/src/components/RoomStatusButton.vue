<template>
  <div class="fixed bottom-6 right-6 z-40">
    <div class="relative">
      <!-- 動画プレビュー（円形） -->
      <div class="w-[100px] h-[100px] md:w-[250px] md:h-[250px] rounded-full overflow-hidden animate-float shadow-lg">
        <video 
          v-if="currentVideo"
          :src="currentVideo" 
          autoplay 
          muted 
          loop 
          class="w-full h-full object-cover"
          style="pointer-events: none;"
        />
        <!-- 動画がない場合のフォールバック -->
        <div v-else class="w-full h-full bg-[#aa7748] flex items-center justify-center">
          <div class="text-white text-2xl">🏠</div>
        </div>
      </div>
      
      <!-- 吹き出しテキスト -->
      <div class="absolute -top-2 -left-2 bg-white text-[#3f3b35] px-3 py-2 rounded-lg text-sm shadow-lg animate-bounce">
        <div class="font-medium">さのすけの部屋</div>
        <div class="text-xs opacity-70">見てく？</div>
        <!-- 吹き出しの矢印 -->
        <div class="absolute bottom-0 right-2 transform translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
      </div>
      
      <!-- ボタンコンテンツ -->
      <button 
        @click="goToRoom"
        class="absolute inset-0 flex items-center justify-center group"
        title="さのすけの様子を見る"
      >
        <!-- 時間表示（小さく） -->
        <div class="absolute -top-1 -right-1 bg-white text-[#aa7748] text-xs px-1.5 py-0.5 rounded-full font-medium animate-pulse">
          {{ currentTimeFormatted }}
        </div>
      </button>
      
      <!-- ホバー時の詳細表示 -->
      <div class="absolute bottom-full right-0 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div class="bg-[#8a5f3a] text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg animate-fade-in">
          <div class="font-medium mb-1">さのすけの様子</div>
          <div class="text-xs opacity-80">{{ timeSlotDescription }}</div>
          <div class="text-xs opacity-60 mt-1">{{ timeSlotEmoji }}</div>
        </div>
        <!-- 矢印 -->
        <div class="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[#8a5f3a]"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useTimeSlot } from '@/composables/useTimeSlot'

const router = useRouter()
const route = useRoute()

// 時間帯システムを使用
const { currentTime, timeSlot, timeSlotDescription, timeSlotContent, updateTime } = useTimeSlot()

// 現在の動画を取得
const currentVideo = computed(() => {
  const videos = timeSlotContent.value.videos
  return videos.length > 0 ? videos[0] : null
})

// 現在時刻をフォーマット
const currentTimeFormatted = computed(() => {
  return currentTime.value.toLocaleTimeString('ja-JP', {
    hour: '2-digit',
    minute: '2-digit'
  })
})

// 時間帯別の絵文字
const timeSlotEmoji = computed(() => {
  const emojis = {
    morning: '🌅',
    afternoon: '🎮',
    evening: '🌆',
    night: '🌙'
  }
  return emojis[timeSlot.value]
})

// ROOMページに遷移
const goToRoom = () => {
  router.push('/room')
}

// ROOMページ以外でのみ表示
const shouldShow = computed(() => {
  return route.name !== 'room'
})

onMounted(() => {
  // 時間を更新
  updateTime()
  
  // 1分ごとに時間を更新
  const timeInterval = setInterval(updateTime, 60000)
  
  // クリーンアップ
  onUnmounted(() => {
    clearInterval(timeInterval)
  })
})
</script>

<style scoped>
/* 浮遊アニメーション */
@keyframes float {
  0%, 100% { 
    transform: translateY(0px) rotate(0deg); 
  }
  25% { 
    transform: translateY(-2px) rotate(0.5deg); 
  }
  50% { 
    transform: translateY(-4px) rotate(0deg); 
  }
  75% { 
    transform: translateY(-2px) rotate(-0.5deg); 
  }
}

/* フェードインアニメーション */
@keyframes fade-in {
  from { 
    opacity: 0; 
    transform: translateY(10px) scale(0.9); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0px) scale(1); 
  }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}

/* ホバー時の拡大効果 */
button:hover .animate-float {
  animation-duration: 3s;
}
</style> 