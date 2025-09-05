<template>
  <div class="handshake-game">
    <div v-if="showGuide" class="game-guide-overlay">
      <div class="guide-content">
        <h3>握手ゲームの遊び方</h3>
        <ul>
          <li>「さのすけ」が寝入ったらリズムに合わせて握手！</li>
          <li>「1、2、3、ハイ！」のタイミングでボタンを押そう</li>
          <li>タイミングが合えば高得点＆コンボ！</li>
          <li>30秒でスコアを競おう</li>
        </ul>
        <button @click="closeGuide" class="start-btn">ゲーム開始</button>
      </div>
    </div>
    <!-- 既存のゲーム画面 -->
    <div class="game-area" v-if="!showGuide">
      <!-- 背景画像（shaking-2/3 or fail） -->
      <img v-if="phase === 'rhythm' && !showFailShake" :src="`/images/room/hand-shake/shake-${shakeImgStep}.png`" class="main-bg-image" alt="shaking" />
      <img v-else-if="showFailShake" src="/images/room/hand-shake/fale-shake.png" class="main-bg-image" alt="fail shake" />
      <img v-else src="/images/room/hand-shake/shake-waiting.png" class="main-bg-image" alt="default" />
      <!-- タイミング失敗時のfale-shake重ね表示 -->
      <img v-if="showFailShake" src="/images/room/hand-shake/fale-shake.png" class="fail-shake overlay" alt="fail shake" />
      <!-- カウントダウン -->
      <div v-if="phase === 'countdown'" class="countdown-text overlay">{{ countdownText }}</div>
      <!-- カウント -->
      <div v-if="phase === 'rhythm'" class="count-text overlay">
        <span v-if="rhythmStep === 0">1</span>
        <span v-else-if="rhythmStep === 1">2</span>
        <span v-else-if="rhythmStep === 2">3</span>
        <span v-else-if="rhythmStep === 3">ハイ！</span>
      </div>
      <!-- スコア・コンボ・タイマー -->
      <div class="game-stats overlay">
        <div class="stat">
          <div class="stat-label">SCORE</div>
          <div class="stat-value">{{ scoreStr }}</div>
        </div>
        <div class="stat">
          <div class="stat-label">COMBO</div>
          <div class="stat-value">x{{ combo }}</div>
        </div>
        <div class="stat">
          <div class="stat-label">TIME</div>
          <div class="stat-value">{{ timeStr }}</div>
        </div>
      </div>
      <!-- ハートエフェクト -->
      <img v-if="showHeart" src="/images/room/hand-shake/score_heart.png" class="score-heart overlay" alt="score heart" />
      <!-- 怒りマーク -->
      <img v-if="isAngry" src="/images/room/hand-shake/fele_angry.png" class="angry-mark overlay" alt="angry mark" />
      <!-- 握手ボタン -->
      <div class="shake-btn-wrap overlay">
        <button class="shake-btn" :disabled="!canShake" @click="onShakeBtn">
          握手！
          <span v-if="phase === 'rhythm' && rhythmStep === 3" class="ripple"></span>
        </button>
      </div>
      <!-- zzz...アニメーション（常に左下） -->
      <div class="zzz-wrap-bottom overlay">
        <span class="zzz-text">{{ zzzText }}</span>
      </div>
    </div>
    <!-- ゲーム結果オーバーレイ -->
    <div v-if="phase === 'result' && resultOverlay" class="result-overlay">
      <div class="result-modal">
        <h3>ゲーム終了！</h3>
        <p>スコア: {{ score }}</p>
        <p>最大コンボ: {{ maxCombo }}</p>
        <div class="result-buttons">
          <button @click="restartGame" class="restart-btn">もう一度遊ぶ</button>
          <button @click="backToSelection" class="back-btn">ゲーム選択に戻る</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
const emit = defineEmits(['game-end'])

function playSE(filename) {
  const audio = new Audio(`/images/room/hand-shake/se/${filename}`)
  audio.currentTime = 0
  audio.play()
}

// --- 状態管理 ---
const phase = ref('guide') // guide, countdown, rhythm, result
const countdownText = ref('')
const zzzText = ref('')
const rhythmStep = ref(0) // 0:1, 1:2, 2:3, 3:ハイ！
const shakeImgStep = ref(2) // 2 or 3
const canShake = ref(false)
const score = ref(0)
const combo = ref(0)
const maxCombo = ref(0)
const timeLeft = ref(30)
const isAngry = ref(false)
const showHeart = ref(false)
const gameOver = ref(false)
const showGuide = ref(true)
const resultOverlay = ref(false)
const showFailShake = ref(false)

