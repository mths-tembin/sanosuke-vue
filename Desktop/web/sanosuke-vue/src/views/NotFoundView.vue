<template>
  <div class="flex items-center justify-center">
    <div class="text-center">
      <h1 class="text-6xl md:text-8xl font-bold mb-4">404</h1>
      <h2 class="text-2xl md:text-3xl font-semibold mb-4">Page Not Found</h2>
      <p class="text-lg mb-8">The page you're looking for doesn't exist.</p>
      <router-link 
        to="/" 
        class="inline-block px-6 py-3 bg-[#aa7748] text-white rounded-lg hover:bg-[#8a5f3a] transition-colors"
      >
        Go Home
      </router-link>
    </div>
  </div>
</template>

<script setup>
// NotFoundView
</script> 