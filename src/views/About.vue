<template>
  <div class="about-page min-h-screen pt-20 pb-16">
    <div class="container mx-auto px-6">
      <!-- 页面标题 -->
      <div class="text-center mb-16">
        <h1 class="text-5xl md:text-6xl font-bold text-white mb-6">
          关于我
        </h1>
        <p class="text-xl text-white/80 max-w-2xl mx-auto">
          了解我的技能、经验和创作理念
        </p>
      </div>
      
      <!-- 主要内容区域 -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <!-- 个人介绍 -->
        <div class="space-y-6">
          <el-card class="bg-white/10 backdrop-blur-md border-white/20">
            <template #header>
              <h2 class="text-2xl font-bold text-white">个人简介</h2>
            </template>
            <div class="text-white/80 space-y-4">
              <p>
                你好！我是WallowBear，一名热爱技术和创新的前端开发者。
                我专注于创建美观、高性能的Web应用程序，特别擅长3D可视化和交互设计。
              </p>
              <p>
                我相信技术应该服务于人，通过优雅的代码和精心的设计，
                我致力于为用户创造直观、愉悦的数字体验。
              </p>
              <p>
                在工作之余，我喜欢探索新技术、参与开源项目，
                并通过博客和社区分享我的学习心得。
              </p>
            </div>
          </el-card>
        </div>
        
        <!-- 技能展示 -->
        <div class="space-y-6">
          <el-card class="bg-white/10 backdrop-blur-md border-white/20">
            <template #header>
              <h2 class="text-2xl font-bold text-white">技能专长</h2>
            </template>
            <div class="space-y-4">
              <div
                v-for="skill in skillCategories"
                :key="skill.category"
                class="space-y-2"
              >
                <h3 class="text-lg font-semibold text-white">{{ skill.category }}</h3>
                <div class="flex flex-wrap gap-2">
                  <el-tag
                    v-for="item in skill.items"
                    :key="item.name"
                    :type="item.level === 'expert' ? 'success' : item.level === 'advanced' ? 'warning' : 'info'"
                    class="mb-1"
                  >
                    {{ item.name }}
                  </el-tag>
                </div>
              </div>
            </div>
          </el-card>
        </div>
      </div>
      
      <!-- 经验时间线 -->
      <div class="mb-20">
        <h2 class="text-3xl font-bold text-white text-center mb-12">工作经历</h2>
        <el-timeline class="max-w-4xl mx-auto">
          <el-timeline-item
            v-for="experience in experiences"
            :key="experience.id"
            :timestamp="experience.period"
            placement="top"
            size="large"
          >
            <el-card class="bg-white/10 backdrop-blur-md border-white/20">
              <h3 class="text-xl font-bold text-white mb-2">{{ experience.title }}</h3>
              <p class="text-lg text-blue-200 mb-3">{{ experience.company }}</p>
              <p class="text-white/80">{{ experience.description }}</p>
              <div class="mt-4 flex flex-wrap gap-2">
                <el-tag
                  v-for="tech in experience.technologies"
                  :key="tech"
                  size="small"
                  class="bg-blue-500/20 border-blue-400/30 text-blue-200"
                >
                  {{ tech }}
                </el-tag>
              </div>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </div>
      
      <!-- 联系方式 -->
      <div class="text-center">
        <h2 class="text-3xl font-bold text-white mb-8">让我们一起创造</h2>
        <p class="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          如果你有有趣的项目想法，或者想要合作，欢迎随时联系我！
        </p>
        <el-button
          type="primary"
          size="large"
          class="px-8 py-3 text-lg font-semibold"
          @click="$router.push('/contact')"
        >
          联系我
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 技能分类数据
 */
const skillCategories = [
  {
    category: '前端开发',
    items: [
      { name: 'Vue.js', level: 'expert' },
      { name: 'React', level: 'advanced' },
      { name: 'TypeScript', level: 'expert' },
      { name: 'JavaScript', level: 'expert' },
      { name: 'HTML/CSS', level: 'expert' },
    ]
  },
  {
    category: '3D & 可视化',
    items: [
      { name: 'Three.js', level: 'advanced' },
      { name: 'WebGL', level: 'intermediate' },
      { name: 'GSAP', level: 'advanced' },
      { name: 'D3.js', level: 'intermediate' },
    ]
  },
  {
    category: '后端 & 工具',
    items: [
      { name: 'Node.js', level: 'advanced' },
      { name: 'Python', level: 'intermediate' },
      { name: 'Git', level: 'expert' },
      { name: 'Docker', level: 'intermediate' },
    ]
  }
]

/**
 * 工作经历数据
 */
const experiences = [
  {
    id: 1,
    title: '高级前端开发工程师',
    company: '创新科技公司',
    period: '2022-至今',
    description: '负责公司核心产品的前端架构设计和开发，主导了多个大型项目的技术选型和实施。',
    technologies: ['Vue.js', 'TypeScript', 'Three.js', 'Node.js']
  },
  {
    id: 2,
    title: '前端开发工程师',
    company: '数字媒体工作室',
    period: '2020-2022',
    description: '专注于交互式Web应用开发，参与了多个获奖的数字艺术项目。',
    technologies: ['React', 'WebGL', 'GSAP', 'Canvas']
  },
  {
    id: 3,
    title: '初级前端开发工程师',
    company: '互联网初创公司',
    period: '2019-2020',
    description: '参与公司产品的前端开发工作，快速学习和掌握了现代前端开发技术栈。',
    technologies: ['JavaScript', 'Vue.js', 'CSS3', 'Webpack']
  }
]
</script>

<style scoped>
.about-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

:deep(.el-card) {
  background: rgba(255, 255, 255, 0.1) !important;
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
  backdrop-filter: blur(10px);
}

:deep(.el-card__header) {
  background: rgba(255, 255, 255, 0.05) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
}

:deep(.el-timeline-item__timestamp) {
  color: rgba(255, 255, 255, 0.8) !important;
  font-weight: 600;
}
</style>