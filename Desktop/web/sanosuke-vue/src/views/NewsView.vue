<template>
  <div>
    <div class="container mx-auto px-4 py-8 md:py-12">
      <h1 class="text-lg md:text-xl font-bold mb-6 text-center">NEWS</h1>
      
      <div class="max-w-4xl mx-auto">
        <!-- ローディング状態 -->
        <div v-if="loading" class="text-center py-12">
          <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          <p class="mt-4 text-gray-600">読み込み中...</p>
        </div>
        
        <!-- エラー状態 -->
        <div v-else-if="error" class="text-center py-12">
          <p class="text-red-600 mb-4">{{ error }}</p>
          <button 
            @click="fetchNews"
            class="px-4 py-2 bg-[#aa7748] text-white rounded-lg hover:bg-[#8a5f3a] transition-colors"
          >
            再試行
          </button>
        </div>
        
        <!-- ニュース一覧 -->
        <div v-else-if="newsPosts.length > 0" class="grid gap-6">
          <article v-for="post in newsPosts" :key="post.id" class="border-b border-gray-300 pb-3">
            <div class="mb-1">
              <time class="text-sm opacity-70">{{ formatDate(post.publishedAt) }}</time>
            </div>
            <div class="flex items-start gap-3 mb-3">
              <!-- カテゴリーラベル -->
              <span 
                v-if="post.category"
                class="inline-block px-2 py-1 text-xs font-medium bg-stone-600 text-white rounded-full whitespace-nowrap flex-shrink-0"
              >
                {{ post.category.name || post.category }}
              </span>
              <!-- タイトル -->
              <h2 
                @click="openNewsDetail(post)"
                class="text-[16px] font-bold cursor-pointer hover:opacity-80 transition-opacity flex-1"
              >
                {{ post.title }}
              </h2>
            </div>
            <p class="mb-3">{{ post.excerpt }}</p>
          </article>
        </div>
        
        <!-- 空の状態 -->
        <div v-else class="text-center py-12">
          <p class="text-gray-600">ニュース記事がありません。</p>
        </div>
      </div>
    </div>

    <!-- ニュース詳細モーダル -->
    <div 
      v-if="selectedNews"
      class="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 md:p-8"
      @click="closeNewsDetail"
    >
      <div class="bg-gray-50 w-full max-w-3xl max-h-[85vh] overflow-y-auto" @click.stop>
        <!-- ヘッダー部分 -->
        <div class="sticky top-0 bg-white border-b border-gray-100 px-8 py-6">
          <div class="flex justify-between items-start">
            <div class="flex-1 pr-4">
              <h2 class="text-[20px] font-bold text-gray-900 leading-tight">
                {{ selectedNews.title }}
              </h2>
              <time class="text-sm text-gray-500 mt-3 block">
                {{ formatDate(selectedNews.publishedAt) }}
              </time>
            </div>
            <button 
              @click="closeNewsDetail"
              class="text-gray-400 hover:text-gray-600 transition-colors p-2 -m-2"
              aria-label="閉じる"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>
        
        <!-- コンテンツ部分 -->
        <div class="px-8 py-8 bg-white">
          <div class="prose max-w-none" v-html="selectedNews.content"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { createClient } from 'microcms-js-sdk'

// Micro CMSクライアントの初期化
const client = createClient({
  serviceDomain: 'sanosuke-news',
  apiKey: 'UgDnyiHJG6xpbWeHQjJbGz5yM4RYAu5uHeBM',
})

const route = useRoute()
const newsPosts = ref([])
const loading = ref(true)
const error = ref(null)
const selectedNews = ref(null)

// ニュース記事を取得
const fetchNews = async () => {
  try {
    loading.value = true
    error.value = null
    
    const data = await client.getList({
      endpoint: 'news',
      queries: {
        orders: '-publishedAt',
        limit: 50
      }
    })
    
    newsPosts.value = data.contents
  } catch (err) {
    console.error('ニュース記事の取得に失敗しました:', err)
    error.value = 'ニュース記事の読み込みに失敗しました。'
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

// ニュース詳細を開く
const openNewsDetail = (news) => {
  selectedNews.value = news
}

// ニュース詳細を閉じる
const closeNewsDetail = () => {
  selectedNews.value = null
}

// クエリパラメータで指定された記事を開く
const openArticleFromQuery = () => {
  const articleId = route.query.article
  if (articleId && newsPosts.value.length > 0) {
    const article = newsPosts.value.find(post => post.id === articleId)
    if (article) {
      openNewsDetail(article)
    }
  }
}

// コンポーネントマウント時にニュースを取得
onMounted(() => {
  fetchNews()
})

// ニュース記事が読み込まれた後にクエリパラメータをチェック
watch(newsPosts, () => {
  if (newsPosts.value.length > 0) {
    openArticleFromQuery()
  }
}, { immediate: true })
</script>

<style>
.prose {
  line-height: 1.7;
  color: #374151;
  font-size: 16px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
}

.prose h1, .prose h2, .prose h3, .prose h4, .prose h5, .prose h6 {
  margin-top: 2em;
  margin-bottom: 0.75em;
  font-weight: 600;
  color: #111827;
  line-height: 1.3;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
}

.prose h1 { font-size: 1.75em; }
.prose h2 { font-size: 1.5em; }
.prose h3 { font-size: 1.25em; }

.prose p {
  font-size: 16px;
  line-height: 1.7;
}

.prose p:empty {
  margin-bottom: 1.25em;
}



.prose ul, .prose ol {
  margin-bottom: 1.25em;
  padding-left: 1.25em;
}

.prose li {
  margin-bottom: 0.5em;
  font-size: 16px;
}

.prose a {
  color: #2563eb;
  text-decoration: none;
  border-bottom: 1px solid #dbeafe;
  transition: border-color 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
}

.prose a:hover {
  color: #1d4ed8;
  border-bottom-color: #3b82f6;
}

.prose img {
  max-width: 100%;
  height: auto;
  margin: 1.5em 0;
  border-radius: 4px;
}

.prose blockquote {
  margin: 1.5em 0;
  padding: 1em 1.5em;
  border-left: 4px solid #e5e7eb;
  background-color: #f9fafb;
  font-style: italic;
  font-size: 16px;
}

.prose code {
  background-color: #f3f4f6;
  padding: 0.125em 0.25em;
  border-radius: 3px;
  font-size: 0.875em;
  font-family: "SF Mono", Monaco, Inconsolata, "Roboto Mono", "Source Code Pro", Menlo, Consolas, "DejaVu Sans Mono", monospace;
}

.prose pre {
  background-color: #1f2937;
  color: #f9fafb;
  padding: 1em;
  border-radius: 6px;
  overflow-x: auto;
  margin: 1.5em 0;
}

.prose pre code {
  background-color: transparent;
  padding: 0;
  color: inherit;
  font-family: "SF Mono", Monaco, Inconsolata, "Roboto Mono", "Source Code Pro", Menlo, Consolas, "DejaVu Sans Mono", monospace;
}
</style> 