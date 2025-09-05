<template>
  <div>
    <div class="container mx-auto px-4 pt-4 pb-8 md:pt-6 md:pb-12">
      <h1 class="font-bold mb-6 text-center" style="font-size: 1.5rem;">NEWS</h1>
      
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
        <div v-else-if="newsPosts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-12 lg:gap-16 xl:gap-20">
          <article v-for="post in newsPosts" :key="post.id" class="rounded-lg overflow-hidden">
            <!-- カテゴリーラベルと日付（画像上に配置） -->
            <div class="py-3 flex items-center justify-between">
              <!-- カテゴリーラベル -->
              <span v-if="post.category" class="text-xs font-medium text-gray-900">
                {{ post.category.name }}
              </span>
              <time class="text-xs text-gray-900">
                {{ formatDate(post.publishDate || post.publishedAt) }}
              </time>
            </div>
            
            <!-- 画像部分（常に表示） -->
            <div class="relative h-48 overflow-hidden bg-gray-200 cursor-pointer" @click="openNewsDetail(post)">
              <img 
                :src="post.Image ? `${STRAPI_API_URL}${post.Image.url}` : '/images/common/logo-sanosuke-color.png'"
                :alt="post.Image ? (post.Image.alternativeText || post.title) : post.title"
                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <!-- カードコンテンツ -->
            <div class="pt-3">
              <!-- タイトル -->
              <h2 
                @click="openNewsDetail(post)"
                class="font-normal text-gray-900 hover:text-stone-600 cursor-pointer transition-colors duration-200 line-clamp-2"
                style="font-size: 16px;"
              >
                {{ post.title }}
              </h2>
            </div>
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
                {{ formatDate(selectedNews.publishDate || selectedNews.publishedAt) }}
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
          <!-- 画像がある場合は表示 -->
          <div v-if="selectedNews.Image" class="mb-6">
            <img 
              :src="`${STRAPI_API_URL}${selectedNews.Image.url}`"
              :alt="selectedNews.Image.alternativeText || selectedNews.title"
              class="w-full h-auto max-h-96 object-contain rounded-lg"
            />
          </div>
          <div class="prose max-w-none" v-html="formatContent(selectedNews.content)"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const newsPosts = ref([])
const loading = ref(true)
const error = ref(null)
const selectedNews = ref(null)

// Strapi APIのベースURL（明示的に1337を指定）
const STRAPI_API_URL = 'http://localhost:1337'

// ニュース記事を取得
const fetchNews = async () => {
  try {
    loading.value = true
    error.value = null
    
    console.log('Strapi API URL:', STRAPI_API_URL)
    
    const response = await fetch(`${STRAPI_API_URL}/api/news-articles?populate=*&sort=publishedAt:desc`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('Strapi response:', data)
    
    if (data.data) {
      newsPosts.value = data.data
    } else {
      newsPosts.value = []
    }
  } catch (err) {
    console.error('ニュース記事の取得に失敗しました:', err)
    error.value = `ニュース記事の読み込みに失敗しました: ${err.message}`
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

// Strapiのリッチテキストエディタ形式のcontentをHTMLに変換
// MarkdownリンクをHTMLリンクに変換する関数
const convertMarkdownLinks = (text) => {
  if (!text) return text
  
  // HTMLエンティティをデコード
  let cleanText = text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
  
  // 既にHTMLタグが含まれている場合は処理をスキップ
  if (cleanText.includes('<a href=')) {
    return cleanText
  }
  
  // 通常のMarkdownリンク [テキスト](URL) を処理
  let result = cleanText.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, linkText, url) => {
    // URLが "link" の場合は、リンクテキストをURLとして使用
    if (url === 'link' && linkText.startsWith('http')) {
      return `<a href="${linkText}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 underline">${linkText}</a>`
    }
    // 通常のMarkdownリンク
    return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 underline">${linkText}</a>`
  })
  
  // 単純なURLも自動的にリンク化（既にリンク化されていない場合のみ）
  if (!result.includes('<a href=')) {
    result = result.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 underline">$1</a>')
  }
  
  return result
}

const formatContent = (content) => {
  if (!content) return ''
  
  let parsedContent = content
  
  // 文字列の場合はJSONとしてパースを試行
  if (typeof content === 'string') {
    try {
      parsedContent = JSON.parse(content)
    } catch (e) {
      // JSONパースに失敗した場合は、Markdownリンクを変換して改行を<br>に変換して返す
      return convertMarkdownLinks(content).replace(/\n/g, '<br>')
    }
  }
  
  // 配列の場合はStrapiのリッチテキストエディタ形式として処理
  if (Array.isArray(parsedContent)) {
    return parsedContent.map(block => {
      if (block.type === 'paragraph') {
        const text = block.children?.map(child => {
          if (child.type === 'text') {
            // 改行文字を<br>に変換し、Markdownリンクも変換
            const textWithBreaks = (child.text || '').replace(/\n/g, '<br>')
            return convertMarkdownLinks(textWithBreaks)
          } else if (child.type === 'link') {
            const linkText = child.children?.map(linkChild => 
              (linkChild.text || '').replace(/\n/g, '<br>')
            ).join('') || ''
            return `<a href="${child.url}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 underline">${linkText}</a>`
          }
          return ''
        }).join('') || ''
        return text ? `<p>${text}</p>` : '<p></p>'
      } else if (block.type === 'heading') {
        const level = block.level || 1
        const text = block.children?.map(child => {
          const textWithBreaks = (child.text || '').replace(/\n/g, '<br>')
          return convertMarkdownLinks(textWithBreaks)
        }).join('') || ''
        return `<h${level}>${text}</h${level}>`
      } else if (block.type === 'list') {
        const listItems = block.children?.map(item => {
          const itemText = item.children?.map(child => {
            const textWithBreaks = (child.text || '').replace(/\n/g, '<br>')
            return convertMarkdownLinks(textWithBreaks)
          }).join('') || ''
          return `<li>${itemText}</li>`
        }).join('') || ''
        const listTag = block.format === 'ordered' ? 'ol' : 'ul'
        return `<${listTag}>${listItems}</${listTag}>`
      } else if (block.type === 'quote') {
        const text = block.children?.map(child => {
          const textWithBreaks = (child.text || '').replace(/\n/g, '<br>')
          return convertMarkdownLinks(textWithBreaks)
        }).join('') || ''
        return `<blockquote class="border-l-4 border-gray-300 pl-4 italic">${text}</blockquote>`
      }
      return ''
    }).join('')
  }
  
  return ''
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
  console.log('クエリパラメータの記事ID:', articleId, typeof articleId)
  console.log('利用可能な記事:', newsPosts.value)
  if (articleId && newsPosts.value.length > 0) {
    // 文字列と数値の両方に対応
    const article = newsPosts.value.find(post => 
      post.id == articleId || post.id === articleId || String(post.id) === articleId
    )
    console.log('見つかった記事:', article)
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
watch(newsPosts, (newPosts) => {
  console.log('記事が読み込まれました:', newPosts.length)
  if (newPosts.length > 0) {
    // 少し遅延を入れてからクエリパラメータをチェック
    setTimeout(() => {
      openArticleFromQuery()
    }, 100)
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