let countdownTimer = null
let zzzTimer = null
let rhythmTimer = null
let gameTimer = null
let failTimeout = null
let heartTimeout = null
let lastLevelSE = 0

const scoreStr = computed(() => score.value.toString().padStart(6, '0'))
const timeStr = computed(() => '00:' + timeLeft.value.toString().padStart(3, '0'))

function closeGuide() {
  phase.value = 'countdown'
  showGuide.value = false
  startCountdown()
  startZZZAnim()
}

function startCountdown() {
  const arr = ['3', '2', '1', 'START!']
  let idx = 0
  countdownText.value = arr[idx]
  // 最初の「3」でもSEを鳴らす
  playSE('rhytm3.mp3')
  countdownTimer = setInterval(() => {
    idx++
    if (idx < arr.length) {
      countdownText.value = arr[idx]
      if (idx === 1) playSE('rhytm2.mp3')
      if (idx === 2) playSE('rhytm1.mp3')
      if (idx === 3) playSE('start.mp3')
    } else {
      clearInterval(countdownTimer)
      countdownText.value = ''
      phase.value = 'rhythm'
      startRhythmGame()
      startGameTimer()
    }
  }, 500)
}

function startZZZAnim() {
  const zzzArr = ['z', 'zZ', 'zzZ', 'zzZ...']
  let idx = 0
  zzzText.value = zzzArr[idx]
  zzzTimer = setInterval(() => {
    idx = (idx + 1) % zzzArr.length
    zzzText.value = zzzArr[idx]
  }, 250)
}

function startRhythmGame() {
  canShake.value = true
  rhythmStep.value = -1
  shakeImgStep.value = 2
  nextRhythmStep()
}

function startGameTimer() {
  gameTimer = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      endGame()
    }
  }, 1000)
}

function nextRhythmStep() {
  if (phase.value !== 'rhythm') return
  rhythmStep.value = (rhythmStep.value + 1) % 4
  shakeImgStep.value = shakeImgStep.value === 2 ? 3 : 2
  // SE再生
  if (rhythmStep.value === 0) playSE('rhytm1.mp3')
  if (rhythmStep.value === 1) playSE('rhytm2.mp3')
  if (rhythmStep.value === 2) playSE('rhytm3.mp3')
  if (rhythmStep.value === 3) playSE('rhytm4.mp3')
  // レベルアップSE
  if ((timeLeft.value === 21 || timeLeft.value === 11) && lastLevelSE !== timeLeft.value) {
    playSE('level-up.mp3')
    lastLevelSE = timeLeft.value
  }
  // テンポ切り替え
  let interval = 500
  if (timeLeft.value <= 20 && timeLeft.value > 10) interval = 400
  if (timeLeft.value <= 10) interval = 300
  rhythmTimer = setTimeout(nextRhythmStep, interval)
}

function onShakeBtn() {
  playSE('button2.mp3')
  if (phase.value !== 'rhythm' || !canShake.value) return
  if (rhythmStep.value === 3) {
    // 「ハイ！」のタイミング
    // ぴったり: 0.0〜0.2秒, 少しズレ: 0.2〜0.5秒
    // 今回は「ハイ！」の0.5秒間を許容、0.2秒以内なら100点、それ以外は50点
    let point = 50
    if (performance.now() % 500 < 200) point = 100
    if (combo.value >= 2) point = 200
    score.value += point
    combo.value++
    maxCombo.value = Math.max(maxCombo.value, combo.value)
    showHeart.value = true
    if (heartTimeout) clearTimeout(heartTimeout)
    heartTimeout = setTimeout(() => { showHeart.value = false }, 600)
  } else {
    // タイミング外し
    playSE('nyan.mp3')
    showFailShake.value = true
    isAngry.value = true
    combo.value = 0
    if (failTimeout) clearTimeout(failTimeout)
    failTimeout = setTimeout(() => {
      showFailShake.value = false
      isAngry.value = false
    }, 500)
  }
}

function endGame() {
  playSE('cheer.mp3')
  phase.value = 'result'
  gameOver.value = true
  canShake.value = false
  resultOverlay.value = true
  clearAllTimers()
}

