<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import HeroSlider from '@/components/HeroSlider.vue'

const router = useRouter()

// ヒーロースライダーのスライドデータ
const heroSlides = ref([
  {
    image: '/images/works/sano-beach.png'
  },
  {
    image: '/images/works/sano-reading.png'
  },
  {
    image: '/images/works/sano-cooking.png'
  },
  {
    image: '/images/works/sano-kakigori.png'
  }
])

// スライド変更時の処理
const handleSlideChange = ({ currentSlide, slide }) => {
  console.log('スライドが変更されました:', currentSlide + 1)
}
</script>

<template>
  <div>
    <!-- ヒーロースライダー -->
    <HeroSlider 
      :slides="heroSlides"
      :autoplay-interval="6000"
      :show-progress-indicator="true"
      :autoplay="true"
      @slide-change="handleSlideChange"
    />
  </div>
</template>

<style scoped>
/* ヒーロースライダーのカスタムスタイル */
:deep(.hero-slider) {
  --text-light: #ffffff;
  --gradient-primary: linear-gradient(135deg, #f59e0b, #d97706);
}
</style>


