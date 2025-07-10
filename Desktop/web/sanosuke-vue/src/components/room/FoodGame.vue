<template>
  <div class="food-game">
    <!-- ゲームエリア -->
    <div class="game-area">
      <!-- さのすけ -->
      <div class="sano-area">
        <div class="sano-character">🐈</div>
        <div class="sano-text">さのすけ</div>
        <div class="hunger-bar">
          <div class="hunger-fill" :style="{ width: hungerLevel + '%' }"></div>
        </div>
      </div>
      
      <!-- フードエリア -->
      <div class="food-area">
        <div 
          v-for="food in foods" 
          :key="food.id"
          class="food"
          :class="{ 'food-active': food.isActive }"
          :style="{ left: food.x + '%', top: food.y + '%' }"
          @click="feedSano(food)"
        >
          {{ food.emoji }}
        </div>
      </div>
      
      <!-- フードトレイ -->
      <div class="food-tray">
        <div class="tray-label">フードトレイ</div>
        <div class="tray-items">
          <div 
            v-for="(food, index) in availableFoods" 
            :key="index"
            class="tray-food"
            @click="selectFood(index)"
            :class="{ 'selected': selectedFoodIndex === index }"
          >
            {{ food.emoji }}
          </div>
        </div>
      </div>
    </div>
    
    <!-- スコア表示 -->
    <div class="score-display">
      <div class="score">スコア: {{ score }}</div>
      <div class="hunger">満腹度: {{ hungerLevel }}%</div>
      <div class="timer">残り時間: {{ timeLeft }}秒</div>
    </div>
    
    <!-- ゲーム結果 -->
    <div v-if="gameOver" class="game-result">
      <h3>ゲーム終了！</h3>
      <p>最終スコア: {{ score }}</p>
      <p>満腹度: {{ hungerLevel }}%</p>
      <p>あげたごはん: {{ fedCount }}回</p>
      <button @click="restartGame" class="restart-btn">
        もう一度遊ぶ
      </button>
    </div>
    
    <!-- ゲーム開始ボタン -->
    <div v-if="!gameStarted" class="game-start">
      <h3>ごはんゲーム</h3>
      <p>さのすけに美味しいごはんをあげよう！</p>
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
const hungerLevel = ref(100)
const fedCount = ref(0)
const foods = ref([])
const selectedFoodIndex = ref(0)

let gameTimer = null
let foodSpawnTimer = null
let countdownTimer = null
let hungerTimer = null

const availableFoods = [
  { emoji: '🐟', value: 15, name: 'お魚' },
  { emoji: '🍖', value: 20, name: 'お肉' },
  { emoji: '🥛', value: 10, name: 'ミルク' },
  { emoji: '🍪', value: 5, name: 'おやつ' }
]

// ゲーム開始
const startGame = () => {
  gameStarted.value = true
  gameOver.value = false
  score.value = 0
  hungerLevel.value = 100
  fedCount.value = 0
  timeLeft.value = 30
  foods.value = []
  selectedFoodIndex.value = 0
  
  // カウントダウン開始
  countdownTimer = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      endGame()
    }
  }, 1000)
  
  // 空腹度減少開始
  hungerTimer = setInterval(() => {
    hungerLevel.value = Math.max(0, hungerLevel.value - 2)
    if (hungerLevel.value <= 0) {
      endGame()
    }
  }, 2000)
  
  // フード生成開始
  spawnFood()
}

// フードを生成
const spawnFood = () => {
  if (gameOver.value) return
  
  const food = {
    id: Date.now(),
    emoji: availableFoods[selectedFoodIndex.value].emoji,
    value: availableFoods[selectedFoodIndex.value].value,
    x: Math.random() * 80 + 10, // 10-90%
    y: Math.random() * 80 + 10, // 10-90%
    isActive: true
  }
  
  foods.value.push(food)
  
  // 5秒後に消える
  setTimeout(() => {
    const index = foods.value.findIndex(f => f.id === food.id)
    if (index > -1) {
      foods.value.splice(index, 1)
    }
  }, 5000)
  
  // 次のフードを生成（2-4秒後）
  const delay = Math.random() * 2000 + 2000
  foodSpawnTimer = setTimeout(spawnFood, delay)
}

// フードを選択
const selectFood = (index) => {
  selectedFoodIndex.value = index
}

// さのすけにごはんをあげる
const feedSano = (food) => {
  if (!food.isActive) return
  
  food.isActive = false
  score.value += food.value
  hungerLevel.value = Math.min(100, hungerLevel.value + food.value)
  fedCount.value++
  
  // フードを消す
  const index = foods.value.findIndex(f => f.id === food.id)
  if (index > -1) {
    foods.value.splice(index, 1)
  }
}

// ゲーム終了
const endGame = () => {
  gameOver.value = true
  gameStarted.value = false
  foods.value = []
  
  if (countdownTimer) clearInterval(countdownTimer)
  if (foodSpawnTimer) clearTimeout(foodSpawnTimer)
  if (hungerTimer) clearInterval(hungerTimer)
}

// ゲーム再開
const restartGame = () => {
  gameOver.value = false
  startGame()
}

onUnmounted(() => {
  if (countdownTimer) clearInterval(countdownTimer)
  if (foodSpawnTimer) clearTimeout(foodSpawnTimer)
  if (hungerTimer) clearInterval(hungerTimer)
})
</script>

<style scoped>
.food-game {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  border-radius: 12px;
  padding: 2rem;
  color: #333;
  position: relative;
}

.game-area {
  width: 100%;
  height: 400px;
  position: relative;
  background: rgba(255, 255, 255, 0.2);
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
  margin-bottom: 0.5rem;
}

.hunger-bar {
  width: 120px;
  height: 8px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  overflow: hidden;
}

.hunger-fill {
  height: 100%;
  background: linear-gradient(90deg, #ff6b6b, #4ecdc4);
  transition: width 0.3s ease;
}

.food-area {
  width: 100%;
  height: 100%;
  position: relative;
}

.food {
  position: absolute;
  font-size: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: float 3s infinite ease-in-out;
}

.food-active {
  animation: float 3s infinite ease-in-out, glow 1s infinite alternate;
}

.food:hover {
  transform: scale(1.2);
}

.food-tray {
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.9);
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.tray-label {
  font-size: 0.8rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  text-align: center;
}

.tray-items {
  display: flex;
  gap: 0.5rem;
}

.tray-food {
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.tray-food:hover {
  background: rgba(0, 0, 0, 0.1);
}

.tray-food.selected {
  background: #4ecdc4;
  color: white;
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
  background: rgba(255, 255, 255, 0.9);
  padding: 2rem;
  border-radius: 12px;
  backdrop-filter: blur(10px);
  color: #333;
}

.restart-btn, .start-btn {
  background: #4ecdc4;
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
  background: #45b7aa;
  transform: translateY(-2px);
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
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