<template>
  <div class="video-container">
    <video
      ref="videoRef"
      :src="videoSrc"
      class="room-video"
      autoplay
      loop
      muted
      playsinline
      @loadeddata="onVideoLoaded"
      @error="onVideoError"
    ></video>
    
    <!-- ローディング表示 -->
    <div v-if="loading" class="loading-overlay">
      <div class="loading-spinner"></div>
      <p>読み込み中...</p>
    </div>
    
    <!-- エラー表示 -->
    <div v-if="error" class="error-overlay">
      <p>動画の読み込みに失敗しました</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  videoSrc: {
    type: String,
    required: true
  }
})

const videoRef = ref(null)
const loading = ref(true)
const error = ref(false)

const onVideoLoaded = () => {
  loading.value = false
  error.value = false
}

const onVideoError = () => {
  loading.value = false
  error.value = true
}

// 動画ソースが変更された時の処理
watch(() => props.videoSrc, () => {
  loading.value = true
  error.value = false
})
</script>

<style scoped>
.video-container {
  position: relative;
  width: 100%;
  height: 100%;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
}

.room-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.7);
  color: white;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top: 3px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.8);
  color: white;
}
</style> 