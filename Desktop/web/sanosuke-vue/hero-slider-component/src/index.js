import HeroSlider from './HeroSlider.vue'

// コンポーネントを直接エクスポート
export { HeroSlider }

// コンポーネントをインストールするためのプラグイン
const HeroSliderPlugin = {
  install: (app, options = {}) => {
    app.component('HeroSlider', HeroSlider)
  }
}

// デフォルトエクスポート（プラグイン）
export default HeroSliderPlugin
