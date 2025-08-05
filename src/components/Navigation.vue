<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
    <div class="container mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <router-link to="/" class="text-2xl font-bold text-white hover:text-blue-200 transition-colors">
          WallowBear
        </router-link>
        
        <!-- 桌面端导航菜单 -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="text-white/80 hover:text-white transition-colors font-medium"
            active-class="text-white"
          >
            {{ item.name }}
          </router-link>
        </div>
        
        <!-- 移动端菜单按钮 -->
        <el-button
          class="md:hidden"
          type="text"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <el-icon class="text-white text-xl">
            <Menu v-if="!mobileMenuOpen" />
            <Close v-else />
          </el-icon>
        </el-button>
      </div>
      
      <!-- 移动端菜单 -->
      <transition name="slide-up">
        <div v-if="mobileMenuOpen" class="md:hidden mt-4 pb-4">
          <div class="flex flex-col space-y-4">
            <router-link
              v-for="item in navItems"
              :key="item.path"
              :to="item.path"
              class="text-white/80 hover:text-white transition-colors font-medium"
              active-class="text-white"
              @click="mobileMenuOpen = false"
            >
              {{ item.name }}
            </router-link>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Menu, Close } from '@element-plus/icons-vue'

/**
 * 移动端菜单状态
 */
const mobileMenuOpen = ref(false)

/**
 * 导航菜单项配置
 */
const navItems = [
  { name: '首页', path: '/' },
  { name: '关于', path: '/about' },
  { name: '项目', path: '/projects' },
  { name: '联系', path: '/contact' },
]
</script>