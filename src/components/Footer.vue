<template>
  <footer class="relative z-10 bg-black/20 backdrop-blur-sm border-t border-white/10 mt-20">
    <div class="container mx-auto px-6 py-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- 品牌信息 -->
        <div class="text-center md:text-left">
          <h3 class="text-xl font-bold text-white mb-4">WallowBear</h3>
          <p class="text-white/70 text-sm leading-relaxed">
            专注于创造独特的数字体验，<br>
            用代码构建美好的世界。
          </p>
        </div>
        
        <!-- 快速链接 -->
        <div class="text-center">
          <h4 class="text-lg font-semibold text-white mb-4">快速链接</h4>
          <div class="flex flex-col space-y-2">
            <router-link
              v-for="item in quickLinks"
              :key="item.path"
              :to="item.path"
              class="text-white/70 hover:text-white transition-colors text-sm"
            >
              {{ item.name }}
            </router-link>
          </div>
        </div>
        
        <!-- 联系方式 -->
        <div class="text-center md:text-right">
          <h4 class="text-lg font-semibold text-white mb-4">联系方式</h4>
          <div class="flex justify-center md:justify-end space-x-4">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              class="text-white/70 hover:text-white transition-colors"
              :title="social.name"
            >
              <el-icon class="text-xl">
                <component :is="social.icon" />
              </el-icon>
            </a>
          </div>
        </div>
      </div>
      
      <!-- 版权信息 -->
      <div class="border-t border-white/10 mt-8 pt-6 text-center">
        <p class="text-white/50 text-sm">
          © {{ currentYear }} WallowBear. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'

/**
 * 当前年份
 */
const currentYear = computed(() => new Date().getFullYear())

/**
 * 快速链接配置
 */
const quickLinks = [
  { name: '首页', path: '/' },
  { name: '关于我', path: '/about' },
  { name: '项目展示', path: '/projects' },
  { name: '联系我', path: '/contact' },
]

/**
 * 社交媒体链接配置
 */
const socialLinks = [
  { name: 'GitHub', url: 'https://github.com', icon: 'Platform' },
  { name: 'Email', url: 'mailto:contact@wallowbear.com', icon: 'Message' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'Link' },
]
</script>