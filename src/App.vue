<template>
  <div id="app" class="relative">
    <!-- 导航栏 -->
    <Navigation />
    
    <!-- 主要内容区域 -->
    <main class="relative z-10">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    
    <!-- 页脚 -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navigation from '@/components/Navigation.vue'
import Footer from '@/components/Footer.vue'
</script>

<style scoped>
#app {
  position: relative;
  min-height: 100vh;
}
</style>