function restartGame() {
  clearAllTimers()
  // 全状態リセット
  phase.value = 'guide'
  showGuide.value = true
  countdownText.value = ''
  zzzText.value = ''
  rhythmStep.value = 0
  shakeImgStep.value = 2
  canShake.value = false
  score.value = 0
  combo.value = 0
  maxCombo.value = 0
  timeLeft.value = 30
  isAngry.value = false
  showHeart.value = false
  gameOver.value = false
  resultOverlay.value = false
  showFailShake.value = false
  lastLevelSE = 0
}

function backToSelection() {
  clearAllTimers()
  emit('game-end')
}

function clearAllTimers() {
  if (countdownTimer) clearInterval(countdownTimer)
  if (zzzTimer) clearInterval(zzzTimer)
  if (rhythmTimer) clearTimeout(rhythmTimer)
  if (gameTimer) clearInterval(gameTimer)
  if (failTimeout) clearTimeout(failTimeout)
  if (heartTimeout) clearTimeout(heartTimeout)
}

onUnmounted(clearAllTimers)
</script>

<style scoped>
.handshake-game {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-main, #c1b8ac);
  border-radius: var(--radius-lg, 24px);
  padding: 2rem;
  color: var(--color-secondary, #3f3b35);
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
}
.game-area {
  width: 100%;
  max-width: 900px;
  aspect-ratio: 16/9;
  background: var(--color-bg-accent, #d1ccbe);
  border-radius: var(--radius-lg, 24px);
  margin-bottom: 2rem;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  min-height: 320px;
  box-shadow: var(--shadow-card, 0 4px 24px rgba(0,0,0,0.08));
}
.main-bg-image {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  object-fit: cover;
  z-index: 1;
  border-radius: var(--radius-lg, 24px);
  pointer-events: none;
  user-select: none;
}
.overlay {
  position: absolute;
  z-index: 2;
}
.game-stats {
  top: 24px;
  left: 0; right: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin: 0 48px;
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
  font-weight: 700;
  font-style: normal;
  color: var(--color-secondary, #3f3b35);
}
.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 120px;
}
.stat-label {
  font-size: 1.1rem;
  margin-bottom: 0.2em;
  color: var(--color-secondary, #3f3b35);
}
.stat-value {
  font-size: 2.2rem;
  letter-spacing: 0.1em;
  color: var(--color-secondary, #3f3b35);
}
.shake-btn-wrap {
  right: 40px;
  bottom: 40px;
}
.ripple {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 120px;
  height: 120px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 3px solid var(--color-accent, #4ade80);
  opacity: 0.7;
  pointer-events: none;
  animation: ripple-anim 0.5s linear;
  z-index: 4;
}
@keyframes ripple-anim {
  0% {
    transform: translate(-50%, -50%) scale(0.7);
    opacity: 0.7;
  }
  80% {
    opacity: 0.4;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.3);
    opacity: 0;
  }
}
.shake-btn {
  position: relative;
  background: var(--color-secondary, #3f3b35);
  color: white;
  border-radius: 50%;
  width: 80px;
  height: 80px;
  font-size: 1.2rem;
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
  font-weight: 700;
  border: none;
  box-shadow: var(--shadow-card, 0 4px 24px rgba(0,0,0,0.08));
  cursor: pointer;
  z-index: 3;
  transition: background 0.2s;
}
.shake-btn:active {
  background: var(--color-primary, #aa7748);
}
.shake-btn:disabled {
  background: #bbb;
  color: #fff;
  cursor: not-allowed;
}
.zzz-wrap {
  left: 60px;
  top: 30px;
  display: flex;
  align-items: center;
  z-index: 2;
}
.zzz-img {
  width: 48px;
  height: auto;
}
.zzz-dots {
  width: 24px;
  height: auto;
  margin-left: 4px;
}
.angry-mark {
  left: 120px;
  top: 30px;
  width: 40px;
  height: 40px;
  z-index: 2;
  pointer-events: none;
  user-select: none;
}
.score-heart {
  left: 180px;
  top: 60px;
  width: 36px;
  height: 36px;
  z-index: 2;
  pointer-events: none;
  animation: heartPop 0.6s;
}
@keyframes heartPop {
  0% { transform: scale(0.5); opacity: 0; }
  40% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(1); opacity: 0; }
}
.game-guide-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(255,255,255,0.92);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
}
.guide-content {
  background: var(--color-bg-card, #fff);
  border-radius: var(--radius-lg, 24px);
  box-shadow: var(--shadow-card, 0 4px 24px rgba(0,0,0,0.08));
  padding: 1.2rem 1.2rem 1.5rem 1.2rem;
  max-width: 400px;
  max-height: 90vh;
  overflow-y: auto;
  text-align: left;
  font-size: 1rem;
  color: var(--color-secondary, #3f3b35);
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
}
.guide-content h3 {
  font-size: 1.4rem;
  margin-bottom: 1rem;
  font-family: var(--font-h1, "annabelle", sans-serif);
  font-weight: 700;
  font-style: normal;
  color: var(--color-secondary, #3f3b35);
}
.guide-content ul {
  margin: 0 0 1.5rem 1.2em;
  padding: 0;
  list-style: disc;
}
.guide-content li {
  margin-bottom: 0.5em;
  color: var(--color-secondary, #3f3b35);
}
.guide-content .start-btn {
  display: block;
  margin: 2rem auto 0.5rem auto;
  background: var(--color-accent, #4ade80);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm, 8px);
  font-size: 1.1rem;
  font-weight: bold;
  padding: 0.7em 2em;
  cursor: pointer;
  transition: background 0.2s;
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
}
.guide-content .start-btn:hover {
  background: var(--color-primary, #aa7748);
}
.game-result {
  text-align: center;
  background: var(--color-bg-card, #fff);
  padding: 2rem;
  border-radius: var(--radius-md, 16px);
  margin-top: 2rem;
  color: var(--color-secondary, #3f3b35);
  box-shadow: var(--shadow-card, 0 4px 24px rgba(0,0,0,0.08));
}
.result-buttons {
  display: flex;
  gap: 1.5rem !important;
  justify-content: center;
  margin-top: 2rem;
}
.result-buttons button {
  margin: 0 0.75rem;
}
.restart-btn, .back-btn {
  background: var(--color-accent, #4ade80);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-sm, 8px);
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
}
.back-btn {
  background: var(--color-secondary, #3f3b35);
}
.restart-btn:hover {
  background: var(--color-primary, #aa7748);
  transform: translateY(-2px);
}
.back-btn:hover {
  background: var(--color-secondary, #3f3b35);
  opacity: 0.8;
  transform: translateY(-2px);
}
.count-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-size: 4rem;
  font-weight: bold;
  color: var(--color-secondary, #3f3b35);
  text-shadow: 0 2px 8px #fff, 0 0 16px #fff;
  z-index: 10;
  pointer-events: none;
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
}
.countdown-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-size: 4.5rem;
  font-weight: bold;
  color: var(--color-secondary, #3f3b35);
  text-shadow: 0 2px 8px #fff, 0 0 16px #fff;
  z-index: 20;
  pointer-events: none;
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
}
.result-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.7);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
}
.result-modal {
  background: var(--color-bg-card, #fff);
  border-radius: var(--radius-lg, 24px);
  box-shadow: var(--shadow-card, 0 4px 24px rgba(0,0,0,0.08));
  padding: 2rem 2.5rem;
  text-align: center;
  min-width: 280px;
  color: var(--color-secondary, #3f3b35);
}

.result-modal h3 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  color: var(--color-secondary, #3f3b35);
}

.result-modal p {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: var(--color-secondary, #3f3b35);
}

.zzz-text {
  font-size: 2.2rem;
  color: var(--color-secondary, #3f3b35);
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
  font-weight: bold;
  text-shadow: 0 2px 8px #fff, 0 0 16px #fff;
}
.zzz-wrap-bottom {
  position: absolute;
  left: 24px;
  bottom: 24px;
  transform: none;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: auto;
}
.fail-shake {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  object-fit: cover;
  z-index: 5;
  pointer-events: none;
  user-select: none;
}
@media (max-width: 768px) {
  .game-area {
    padding: 0;
    min-height: 180px;
  }
  .game-stats {
    margin: 0 12px;
    top: 8px;
  }
  .shake-btn-wrap {
    right: 10px;
    bottom: 10px;
  }
  .shake-btn {
    width: 56px;
    height: 56px;
    font-size: 1rem;
  }
  .zzz-wrap {
    left: 20px;
    top: 0px;
  }
  .zzz-img {
    width: 28px;
  }
  .zzz-dots {
    width: 14px;
  }
  .angry-mark {
    left: 30px;
    top: 0px;
    width: 24px;
    height: 24px;
  }
  .score-heart {
    left: 60px;
    top: 20px;
    width: 20px;
    height: 20px;
  }
  .stat {
    min-width: 70px;
  }
  .stat-value {
    font-size: 1.2rem;
  }
}
</style> 