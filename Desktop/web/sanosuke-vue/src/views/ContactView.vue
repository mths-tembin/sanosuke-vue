<template>
  <div>
    <div class="container mx-auto px-4 py-8 md:py-12">
      <h1 class="text-lg md:text-xl font-bold mb-6 text-center">CONTACT</h1>
      
      <div class="max-w-2xl mx-auto">
        <form @submit.prevent="submitForm" class="space-y-6">
          <div>
            <label for="name" class="block text-sm font-medium mb-2">Name</label>
            <input 
              id="name"
              v-model="form.name"
              type="text" 
              placeholder="お名前"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#aa7748] focus:border-transparent"
            />
          </div>
          
          <div>
            <label for="email" class="block text-sm font-medium mb-2">Email</label>
            <input 
              id="email"
              v-model="form.email"
              type="email" 
              placeholder="メールアドレス"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#aa7748] focus:border-transparent"
            />
          </div>
          
          <div>
            <label for="subject" class="block text-sm font-medium mb-2">Subject</label>
            <input 
              id="subject"
              v-model="form.subject"
              type="text" 
              placeholder="件名"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#aa7748] focus:border-transparent"
            />
          </div>
          
          <div>
            <label for="message" class="block text-sm font-medium mb-2">Message</label>
            <textarea 
              id="message"
              v-model="form.message"
              placeholder="メッセージ"
              rows="6" 
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#aa7748] focus:border-transparent"
            ></textarea>
          </div>
          
          <div class="flex justify-center">
            <button 
              type="submit"
              :disabled="isSubmitting"
              class="px-8 py-3 bg-[#aa7748] text-white rounded-lg hover:bg-[#8a5f3a] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </div>
        </form>
        
        <!-- 連絡先情報 -->
        <div class="mt-12 pt-8 border-t">
          <h2 class="text-lg font-semibold mb-6 text-center">Contact Information</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="text-center">
              <div class="text-3xl mb-2">📧</div>
              <h3 class="font-semibold mb-2">Email</h3>
              <p>contact@sanosuke.com</p>
            </div>
            <div class="text-center">
              <div class="text-3xl mb-2">📱</div>
              <h3 class="font-semibold mb-2">Phone</h3>
              <p>+81-90-XXXX-XXXX</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)

const submitForm = async () => {
  isSubmitting.value = true
  
  // 実際の送信処理をここに実装
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // フォームをリセット
  form.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
  
  isSubmitting.value = false
  alert('メッセージを送信しました。ありがとうございます。')
}
</script> 