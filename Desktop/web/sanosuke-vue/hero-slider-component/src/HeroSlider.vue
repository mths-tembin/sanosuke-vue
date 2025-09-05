<template>
  <section class="hero-slider">
    <!-- スライダーコンテナ -->
    <div class="slider-container" ref="sliderContainer">
      <div 
        class="slide" 
        v-for="(slide, index) in slides" 
        :key="index"
        :class="{ 'active': currentSlide === index }"
        :style="{ backgroundImage: `url(${slide.image})` }"
      >
        <div class="slide-overlay">
          <div class="slide-content">
            <h1 class="slide-title">{{ slide.title }}</h1>
            <p class="slide-description">{{ slide.description }}</p>
            <div class="slide-actions" v-if="slide.buttonText">
              <button class="btn-primary" @click="handleAction(slide.action, slide)">
                {{ slide.buttonText }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- ローディングアニメーション -->
    <div class="loading-indicator" v-if="showProgressIndicator">
      <div class="loading-spinner">
        <div class="next-image-preview" :style="{ backgroundImage: `url(${nextSlideImage})` }"></div>
        <svg viewBox="0 0 100 100" class="progress-ring">
          <circle cx="50" cy="50" r="45" stroke="rgba(255, 255, 255, 0.2)" stroke-width="3" fill="none" class="progress-ring-back"/>
          <circle cx="50" cy="50" r="45" stroke="var(--text-light)" stroke-width="3" fill="none" class="progress-ring-front" ref="progressCircle"/>
        </svg>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroSlider',
  props: {
    // スライドデータ
    slides: {
      type: Array,
      required: true,
      default: () => []
    },
    // 自動再生の間隔（ミリ秒）
    autoplayInterval: {
      type: Number,
      default: 5000
    },
    // プログレスインジケーターを表示するか
    showProgressIndicator: {
      type: Boolean,
      default: true
    },
    // 自動再生を有効にするか
    autoplay: {
      type: Boolean,
      default: true
    },
    // カスタムCSS変数のプレフィックス
    cssPrefix: {
      type: String,
      default: 'hero-slider'
    }
  },
  data() {
    return {
      currentSlide: 0,
      progressAnimationId: null
    }
  },
  computed: {
    nextSlideIndex() {
      return (this.currentSlide + 1) % this.slides.length
    },
    nextSlideImage() {
      return this.slides[this.nextSlideIndex]?.image || ''
    }
  },
  mounted() {
    this.initProgressBar()
    if (this.autoplay) {
      this.startAutoplay()
    }
    this.preloadNextImage()
  },
  beforeUnmount() {
    this.stopAutoplay()
    if (this.progressAnimationId) {
      cancelAnimationFrame(this.progressAnimationId)
    }
  },
  methods: {
    async nextSlide() {
      // 進行中のプログレスアニメーションを停止
      if (this.progressAnimationId) {
        cancelAnimationFrame(this.progressAnimationId)
        this.progressAnimationId = null
      }
      
      // 次のスライドの画像をプリロード
      await this.preloadImage(this.nextSlideImage)
      
      // スライドを切り替え
      this.currentSlide = this.nextSlideIndex
      
      // 新しいプログレスアニメーションを開始
      if (this.autoplay) {
        this.startAutoProgressAnimation()
      }
      
      // スライド変更イベントを発火
      this.$emit('slide-change', {
        currentSlide: this.currentSlide,
        slide: this.slides[this.currentSlide]
      })
    },
    
    preloadImage(src) {
      return new Promise((resolve) => {
        if (!src) {
          resolve()
          return
        }
        const img = new Image()
        img.onload = () => resolve()
        img.onerror = () => resolve()
        img.src = src
      })
    },
    
    async preloadNextImage() {
      await this.preloadImage(this.nextSlideImage)
    },
    
    startAutoplay() {
      if (this.showProgressIndicator) {
        this.startAutoProgressAnimation()
      } else {
        // プログレスインジケーターがない場合は通常のインターバル
        this.autoplayIntervalId = setInterval(() => {
          this.nextSlide()
        }, this.autoplayInterval)
      }
    },
    
    stopAutoplay() {
      if (this.progressAnimationId) {
        cancelAnimationFrame(this.progressAnimationId)
        this.progressAnimationId = null
      }
      if (this.autoplayIntervalId) {
        clearInterval(this.autoplayIntervalId)
        this.autoplayIntervalId = null
      }
    },
    
    handleAction(action, slide) {
      // アクションイベントを発火
      this.$emit('action', { action, slide })
    },
    
    initProgressBar() {
      const circle = this.$refs.progressCircle
      if (circle) {
        const radius = 45
        const circumference = 2 * Math.PI * radius
        circle.style.strokeDasharray = circumference
        circle.style.strokeDashoffset = circumference
      }
    },
    
    startAutoProgressAnimation() {
      // 既存のアニメーションを停止
      if (this.progressAnimationId) {
        cancelAnimationFrame(this.progressAnimationId)
        this.progressAnimationId = null
      }
      
      const circle = this.$refs.progressCircle
      if (circle) {
        const radius = 45
        const circumference = 2 * Math.PI * radius
        
        // プログレスバーを確実に0%にリセット
        circle.style.transition = 'none'
        circle.style.strokeDashoffset = circumference
        
        // transitionを復活させる
        setTimeout(() => {
          circle.style.transition = 'stroke-dashoffset 0.1s ease'
        }, 10)
        
        // 少し待ってからアニメーション開始（リセットを確実にする）
        setTimeout(() => {
          let progress = 0
          const duration = this.autoplayInterval
          const interval = 16 // 60fps
          
          const animate = () => {
            // アニメーションが停止されている場合は終了
            if (!this.progressAnimationId) {
              return
            }
            
            progress += interval / duration
            if (progress <= 1) {
              const offset = circumference * (1 - progress)
              circle.style.strokeDashoffset = offset
              this.progressAnimationId = requestAnimationFrame(animate)
            } else {
              // プログレスバーが100%になったら次のスライドに移動
              this.progressAnimationId = null
              this.nextSlide()
            }
          }
          
          // アニメーション開始
          this.progressAnimationId = requestAnimationFrame(animate)
        }, 50)
      }
    },
    
    resetLoadingAnimation() {
      if (this.progressAnimationId) {
        cancelAnimationFrame(this.progressAnimationId)
        this.progressAnimationId = null
      }
      
      const circle = this.$refs.progressCircle
      if (circle) {
        const radius = 45
        const circumference = 2 * Math.PI * radius
        circle.style.strokeDashoffset = circumference
      }
    },
    
    // 手動でスライドを切り替える
    goToSlide(index) {
      if (index >= 0 && index < this.slides.length && index !== this.currentSlide) {
        this.currentSlide = index
        this.resetLoadingAnimation()
        if (this.autoplay) {
          this.startAutoProgressAnimation()
        }
        this.$emit('slide-change', {
          currentSlide: this.currentSlide,
          slide: this.slides[this.currentSlide]
        })
      }
    }
  }
}
</script>

