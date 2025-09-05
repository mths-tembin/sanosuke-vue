# Vue Hero Slider

A beautiful and customizable Vue.js hero slider component with circular progress indicator and next image preview.

## ✨ Features

- 🎯 **Automatic Playback**: Smooth auto-sliding with customizable intervals
- 🔄 **Circular Progress**: Visual progress indicator with next image preview
- 📱 **Responsive Design**: Mobile-first responsive design
- 🎨 **Customizable**: Easy to customize colors, timing, and behavior
- ⚡ **Performance**: Optimized with image preloading and smooth animations
- 🎪 **Events**: Built-in event handling for slide changes and actions

## 🚀 Installation

### NPM
```bash
npm install vue-hero-slider
```

### Yarn
```bash
yarn add vue-hero-slider
```

### CDN
```html
<script src="https://unpkg.com/vue-hero-slider/dist/vue-hero-slider.umd.js"></script>
```

## 📖 Usage

### Basic Usage

```vue
<template>
  <div>
    <HeroSlider :slides="slides" />
  </div>
</template>

<script>
import { HeroSlider } from 'vue-hero-slider'

export default {
  components: {
    HeroSlider
  },
  data() {
    return {
      slides: [
        {
          title: 'Welcome to Our Site',
          description: 'Discover amazing content and services',
          image: 'https://example.com/image1.jpg',
          buttonText: 'Learn More',
          action: 'learn-more'
        },
        {
          title: 'Our Services',
          description: 'Professional solutions for your needs',
          image: 'https://example.com/image2.jpg',
          buttonText: 'View Services',
          action: 'view-services'
        }
      ]
    }
  }
}
</script>
```

### Global Registration

```javascript
import { createApp } from 'vue'
import HeroSliderPlugin from 'vue-hero-slider'
import App from './App.vue'

const app = createApp(App)
app.use(HeroSliderPlugin)
app.mount('#app')
```

## 🎛️ Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `slides` | Array | `[]` | Array of slide objects (required) |
| `autoplayInterval` | Number | `5000` | Auto-play interval in milliseconds |
| `showProgressIndicator` | Boolean | `true` | Show/hide the circular progress indicator |
| `autoplay` | Boolean | `true` | Enable/disable auto-play |
| `cssPrefix` | String | `'hero-slider'` | CSS variable prefix for customization |

## 📋 Slide Object Structure

```javascript
{
  title: 'Slide Title',           // Required: Main heading
  description: 'Slide description', // Required: Subtitle text
  image: 'image-url.jpg',         // Required: Background image URL
  buttonText: 'Click Me',         // Optional: Button text (button hidden if not provided)
  action: 'custom-action'         // Optional: Action identifier for event handling
}
```

## 🎪 Events

### slide-change
Fired when a slide changes (automatically or manually).

```vue
<HeroSlider 
  :slides="slides" 
  @slide-change="handleSlideChange"
/>

<script>
export default {
  methods: {
    handleSlideChange({ currentSlide, slide }) {
      console.log('Current slide:', currentSlide)
      console.log('Slide data:', slide)
    }
  }
}
</script>
```

### action
Fired when a slide button is clicked.

```vue
<HeroSlider 
  :slides="slides" 
  @action="handleAction"
/>

<script>
export default {
  methods: {
    handleAction({ action, slide }) {
      console.log('Action:', action)
      console.log('Slide:', slide)
      
      switch (action) {
        case 'learn-more':
          // Handle learn more action
          break
        case 'view-services':
          // Handle view services action
          break
      }
    }
  }
}
</script>
```

## 🎨 Customization

### CSS Variables

The component uses CSS variables for easy customization. You can override these in your CSS:

```css
:root {
  /* Text colors */
  --text-light: #ffffff;
  
  /* Gradients */
  --gradient-primary: linear-gradient(135deg, #06b6d4, #3b82f6);
  
  /* Overlay colors */
  --overlay-dark: rgba(10, 26, 46, 0.7);
  --overlay-medium: rgba(10, 26, 46, 0.5);
  --overlay-light: rgba(10, 26, 46, 0.3);
}
```

### Custom Styling

You can also customize the component with scoped styles:

```vue
<style scoped>
.hero-slider {
  /* Custom height */
  height: 80vh;
}

.slide-title {
  /* Custom title styling */
  font-size: 4rem;
  font-family: 'Your Custom Font', sans-serif;
}

.btn-primary {
  /* Custom button styling */
  background: linear-gradient(135deg, #ff6b6b, #ee5a24);
}
</style>
```

## 🔧 Methods

### goToSlide(index)
Manually navigate to a specific slide.

```vue
<template>
  <div>
    <HeroSlider ref="heroSlider" :slides="slides" />
    <button @click="goToFirstSlide">Go to First Slide</button>
  </div>
</template>

<script>
export default {
  methods: {
    goToFirstSlide() {
      this.$refs.heroSlider.goToSlide(0)
    }
  }
}
</script>
```

## 📱 Responsive Design

The component is fully responsive and includes:

- **Mobile (≤480px)**: Optimized layout with smaller text and buttons
- **Tablet (≤768px)**: Adjusted spacing and sizing
- **Desktop (>768px)**: Full-size layout with optimal spacing

## 🎯 Examples

### Minimal Setup
```vue
<template>
  <HeroSlider :slides="slides" />
</template>

<script>
export default {
  data() {
    return {
      slides: [
        {
          title: 'Simple Slide',
          description: 'Just the basics',
          image: '/path/to/image.jpg'
        }
      ]
    }
  }
}
</script>
```

### Custom Configuration
```vue
<template>
  <HeroSlider 
    :slides="slides"
    :autoplay-interval="3000"
    :show-progress-indicator="false"
    @slide-change="onSlideChange"
    @action="onAction"
  />
</template>
```

### With Navigation
```vue
<template>
  <div>
    <HeroSlider ref="slider" :slides="slides" />
    <div class="navigation">
      <button @click="prevSlide">Previous</button>
      <button @click="nextSlide">Next</button>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    prevSlide() {
      const current = this.$refs.slider.currentSlide
      const total = this.slides.length
      const prev = current === 0 ? total - 1 : current - 1
      this.$refs.slider.goToSlide(prev)
    },
    nextSlide() {
      const current = this.$refs.slider.currentSlide
      const next = (current + 1) % this.slides.length
      this.$refs.slider.goToSlide(next)
    }
  }
}
</script>
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Vue.js 3
- Inspired by modern web design trends
- Optimized for performance and user experience
