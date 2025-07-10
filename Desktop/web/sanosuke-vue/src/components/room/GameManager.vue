<template>
  <div class="game-manager">
    <!-- ゲーム選択画面 -->
    <div v-if="!currentGame" class="game-selection">
      <h3 class="game-title">さのすけと遊ぼう！</h3>
      <div class="game-grid">
        <div 
          v-for="game in availableGames" 
          :key="game.id"
          class="game-card"
          @click="startGame(game.id)"
        >
          <div class="game-icon">{{ game.icon }}</div>
          <h4 class="game-name">{{ game.name }}</h4>
          <p class="game-description">{{ game.description }}</p>
        </div>
      </div>
    </div>
    
    <!-- 握手ゲーム -->
    <HandshakeGame 
      v-else-if="currentGame === 'handshake'"
      @game-end="endGame"
    />
    
    <!-- おもちゃゲーム -->
    <ToyGame 
      v-else-if="currentGame === 'toy'"
      @game-end="endGame"
    />
    
    <!-- ごはんゲーム -->
    <FoodGame 
      v-else-if="currentGame === 'food'"
      @game-end="endGame"
    />
    
    <!-- 戻るボタン -->
    <div v-if="currentGame" class="back-button">
      <button @click="endGame" class="back-btn">
        ← ゲーム選択に戻る
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import HandshakeGame from './HandshakeGame.vue'
import ToyGame from './ToyGame.vue'
import FoodGame from './FoodGame.vue'

const currentGame = ref(null)

// 利用可能なゲーム
const availableGames = [
  {
    id: 'handshake',
    name: '握手ゲーム',
    description: 'さのすけの手が光ったら素早くタップして握手しよう！',
    icon: '🤝'
  },
  {
    id: 'toy',
    name: 'おもちゃゲーム',
    description: 'さのすけが喜ぶおもちゃを集めよう！',
    icon: '🧸'
  },
  {
    id: 'food',
    name: 'ごはんゲーム',
    description: 'さのすけに美味しいごはんをあげよう！',
    icon: '🍽️'
  }
]

// ゲーム開始
const startGame = (gameId) => {
  currentGame.value = gameId
}

// ゲーム終了
const endGame = () => {
  currentGame.value = null
}
</script>

<style scoped>
.game-manager {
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
  position: relative;
}

.game-selection {
  text-align: center;
  width: 100%;
  max-width: 800px;
}

.game-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  font-weight: bold;
}

.game-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.game-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.game-card:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-5px);
  border-color: rgba(255, 255, 255, 0.3);
}

.game-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.game-name {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.game-description {
  font-size: 1rem;
  opacity: 0.9;
  line-height: 1.5;
}

.back-button {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 10;
}

.back-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateX(-2px);
}

/* レスポンシブ対応 */
@media (max-width: 768px) {
  .game-grid {
    grid-template-columns: 1fr;
  }
  
  .game-title {
    font-size: 1.5rem;
  }
  
  .game-card {
    padding: 1.5rem;
  }
}
</style> 