<style scoped>
.hero-slider {
  position: relative;
  height: 100vh;
  overflow: hidden;
}

.slider-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0;
  transform: scale(1.1);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide.active {
  opacity: 1;
  transform: scale(1);
}

.slide-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(10, 26, 46, 0.7) 0%,
    rgba(10, 26, 46, 0.5) 50%,
    rgba(10, 26, 46, 0.3) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
}

.slide-content {
  text-align: center;
  color: var(--text-light, #ffffff);
  max-width: 800px;
  padding: 2rem;
  animation: slideInUp 1s ease-out;
}

.slide-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: var(--gradient-primary, linear-gradient(135deg, #06b6d4, #3b82f6));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.slide-description {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  line-height: 1.6;
}

.slide-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn-primary {
  background: var(--gradient-primary, linear-gradient(135deg, #06b6d4, #3b82f6));
  color: var(--text-light, #ffffff);
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(6, 182, 212, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(6, 182, 212, 0.4);
}

/* ローディングアニメーション */
.loading-indicator {
  position: absolute;
  bottom: 2rem;
  left: 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  z-index: 20;
  animation: slideInLeft 0.5s ease-out;
}

.loading-spinner {
  position: relative;
  width: 160px;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.progress-ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.progress-ring-back {
  stroke-dasharray: 283;
  stroke-dashoffset: 0;
}

.progress-ring-front {
  stroke-dasharray: 283;
  stroke-dashoffset: 283;
  transition: stroke-dashoffset 0.1s ease;
}

.next-image-preview {
  position: absolute;
  top: 10%;
  left: 10%;
  width: 80%;
  height: 80%;
  background-size: cover;
  background-position: center;
  border-radius: 50%;
  opacity: 0.8;
  z-index: 1;
  animation: pulse 2s ease-in-out infinite;
  box-sizing: border-box;
}

/* アニメーション */
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes pulse {
  0%, 100% { opacity: 0.8; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.05); }
}

/* レスポンシブ */
@media (max-width: 768px) {
  .slide-title {
    font-size: 2.5rem;
  }
  
  .slide-description {
    font-size: 1rem;
  }
  
  .loading-indicator {
    bottom: 1rem;
    left: 1rem;
  }
  
  .loading-spinner {
    width: 80px;
    height: 80px;
  }
}

@media (max-width: 480px) {
  .slide-title {
    font-size: 2rem;
  }
  
  .slide-content {
    padding: 1rem;
  }
  
  .slide-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-primary {
    width: 100%;
    max-width: 250px;
  }
}
</style>
