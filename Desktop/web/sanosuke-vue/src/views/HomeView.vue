<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { createClient } from 'microcms-js-sdk'

// Micro CMSクライアントの初期化
const client = createClient({
  serviceDomain: 'sanosuke-news',
  apiKey: 'UgDnyiHJG6xpbWeHQjJbGz5yM4RYAu5uHeBM',
})

const router = useRouter()
const newsPosts = ref([])
const loading = ref(true)

// 最新のニュース記事を取得（最新5件）
const fetchLatestNews = async () => {
  try {
    loading.value = true
    
    const data = await client.getList({
      endpoint: 'news',
      queries: {
        orders: '-publishedAt',
        limit: 5
      }
    })
    
    newsPosts.value = data.contents
  } catch (err) {
    console.error('ニュース記事の取得に失敗しました:', err)
    // エラー時は空の配列のままにする
  } finally {
    loading.value = false
  }
}

// 日付をフォーマット
const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// ニュース記事をクリックした時の処理
const handleNewsClick = (post) => {
  // Newsページに遷移し、記事IDをクエリパラメータとして渡す
  router.push({
    name: 'news',
    query: { article: post.id }
  })
}

// コンポーネントマウント時にニュースを取得
onMounted(() => {
  fetchLatestNews()
})
</script>

<template>
  <div>
    <div class="container mx-auto px-4 py-8 md:py-12">
      <!-- メイン画像 -->
      <div class="mb-8 md:mb-12">
        <div class="relative w-full max-w-4xl mx-auto">
          <img 
            src="/images/top/sano-sofa.png" 
            alt="Sanosuke on sofa" 
            class="w-full h-auto max-h-[70vh] object-contain rounded-lg"
          />
        </div>
      </div>
      
      <!-- ニュースセクション -->
      <div class="max-w-3xl mx-auto">
        <h2 class="text-lg md:text-base font-bold mb-6 md:mb-8 text-center">
          Latest News
        </h2>
        
        <!-- ローディング状態 -->
        <div v-if="loading" class="text-center py-8">
          <div class="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
          <p class="mt-2 text-sm text-gray-600">読み込み中...</p>
        </div>
        
        <!-- ニュース記事リスト -->
        <div v-else-if="newsPosts.length > 0" class="grid gap-6">
          <article 
            v-for="post in newsPosts" 
            :key="post.id" 
            class="border-b border-gray-300 pb-3"
          >
            <div class="mb-1">
              <time class="text-sm opacity-70">{{ formatDate(post.publishedAt) }}</time>
            </div>
            <h3 
              @click="handleNewsClick(post)"
              class="text-[16px] font-bold mb-3 cursor-pointer hover:opacity-80 transition-opacity"
            >
              {{ post.title }}
            </h3>
          </article>
        </div>
        
        <!-- 空の状態 -->
        <div v-else class="text-center py-12">
          <p class="text-gray-600">ニュース記事がありません。</p>
        </div>
        
        <!-- ニュース一覧へのリンク -->
        <div class="text-center mt-8">
          <router-link 
            to="/news" 
            class="inline-block bg-gray-100 text-gray-700 px-4 py-2 rounded text-sm hover:bg-gray-200 transition-colors"
          >
            すべての記事を見る
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>


