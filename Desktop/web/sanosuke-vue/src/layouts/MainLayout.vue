<template>
  <div class="min-h-screen text-[#3f3b35]" style="background-color: #c1b8ac;">
    <!-- ヘッダー（スマホのみ表示、Roomページでは上にスライドアウト） -->
    <Header 
      class="md:hidden transition-all duration-1000 ease-in-out"
      :class="{ 'transform -translate-y-full opacity-0 pointer-events-none': shouldHideMenu }"
    />
    
    <!-- メインコンテンツエリア -->
    <main class="flex-1">
      <!-- スマホレイアウト（縦配置） -->
      <div class="md:hidden">
        <!-- 通常コンテンツ（Roomページではフェードアウト） -->
        <div 
          class="container mx-auto px-4 py-8 transition-all duration-600 ease-in-out"
          :class="{ 'opacity-0 scale-95 pointer-events-none': shouldHideMenu }"
          :style="{ transitionDelay: shouldHideMenu ? '600ms' : '0ms' }"
        >
          <PageTransition>
            <router-view v-if="!isRoomPage" />
          </PageTransition>
        </div>
        
        <!-- Roomページコンテンツ -->
        <div v-if="isRoomPage">
          <router-view />
        </div>
      </div>
      
      <!-- PCレイアウト（横配置） -->
      <div class="hidden md:flex h-screen">
        <!-- サイドメニュー（Roomページでは左にスライドアウト） -->
        <aside 
          class="w-64 border-r border-gray-300 flex flex-col transition-all duration-1000 ease-in-out"
          :class="{ 'transform -translate-x-full opacity-0 pointer-events-none': shouldHideMenu }"
        >
          <div class="p-6 flex-1">
            <GlobalMenu />
          </div>
        </aside>
        
        <!-- メインコンテンツ -->
        <div class="flex-1 flex flex-col">
          <!-- コンテンツエリア -->
          <div class="flex-1 flex items-center justify-center">
            <div class="content-wrapper w-full h-full flex items-center justify-center p-8">
              <div class="content-area relative z-10 w-full mx-auto flex flex-col rounded-2xl overflow-hidden">
                <div class="content-inner relative z-10 p-6 sm:p-12 h-full overflow-auto">
                  <!-- 通常コンテンツ（Roomページではフェードアウト） -->
                  <div 
                    v-if="!isRoomPage"
                    class="transition-all duration-600 ease-in-out"
                    :class="{ 'opacity-0 scale-95 pointer-events-none': shouldHideMenu }"
                    :style="{ transitionDelay: shouldHideMenu ? '600ms' : '0ms' }"
                  >
                    <PageTransition>
                      <router-view />
                    </PageTransition>
                  </div>
                  
                  <!-- Roomページコンテンツ -->
                  <div v-if="isRoomPage">
                    <router-view />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- PCフッター（Roomページでは下にスライドアウト） -->
          <footer 
            class="border-t border-gray-300 p-6 transition-all duration-1000 ease-in-out"
            :class="{ 'transform translate-y-full opacity-0 pointer-events-none': shouldHideMenu }"
          >
            <div class="text-center">
              <p class="text-sm">&copy; 2025 Sanosuke.</p>
            </div>
          </footer>
        </div>
      </div>
    </main>
    
    <!-- フッター（スマホのみ表示、Roomページでは下にスライドアウト） -->
    <Footer 
      class="md:hidden transition-all duration-1000 ease-in-out"
      :class="{ 'transform translate-y-full opacity-0 pointer-events-none': shouldHideMenu }"
    />
    
    <!-- ROOM状況ボタン（ROOMページ以外で表示） -->
    <RoomStatusButton v-if="!isRoomPage" />
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
import GlobalMenu from '@/components/layout/GlobalMenu.vue'
import PageTransition from '@/components/animations/PageTransition.vue'
import RoomStatusButton from '@/components/RoomStatusButton.vue'

const route = useRoute()
const router = useRouter()
const isTransitioning = ref(false)
const pendingRoute = ref(null)

// Roomページかどうかを判定
const isRoomPage = computed(() => {
  return route.name === 'room'
})

// メニューを隠すべきかどうかを判定
const shouldHideMenu = computed(() => {
  return isRoomPage.value || isTransitioning.value
})

// 遷移開始時の処理
const startTransition = (to) => {
  if (to.name === 'room') {
    isTransitioning.value = true
    pendingRoute.value = to.path
    
    // アニメーション完了後に実際の遷移を実行
    setTimeout(() => {
      if (pendingRoute.value) {
        router.push(pendingRoute.value).then(() => {
          pendingRoute.value = null
          isTransitioning.value = false
        }).catch(() => {
          // エラーが発生した場合も状態をリセット
          pendingRoute.value = null
          isTransitioning.value = false
        })
      }
    }, 1000) // メニューアニメーション + コンテンツフェードアウトの時間を調整
  }
}

// 戻る遷移開始時の処理
const startBackTransition = (to) => {
  isTransitioning.value = true
  pendingRoute.value = to.path
  
  // アニメーション完了後に実際の遷移を実行
  setTimeout(() => {
    if (pendingRoute.value) {
      router.push(pendingRoute.value).then(() => {
        pendingRoute.value = null
        isTransitioning.value = false
      }).catch(() => {
        // エラーが発生した場合も状態をリセット
        pendingRoute.value = null
        isTransitioning.value = false
      })
    }
  }, 400) // Roomページのフェードアウト時間を短縮して重複を増やす
}

// グローバルナビゲーションガードを設定
onMounted(() => {
  router.beforeEach((to, from, next) => {
    // Roomページへの遷移
    if (to.name === 'room' && from.name !== 'room' && !isTransitioning.value) {
      startTransition(to)
      next(false) // 遷移を一時停止
    }
    // Roomページからの戻り
    else if (from.name === 'room' && to.name !== 'room' && !isTransitioning.value) {
      startBackTransition(to)
      next(false) // 遷移を一時停止
    }
    else {
      next()
    }
  })
})

// ルート変更を監視
watch(() => route.path, (newPath, oldPath) => {
  // ルート変更時の処理（必要に応じて追加）
}, { immediate: true })
</script> 