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
      <button @click="restartGame" class="restart-btn">
        もう一度遊ぶ
      </button>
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
  gameStarted.value = false
  toys.value = []
  
  if (countdownTimer) clearInterval(countdownTimer)
  if (toySpawnTimer) clearTimeout(toySpawnTimer)
}

// ゲーム再開
const restartGame = () => {
  gameOver.value = false
  startGame()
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
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: 12px;
  padding: 2rem;
  color: white;
  position: relative;
}

.game-area {
  width: 100%;
  height: 400px;
  position: relative;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  margin-bottom: 2rem;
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
}

.game-result, .game-start {
  text-align: center;
  background: rgba(0, 0, 0, 0.3);
  padding: 2rem;
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.restart-btn, .start-btn {
  background: #f5576c;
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
  background: #e91e63;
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
    filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.5));
  }
  to {
    filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.8));
  }
}
</style> 