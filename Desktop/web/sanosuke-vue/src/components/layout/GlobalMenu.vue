<template>
  <nav class="h-full flex flex-col global-menu">
    <!-- ロゴエリア -->
    <div class="mb-8 text-center">
      <div class="flex justify-center mb-2">
        <img 
          src="/images/common/logo-sanosuke-color.png" 
          alt="Sanosuke" 
          class="h-12 w-auto"
        />
      </div>
    </div>
    
    <!-- メニューリスト -->
    <ul class="space-y-2 flex-1">
      <li>
        <router-link 
          to="/" 
          class="flex items-center px-4 py-3 hover:opacity-70 rounded-lg transition-opacity menu-item"
          @click="handleNavigate('/')"
        >
          <span>HOME</span>
        </router-link>
      </li>
      <li>
        <router-link 
          to="/works" 
          class="flex items-center px-4 py-3 hover:opacity-70 rounded-lg transition-opacity menu-item"
          @click="handleNavigate('/works')"
        >
          <span>WORKS</span>
        </router-link>
      </li>
      <li>
        <router-link 
          to="/news" 
          class="flex items-center px-4 py-3 hover:opacity-70 rounded-lg transition-opacity menu-item"
          @click="handleNavigate('/news')"
        >
          <span>NEWS</span>
        </router-link>
      </li>
      <!-- ROOMとCONTACTは一時的に非表示 -->
      <!--
      <li>
        <router-link 
          to="/room" 
          class="flex items-center px-4 py-3 hover:opacity-70 rounded-lg transition-opacity menu-item"
          @click="handleNavigate('/room')"
        >
          <span>ROOM</span>
        </router-link>
      </li>
      <li>
        <router-link 
          to="/contact" 
          class="flex items-center px-4 py-3 hover:opacity-70 rounded-lg transition-opacity menu-item"
          @click="handleNavigate('/contact')"
        >
          <span>CONTACT</span>
        </router-link>
      </li>
      -->
    </ul>
    
    <!-- SNSリンク -->
    <div class="mt-auto pt-6">
      <div class="text-center mb-4">
        <p class="text-xs opacity-70 mb-3">Follow me</p>
      </div>
      <div class="flex justify-center space-x-4">
        <!-- Instagram -->
        <a 
          href="https://www.instagram.com/sanosuke._/" 
          target="_blank" 
          rel="noopener noreferrer"
          class="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity"
          title="Instagram"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </a>
        
        <!-- Tumblr -->
        <a 
          href="https://www.tumblr.com/blog/sanosukeblog" 
          target="_blank" 
          rel="noopener noreferrer"
          class="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity"
          title="Tumblr"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 90.2 159.3">
            <path d="M63.6,159.3c-24,0-41.8-12.3-41.8-41.8v-47.2H0v-25.6C24,38.5,34,17.9,35.1,0h24.9v40.6h29v29.7h-29v41.1c0,12.3,6.2,16.6,16.1,16.6h14.1v31.3h-26.6Z"/>
          </svg>
        </a>
        
        <!-- Pixiv -->
        <a 
          href="https://www.pixiv.net/users/117428729" 
          target="_blank" 
          rel="noopener noreferrer"
          class="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity"
          title="Pixiv"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 375 339">
            <path d="M324.9,44.4c-28.6-25-68.6-39.4-115.2-39.4C88.4,5,5.9,98.6,5.9,98.6l23.2,36.9s12.9,1.1,6.1-20.7c5.9-11.1,17.4-26.1,39.9-43.3v245.9c-9.7,2.7-22.5,7.9-13.8,16.6h66.8c8.8-8.8-5.1-14.1-13.5-16.6v-58s45.8,18,95.1,18,82.8-12.9,112.2-36.2c29.4-23.2,48.3-57.8,48.1-97.4,0-38.8-16.5-74.5-45.2-99.4M205.6,254.4c-38,0-70-7.3-91.1-17.7V52.3c23.2-16.5,60.7-26.6,91.1-26.5,36.9,0,65.8,14,85.4,35.1,19.5,21.3,30.2,49.5,30.3,82.4-.1,32-11.5,58.3-31.8,78.6-20.3,20-49.8,32.7-83.9,32.7Z"/>
          </svg>
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const handleNavigate = (path) => {
  router.push(path)
}
</script>

<style scoped>
.global-menu {
  width: 100%;
  color: inherit;
}

.menu-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.menu-item {
  display: block;
  width: 100%;
  padding: 0.75rem 1rem;
  text-align: left;
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 0.5rem;
  margin-bottom: 0.5rem;
}

.menu-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.menu-item.active {
  background-color: rgba(255, 255, 255, 0.2);
  font-weight: bold;
}

.vertical .menu-item {
  text-align: left;
}

/* サイドメニュー内のテキストカラーを明示的に指定 */
.global-menu span {
  color: inherit;
}

.global-menu a {
  color: inherit;
}
</style> 