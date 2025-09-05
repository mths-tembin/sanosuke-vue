<template>
  <div class="toy-game">
    <!-- ゲームエリア -->
    <div class="game-area">
      <!-- さのすけ -->
      <div class="sano-area">
        <div class="sano-character">🐈</div>
        <div class="sano-text">さのすけ</div>
      </div>
      
      <!-- おもちゃエリア -->
      <div class="toy-area">
        <div 
          v-for="toy in toys" 
          :key="toy.id"
          class="toy"
          :class="{ 'toy-active': toy.isActive }"
          :style="{ left: toy.x + '%', top: toy.y + '%' }"
          @click="collectToy(toy)"
        >
          {{ toy.emoji }}
        </div>
      </div>
    </div>
    
    <!-- スコア表示 -->
    <div class="score-display">
      <div class="score">スコア: {{ score }}</div>
      <div class="timer">残り時間: {{ timeLeft }}秒</div>
    </div>
    
    <!-- ゲーム結果 -->
    <div v-if="gameOver" class="game-result">
      <h3>ゲーム終了！</h3>
      <p>最終スコア: {{ score }}</p>
      <p>集めたおもちゃ: {{ collectedToys }}個</p>
      <div class="result-buttons">
        <button @click="restartGame" class="restart-btn">
          もう一度遊ぶ
        </button>
        <button @click="backToSelection" class="back-btn">
          ゲーム選択に戻る
        </button>
      </div>
    </div>
    
    <!-- ゲーム開始ボタン -->
    <div v-if="!gameStarted" class="game-start">
      <h3>おもちゃゲーム</h3>
      <p>さのすけが喜ぶおもちゃを集めよう！</p>
      <button @click="startGame" class="start-btn">
        ゲーム開始
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const emit = defineEmits(['game-end'])

const gameStarted = ref(false)
const gameOver = ref(false)
const score = ref(0)
const timeLeft = ref(30)
const collectedToys = ref(0)
const toys = ref([])

let gameTimer = null
let toySpawnTimer = null
let countdownTimer = null

const toyEmojis = ['🧸', '🎾', '🐭', '🎣', '🏀', '⚽', '🎪', '🎨']

// ゲーム開始
const startGame = () => {
  gameStarted.value = true
  gameOver.value = false
  score.value = 0
  collectedToys.value = 0
  timeLeft.value = 30
  toys.value = []
  
  // カウントダウン開始
  countdownTimer = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      endGame()
    }
  }, 1000)
  
  // おもちゃ生成開始
  spawnToy()
}

// おもちゃを生成
const spawnToy = () => {
  if (gameOver.value) return
  
  const toy = {
    id: Date.now(),
    emoji: toyEmojis[Math.floor(Math.random() * toyEmojis.length)],
    x: Math.random() * 80 + 10, // 10-90%
    y: Math.random() * 80 + 10, // 10-90%
    isActive: true
  }
  
  toys.value.push(toy)
  
  // 3秒後に消える
  setTimeout(() => {
    const index = toys.value.findIndex(t => t.id === toy.id)
    if (index > -1) {
      toys.value.splice(index, 1)
    }
  }, 3000)
  
  // 次のおもちゃを生成（1-3秒後）
  const delay = Math.random() * 2000 + 1000
  toySpawnTimer = setTimeout(spawnToy, delay)
}

// おもちゃを収集
const collectToy = (toy) => {
  if (!toy.isActive) return
  
  toy.isActive = false
  score.value += 20
  collectedToys.value++
  
  // おもちゃを消す
  const index = toys.value.findIndex(t => t.id === toy.id)
  if (index > -1) {
    toys.value.splice(index, 1)
  }
}

// ゲーム終了
const endGame = () => {
  gameOver.value = true
  toys.value = []
  
  if (countdownTimer) clearInterval(countdownTimer)
  if (toySpawnTimer) clearTimeout(toySpawnTimer)
}

// ゲーム再開
const restartGame = () => {
  gameOver.value = false
  startGame()
}

// ゲーム選択に戻る
const backToSelection = () => {
  emit('game-end')
}

onUnmounted(() => {
  if (countdownTimer) clearInterval(countdownTimer)
  if (toySpawnTimer) clearTimeout(toySpawnTimer)
})
</script>

<style scoped>
.toy-game {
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
  position: relative;
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
}

.game-area {
  width: 100%;
  height: 400px;
  position: relative;
  background: var(--color-bg-accent, #d1ccbe);
  border-radius: var(--radius-md, 16px);
  backdrop-filter: blur(10px);
  margin-bottom: 2rem;
  box-shadow: var(--shadow-card, 0 4px 24px rgba(0,0,0,0.08));
}

.sano-area {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
}

.sano-character {
  font-size: 4rem;
  margin-bottom: 0.5rem;
}

.sano-text {
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--color-secondary, #3f3b35);
}

.toy-area {
  width: 100%;
  height: 100%;
  position: relative;
}

.toy {
  position: absolute;
  font-size: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: bounce 2s infinite;
}

.toy-active {
  animation: bounce 2s infinite, glow 1s infinite alternate;
}

.toy:hover {
  transform: scale(1.2);
}

.score-display {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--color-secondary, #3f3b35);
}

.game-result, .game-start {
  text-align: center;
  background: var(--color-bg-card, #fff);
  padding: 2rem;
  border-radius: var(--radius-md, 16px);
  backdrop-filter: blur(10px);
  color: var(--color-secondary, #3f3b35);
  box-shadow: var(--shadow-card, 0 4px 24px rgba(0,0,0,0.08));
}

.game-result h3 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  color: var(--color-secondary, #3f3b35);
}

.game-result p {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: var(--color-secondary, #3f3b35);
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

.restart-btn, .start-btn {
  background: var(--color-accent, #4ade80);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-sm, 8px);
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
  font-family: var(--font-main, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif);
}

.restart-btn:hover, .start-btn:hover {
  background: var(--color-primary, #aa7748);
  transform: translateY(-2px);
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

@keyframes glow {
  from {
    filter: drop-shadow(0 0 5px rgba(74, 222, 128, 0.5));
  }
  to {
    filter: drop-shadow(0 0 20px rgba(74, 222, 128, 0.8));
  }
}
</style> 