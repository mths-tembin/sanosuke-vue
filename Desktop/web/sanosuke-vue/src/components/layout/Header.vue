<template>
  <header class="md:hidden">
    <div class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center">
          <img 
            src="/images/common/logo-sanosuke-color.png" 
            alt="Sanosuke" 
            class="h-8 w-auto"
          />
        </div>
        
        <!-- ハンバーガーメニューボタン -->
        <button 
          @click="toggleMenu"
          class="p-2 hover:bg-gray-100 rounded-lg transition-colors relative z-50"
          :class="{ 'bg-gray-100': isMenuOpen }"
        >
          <div class="w-6 h-6 flex flex-col justify-center items-center">
            <span 
              class="block w-5 h-0.5 bg-current transition-all duration-300 origin-center"
              :class="{ 'rotate-45 translate-y-1.5': isMenuOpen }"
            ></span>
            <span 
              class="block w-5 h-0.5 bg-current mt-1 transition-all duration-300"
              :class="{ 'opacity-0': isMenuOpen }"
            ></span>
            <span 
              class="block w-5 h-0.5 bg-current mt-1 transition-all duration-300 origin-center"
              :class="{ '-rotate-45 -translate-y-1.5': isMenuOpen }"
            ></span>
          </div>
        </button>
      </div>
    </div>
    
    <!-- オーバーレイメニュー -->
    <div 
      class="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 pointer-events-none"
      :class="{ 'opacity-100 pointer-events-auto': isMenuOpen, 'opacity-0': !isMenuOpen }"
      @click="closeMenu"
    ></div>
    
    <!-- メニューパネル -->
    <div 
      class="fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-out"
      :class="{ 'translate-x-0': isMenuOpen, '-translate-x-full': !isMenuOpen }"
    >
      <div class="p-6 h-full flex flex-col">
        <!-- メニューヘッダー -->
        <div class="flex items-center justify-between mb-6 menu-item"
             :class="{ 'menu-item-visible': isMenuOpen }"
             :style="{ '--delay': '200ms' }">
          <div class="text-xl font-bold">Menu</div>
        </div>
        
        <!-- メニューナビゲーション -->
        <nav class="flex-1 space-y-2">
          <router-link 
            to="/" 
            class="flex items-center px-4 py-3 hover:bg-gray-50 rounded-lg menu-item"
            :class="{ 'menu-item-visible': isMenuOpen }"
            :style="{ '--delay': '300ms' }"
            @click="closeMenu"
          >
            <span class="font-medium">HOME</span>
          </router-link>
          <router-link 
            to="/works" 
            class="flex items-center px-4 py-3 hover:bg-gray-50 rounded-lg menu-item"
            :class="{ 'menu-item-visible': isMenuOpen }"
            :style="{ '--delay': '400ms' }"
            @click="closeMenu"
          >
            <span class="font-medium">WORKS</span>
          </router-link>
          <router-link 
            to="/news" 
            class="flex items-center px-4 py-3 hover:bg-gray-50 rounded-lg menu-item"
            :class="{ 'menu-item-visible': isMenuOpen }"
            :style="{ '--delay': '500ms' }"
            @click="closeMenu"
          >
            <span class="font-medium">NEWS</span>
          </router-link>
          <!-- ROOMとCONTACTは一時的に非表示 -->
          <!--
          <router-link 
            to="/room" 
            class="flex items-center px-4 py-3 hover:bg-gray-50 rounded-lg menu-item"
            :class="{ 'menu-item-visible': isMenuOpen }"
            :style="{ '--delay': '600ms' }"
            @click="closeMenu"
          >
            <span class="font-medium">ROOM</span>
          </router-link>
          <router-link 
            to="/contact" 
            class="flex items-center px-4 py-3 hover:bg-gray-50 rounded-lg menu-item"
            :class="{ 'menu-item-visible': isMenuOpen }"
            :style="{ '--delay': '700ms' }"
            @click="closeMenu"
          >
            <span class="font-medium">CONTACT</span>
          </router-link>
          -->
        </nav>
        
        <!-- メニューフッター -->
        <div class="menu-item"
             :class="{ 'menu-item-visible': isMenuOpen }"
             :style="{ '--delay': '800ms' }">
          <div class="text-sm text-gray-500 text-center">
            © 2024 Sanosuke
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<style scoped>
.menu-item {
  opacity: 0;
  transform: translateY(-1rem);
  transition: all 0.3s ease;
  transition-delay: 0ms;
}

.menu-item-visible {
  opacity: 1;
  transform: translateY(0);
  transition-delay: var(--delay);
}
</style> 