<template>
  <div id="app" class="relative">
    <!-- 导航栏 -->
    <Navigation v-if="showNavAndFooter" />
    
    <!-- 主要内容区域 -->
    <main class="relative">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    
    <!-- 页脚 -->
    <Footer v-if="showNavAndFooter" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Navigation from '@/components/Navigation.vue'
import Footer from '@/components/Footer.vue'

const route = useRoute()
const showNavAndFooter = computed(() => route.path !== '/')
</script>

<style scoped>
#app {
  position: relative;
  min-height: 100vh;
}
</style>