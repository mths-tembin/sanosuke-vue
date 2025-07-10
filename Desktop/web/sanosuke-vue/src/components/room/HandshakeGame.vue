<template>
  <div class="handshake-game">
    <!-- ゲームエリア -->
    <div class="game-area">
      <!-- さのすけの手 -->
      <div 
        class="sano-hand"
        :class="{ 'handshake-active': isHandshakeActive }"
        @click="startHandshake"
      >
        <div class="hand-icon">🐾</div>
        <div class="hand-text">さのすけの手</div>
      </div>
      
      <!-- プレイヤーの手 -->
      <div 
        class="player-hand"
        :class="{ 'player-active': isPlayerActive }"
        @click="tryHandshake"
      >
        <div class="hand-icon">👋</div>
        <div class="hand-text">タップして握手！</div>
      </div>
    </div>
    
    <!-- スコア表示 -->
    <div class="score-display">
      <div class="score">スコア: {{ score }}</div>
      <div class="combo">コンボ: {{ combo }}x</div>
      <div class="timer">残り時間: {{ timeLeft }}秒</div>
    </div>
    
    <!-- ゲーム結果 -->
    <div v-if="gameOver" class="game-result">
      <h3>ゲーム終了！</h3>
      <p>最終スコア: {{ score }}</p>
      <p>最高コンボ: {{ maxCombo }}x</p>
      <button @click="restartGame" class="restart-btn">
        もう一度遊ぶ
      </button>
    </div>
    
    <!-- ゲーム開始ボタン -->
    <div v-if="!gameStarted" class="game-start">
      <h3>握手ゲーム</h3>
      <p>さのすけの手が光ったら素早くタップして握手しよう！</p>
      <button @click="startGame" class="start-btn">
        ゲーム開始
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const gameStarted = ref(false)
const gameOver = ref(false)
const score = ref(0)
const combo = ref(0)
const maxCombo = ref(0)
const timeLeft = ref(30)
const isHandshakeActive = ref(false)
const isPlayerActive = ref(false)

let gameTimer = null
let handshakeTimer = null
let countdownTimer = null

// ゲーム開始
const startGame = () => {
  gameStarted.value = true
  gameOver.value = false
  score.value = 0
  combo.value = 0
  maxCombo.value = 0
  timeLeft.value = 30
  
  // カウントダウン開始
  countdownTimer = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      endGame()
    }
  }, 1000)
  
  // 最初の握手タイミングを設定
  scheduleNextHandshake()
}

// 次の握手タイミングをスケジュール
const scheduleNextHandshake = () => {
  const delay = Math.random() * 2000 + 1000 // 1-3秒のランダム
  handshakeTimer = setTimeout(() => {
    if (!gameOver.value) {
      startHandshake()
    }
  }, delay)
}

// 握手開始
const startHandshake = () => {
  isHandshakeActive.value = true
  
  // 3秒後に握手終了
  setTimeout(() => {
    isHandshakeActive.value = false
    if (!gameOver.value) {
      scheduleNextHandshake()
    }
  }, 3000)
}

// プレイヤーが握手を試行
const tryHandshake = () => {
  if (isHandshakeActive.value && !isPlayerActive.value) {
    // 成功
    score.value += 10 * (combo.value + 1)
    combo.value++
    maxCombo.value = Math.max(maxCombo.value, combo.value)
    isPlayerActive.value = true
    
    // プレイヤーの手をリセット
    setTimeout(() => {
      isPlayerActive.value = false
    }, 500)
  } else if (!isHandshakeActive.value) {
    // 失敗（タイミングが悪い）
    combo.value = 0
    isPlayerActive.value = true
    
    setTimeout(() => {
      isPlayerActive.value = false
    }, 500)
  }
}

// ゲーム終了
const endGame = () => {
  gameOver.value = true
  gameStarted.value = false
  isHandshakeActive.value = false
  isPlayerActive.value = false
  
  if (countdownTimer) clearInterval(countdownTimer)
  if (handshakeTimer) clearTimeout(handshakeTimer)
}

// ゲーム再開
const restartGame = () => {
  gameOver.value = false
  startGame()
}

onUnmounted(() => {
  if (countdownTimer) clearInterval(countdownTimer)
  if (handshakeTimer) clearTimeout(handshakeTimer)
})
</script>

<style scoped>
.handshake-game {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 2rem;
  color: white;
}

.game-area {
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 100%;
  max-width: 600px;
  margin-bottom: 2rem;
}

.sano-hand, .player-hand {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.sano-hand {
  border: 2px solid #ffd700;
}

.player-hand {
  border: 2px solid #4ade80;
}

.handshake-active {
  background: rgba(255, 215, 0, 0.3);
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
  animation: pulse 1s infinite;
}

.player-active {
  background: rgba(74, 222, 128, 0.3);
  transform: scale(1.1);
}

.hand-icon {
  font-size: 3rem;
  margin-bottom: 0.5rem;
}

.hand-text {
  font-size: 1rem;
  font-weight: bold;
}

.score-display {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  font-size: 1.2rem;
  font-weight: bold;
}

.game-result, .game-start {
  text-align: center;
  background: rgba(0, 0, 0, 0.3);
  padding: 2rem;
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.restart-btn, .start-btn {
  background: #4ade80;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
}

.restart-btn:hover, .start-btn:hover {
  background: #22c55e;
  transform: translateY(-2px);
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}
</style> 