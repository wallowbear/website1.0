<template>
  <div class="home-page relative min-h-screen overflow-hidden">
    <!-- Three.js 背景场景 -->
    <ThreeScene class="absolute inset-0" />
    
    <!-- 主要内容 -->
    <div class="relative z-10 flex items-center justify-center min-h-screen">
      <div class="text-center px-6 max-w-4xl mx-auto">
        <!-- 主标题 -->
        <h1 class="text-6xl md:text-8xl font-bold text-white mb-6 animate-fade-in">
          WallowBear
        </h1>
        
        <!-- 副标题 -->
        <p class="text-xl md:text-2xl text-white/80 mb-8 animate-slide-up">
          创造独特的数字体验
        </p>
        
        <!-- 描述文字 -->
        <p class="text-lg text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up-delay">
          我是一名充满激情的开发者，专注于前端技术和3D可视化。
          通过代码和创意，我致力于构建美观、实用且令人印象深刻的数字产品。
        </p>
        
        <!-- 行动按钮 -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay-2">
          <el-button
            type="primary"
            size="large"
            class="px-8 py-3 text-lg font-semibold"
            @click="$router.push('/projects')"
          >
            查看作品
          </el-button>
          
          <el-button
            size="large"
            class="px-8 py-3 text-lg font-semibold bg-white/10 border-white/30 text-white hover:bg-white/20"
            @click="$router.push('/about')"
          >
            了解更多
          </el-button>
        </div>
        
        <!-- 技能标签 -->
        <div class="mt-16 animate-slide-up-delay-3">
          <p class="text-white/60 mb-4">技术栈</p>
          <div class="flex flex-wrap justify-center gap-3">
            <el-tag
              v-for="skill in skills"
              :key="skill"
              class="bg-white/10 border-white/20 text-white"
              size="large"
            >
              {{ skill }}
            </el-tag>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 滚动提示 -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
      <div class="text-white/60 text-center">
        <p class="text-sm mb-2">向下滚动探索更多</p>
        <el-icon class="text-2xl">
          <arrow-down />
        </el-icon>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ThreeScene from '@/components/ThreeScene.vue'

/**
 * 技能列表
 */
const skills = [
  'Vue.js',
  'React',
  'TypeScript',
  'Three.js',
  'Node.js',
  'Python',
  'WebGL',
  'GSAP'
]
</script>

<style scoped>
.home-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* 动画类 */
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 1s ease-out;
}

.animate-slide-up {
  animation: slide-up 1s ease-out 0.3s both;
}

.animate-slide-up-delay {
  animation: slide-up 1s ease-out 0.6s both;
}

.animate-slide-up-delay-2 {
  animation: slide-up 1s ease-out 0.9s both;
}

.animate-slide-up-delay-3 {
  animation: slide-up 1s ease-out 1.2s both;
}
</style>