<template>
  <div>
    <div class="w-full px-4 py-8 md:py-12">
      <h1 class="text-lg md:text-xl font-bold mb-6 text-center">WORKS</h1>
      
      <!-- レスポンシブグリッドレイアウト -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(250px,300px))] gap-4 justify-center">
        <div 
          v-for="(work, index) in works" 
          :key="work.id"
          class="w-full"
        >
          <div 
            class="relative group cursor-pointer transform hover:scale-105 transition-all duration-300"
            @click="openLightbox(index)"
          >
            <!-- 画像 -->
            <img 
              :src="work.image" 
              :alt="work.title"
              class="w-full rounded-lg"
              loading="lazy"
            />
            
            <!-- オーバーレイ -->
            <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 rounded-lg">
              <div class="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
                <div class="text-white">
                  <h3 class="font-medium text-sm mb-1">{{ work.title }}</h3>
                  <p class="text-xs opacity-90">{{ work.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ライトボックス -->
    <div 
      v-if="lightboxOpen" 
      class="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4"
      @click="closeLightbox"
    >
      <div class="relative max-w-6xl max-h-full w-full flex flex-col items-center" @click.stop>
        <!-- 閉じるボタン -->
        <button 
          @click="closeLightbox"
          class="absolute top-4 right-4 text-white text-2xl hover:opacity-70 transition-opacity z-10 bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center"
        >
          ✕
        </button>
        
        <!-- 画像 -->
        <div class="flex items-center justify-center mb-6">
          <img 
            :src="currentWork.image" 
            :alt="currentWork.title"
            class="max-w-full max-h-[60vh] object-contain rounded-lg"
          />
        </div>
        
        <!-- ナビゲーションボタン -->
        <button 
          v-if="currentIndex > 0"
          @click.stop="previousImage"
          class="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-3xl hover:opacity-70 transition-opacity bg-black bg-opacity-50 rounded-full w-12 h-12 flex items-center justify-center"
        >
          ‹
        </button>
        <button 
          v-if="currentIndex < works.length - 1"
          @click.stop="nextImage"
          class="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-3xl hover:opacity-70 transition-opacity bg-black bg-opacity-50 rounded-full w-12 h-12 flex items-center justify-center"
        >
          ›
        </button>
        
        <!-- 画像情報（画像の外） -->
        <div class="text-center text-white max-w-2xl">
          <h3 class="text-xl font-semibold mb-2">{{ currentWork.title }}</h3>
          <p class="text-sm mb-6 opacity-90">{{ currentWork.description }}</p>
          
          <!-- SNSシェアボタン -->
          <div class="flex justify-center space-x-4">
            <button 
              @click.stop="shareToTwitter"
              class="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all duration-300"
              title="Twitterでシェア"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </button>
            <button 
              @click.stop="shareToFacebook"
              class="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all duration-300"
              title="Facebookでシェア"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </button>
            <button 
              @click.stop="shareToInstagram"
              class="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all duration-300"
              title="Instagramでシェア"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const lightboxOpen = ref(false)
const currentIndex = ref(0)

const works = ref([
  {
    id: 1,
    title: "Sano Cooking",
    description: "料理に没頭する瞬間 - 日常の美しさを捉えた作品",
    image: "/images/works/sano-cooking.png"
  },
  {
    id: 2,
    title: "Sano Reading",
    description: "読書の時間 - 静寂と知識の世界に浸る瞬間",
    image: "/images/works/sano-reading.png"
  },
  {
    id: 3,
    title: "Sano Kakigori",
    description: "かき氷を楽しむ夏の日 - 涼しさと甘さの記憶",
    image: "/images/works/sano-kakigori.png"
  },
  {
    id: 4,
    title: "Sano Mushitori",
    description: "虫取りの季節 - 子供時代の冒険心を描く",
    image: "/images/works/sano-mushitori.png"
  },
  {
    id: 5,
    title: "Sano Beach",
    description: "海辺の風景 - 波の音と潮の香りを感じる作品",
    image: "/images/works/sano-beach.png"
  },
  {
    id: 6,
    title: "Sano Mushitori Ready",
    description: "虫取りの準備 - 期待に胸を膨らませる瞬間",
    image: "/images/works/sano-mushitori-ready.png"
  },
  {
    id: 7,
    title: "Sano Suibun",
    description: "水墨画風の作品 - 伝統的な技法とモダンな表現の融合",
    image: "/images/works/sano-suibun.jpg"
  },
  {
    id: 8,
    title: "Sano Summer",
    description: "夏の風景画 - 光と影の美しい調和",
    image: "/images/works/sano-summer_250630.PNG"
  },
  {
    id: 9,
    title: "Enjoy The Ride",
    description: "冒険の旅 - 自由な表現とダイナミックな構図",
    image: "/images/works/sano-enjoy-the-ride.PNG"
  },
  {
    id: 10,
    title: "Rainy Day",
    description: "雨の日の情景 - 情緒豊かな雰囲気の表現",
    image: "/images/works/sano-rainy_250625.jpg"
  },
  {
    id: 11,
    title: "Bone 1",
    description: "骨のシリーズ1 - 生命と死の深いテーマ",
    image: "/images/works/sano-bone1_250624.jpg"
  },
  {
    id: 12,
    title: "Bone 2",
    description: "骨のシリーズ2 - 解剖学的な美しさの追求",
    image: "/images/works/sano-bone2_250624.jpg"
  },
  {
    id: 13,
    title: "Summer Sample",
    description: "夏のサンプル作品 - 季節感のある色彩表現",
    image: "/images/works/sano-summer-sample.png"
  }
])

const currentWork = computed(() => works.value[currentIndex.value])

const openLightbox = (index) => {
  currentIndex.value = index
  lightboxOpen.value = true
}

const closeLightbox = () => {
  lightboxOpen.value = false
}

const previousImage = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const nextImage = () => {
  if (currentIndex.value < works.value.length - 1) {
    currentIndex.value++
  }
}

const shareToTwitter = () => {
  const url = encodeURIComponent(window.location.href)
  const text = encodeURIComponent(`${currentWork.value.title} - ${currentWork.value.description}`)
  window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank')
}

const shareToFacebook = () => {
  const url = encodeURIComponent(window.location.href)
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank')
}

const shareToInstagram = () => {
  // Instagramは直接シェアできないため、コピー機能を提供
  const text = `${currentWork.value.title} - ${currentWork.value.description}\n${window.location.href}`
  navigator.clipboard.writeText(text).then(() => {
    alert('Instagram用のテキストをコピーしました。Instagramアプリで貼り付けてください。')
  })
}

// キーボードナビゲーション
const handleKeydown = (event) => {
  if (!lightboxOpen.value) return
  
  switch (event.key) {
    case 'Escape':
      closeLightbox()
      break
    case 'ArrowLeft':
      previousImage()
      break
    case 'ArrowRight':
      nextImage()
      break
  }
}

// キーボードイベントリスナーを追加
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script> 