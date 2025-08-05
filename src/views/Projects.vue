<template>
  <div class="projects-page min-h-screen pt-20 pb-16">
    <div class="container mx-auto px-6">
      <!-- 页面标题 -->
      <div class="text-center mb-16">
        <h1 class="text-5xl md:text-6xl font-bold text-white mb-6">
          项目作品
        </h1>
        <p class="text-xl text-white/80 max-w-2xl mx-auto">
          探索我的创意项目和技术实践
        </p>
      </div>
      
      <!-- 项目筛选 -->
      <div class="flex justify-center mb-12">
        <div class="flex flex-wrap gap-3">
          <el-button
            v-for="category in categories"
            :key="category"
            :type="selectedCategory === category ? 'primary' : ''"
            :class="selectedCategory === category ? '' : 'bg-white/10 border-white/30 text-white hover:bg-white/20'"
            @click="selectedCategory = category"
          >
            {{ category }}
          </el-button>
        </div>
      </div>
      
      <!-- 项目网格 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="project in filteredProjects"
          :key="project.id"
          class="project-card group cursor-pointer"
          @click="openProjectDetail(project)"
        >
          <el-card class="h-full bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all duration-300">
            <!-- 项目图片 -->
            <div class="relative overflow-hidden rounded-lg mb-4 h-48 bg-gradient-to-br from-blue-400 to-purple-500">
              <div class="absolute inset-0 flex items-center justify-center">
                <el-icon class="text-6xl text-white/50">
                  <Picture />
                </el-icon>
              </div>
              <div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>
            
            <!-- 项目信息 -->
            <div class="space-y-3">
              <h3 class="text-xl font-bold text-white group-hover:text-blue-200 transition-colors">
                {{ project.title }}
              </h3>
              <p class="text-white/70 text-sm line-clamp-3">
                {{ project.description }}
              </p>
              
              <!-- 技术标签 -->
              <div class="flex flex-wrap gap-2">
                <el-tag
                  v-for="tech in project.technologies"
                  :key="tech"
                  size="small"
                  class="bg-blue-500/20 border-blue-400/30 text-blue-200"
                >
                  {{ tech }}
                </el-tag>
              </div>
              
              <!-- 项目链接 -->
              <div class="flex gap-3 pt-2">
                <el-button
                  v-if="project.demoUrl"
                  size="small"
                  type="primary"
                  @click.stop="openUrl(project.demoUrl)"
                >
                  在线演示
                </el-button>
                <el-button
                  v-if="project.githubUrl"
                  size="small"
                  class="bg-white/10 border-white/30 text-white hover:bg-white/20"
                  @click.stop="openUrl(project.githubUrl)"
                >
                  源码
                </el-button>
              </div>
            </div>
          </el-card>
        </div>
      </div>
      
      <!-- 项目详情对话框 -->
      <el-dialog
        v-model="dialogVisible"
        :title="selectedProject?.title"
        width="80%"
        class="project-dialog"
      >
        <div v-if="selectedProject" class="space-y-6">
          <!-- 项目图片 -->
          <div class="h-64 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
            <el-icon class="text-8xl text-white/50">
              <Picture />
            </el-icon>
          </div>
          
          <!-- 项目详情 -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 class="text-2xl font-bold mb-4">项目描述</h3>
              <p class="text-gray-600 leading-relaxed mb-6">
                {{ selectedProject.fullDescription }}
              </p>
              
              <h3 class="text-2xl font-bold mb-4">主要特性</h3>
              <ul class="space-y-2">
                <li
                  v-for="feature in selectedProject.features"
                  :key="feature"
                  class="flex items-start gap-2"
                >
                  <el-icon class="text-green-500 mt-1">
                    <Check />
                  </el-icon>
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold mb-4">技术栈</h3>
              <div class="flex flex-wrap gap-2 mb-6">
                <el-tag
                  v-for="tech in selectedProject.technologies"
                  :key="tech"
                  type="primary"
                >
                  {{ tech }}
                </el-tag>
              </div>
              
              <h3 class="text-2xl font-bold mb-4">项目链接</h3>
              <div class="space-y-3">
                <el-button
                  v-if="selectedProject.demoUrl"
                  type="primary"
                  size="large"
                  class="w-full"
                  @click="openUrl(selectedProject.demoUrl)"
                >
                  查看在线演示
                </el-button>
                <el-button
                  v-if="selectedProject.githubUrl"
                  size="large"
                  class="w-full"
                  @click="openUrl(selectedProject.githubUrl)"
                >
                  查看源代码
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Picture, Check } from '@element-plus/icons-vue'

/**
 * 项目接口定义
 */
interface Project {
  id: number
  title: string
  description: string
  fullDescription: string
  category: string
  technologies: string[]
  features: string[]
  demoUrl?: string
  githubUrl?: string
}

/**
 * 响应式数据
 */
const selectedCategory = ref('全部')
const dialogVisible = ref(false)
const selectedProject = ref<Project | null>(null)

/**
 * 项目分类
 */
const categories = ['全部', 'Web应用', '3D可视化', '移动端', '工具库']

/**
 * 项目数据
 */
const projects: Project[] = [
  {
    id: 1,
    title: '3D产品展示平台',
    description: '基于Three.js开发的交互式3D产品展示平台，支持模型加载、材质编辑和动画控制。',
    fullDescription: '这是一个功能完整的3D产品展示平台，允许用户上传3D模型，进行实时编辑和展示。平台支持多种3D格式，提供丰富的交互功能和自定义选项。',
    category: '3D可视化',
    technologies: ['Three.js', 'Vue.js', 'TypeScript', 'WebGL'],
    features: [
      '支持多种3D模型格式',
      '实时材质和光照编辑',
      '流畅的相机控制',
      '响应式设计',
      '性能优化'
    ],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example/3d-showcase'
  },
  {
    id: 2,
    title: '数据可视化仪表板',
    description: '现代化的数据可视化仪表板，集成多种图表类型和实时数据更新功能。',
    fullDescription: '一个企业级的数据可视化解决方案，提供丰富的图表组件和灵活的配置选项。支持实时数据流，具有良好的性能和用户体验。',
    category: 'Web应用',
    technologies: ['Vue.js', 'D3.js', 'ECharts', 'WebSocket'],
    features: [
      '多种图表类型',
      '实时数据更新',
      '自定义主题',
      '数据导出功能',
      '移动端适配'
    ],
    demoUrl: 'https://dashboard.example.com',
    githubUrl: 'https://github.com/example/dashboard'
  },
  {
    id: 3,
    title: 'React组件库',
    description: '高质量的React组件库，提供丰富的UI组件和完整的设计系统。',
    fullDescription: '一个专业的React组件库，包含50+个高质量组件，支持TypeScript，具有完整的文档和示例。遵循现代设计原则，易于使用和定制。',
    category: '工具库',
    technologies: ['React', 'TypeScript', 'Storybook', 'Jest'],
    features: [
      '50+个组件',
      'TypeScript支持',
      '完整文档',
      '主题定制',
      '单元测试覆盖'
    ],
    githubUrl: 'https://github.com/example/react-components'
  },
  {
    id: 4,
    title: '移动端商城应用',
    description: '基于React Native开发的移动端商城应用，具有完整的购物流程和支付功能。',
    fullDescription: '一个功能完整的移动端电商应用，包含商品浏览、购物车、订单管理、支付等核心功能。采用现代化的UI设计，提供流畅的用户体验。',
    category: '移动端',
    technologies: ['React Native', 'Redux', 'TypeScript', 'Node.js'],
    features: [
      '商品浏览和搜索',
      '购物车管理',
      '订单处理',
      '支付集成',
      '用户中心'
    ],
    demoUrl: 'https://app.example.com'
  },
  {
    id: 5,
    title: 'WebGL粒子系统',
    description: '高性能的WebGL粒子系统，支持复杂的粒子效果和实时交互。',
    fullDescription: '一个强大的WebGL粒子系统，能够渲染数万个粒子，支持多种粒子行为和视觉效果。适用于游戏、数据可视化和艺术创作。',
    category: '3D可视化',
    technologies: ['WebGL', 'GLSL', 'JavaScript', 'Canvas'],
    features: [
      '高性能渲染',
      '多种粒子效果',
      '实时交互',
      '可配置参数',
      '跨平台兼容'
    ],
    demoUrl: 'https://particles.example.com',
    githubUrl: 'https://github.com/example/webgl-particles'
  },
  {
    id: 6,
    title: '在线协作工具',
    description: '实时协作的在线工具，支持多人同时编辑和实时同步。',
    fullDescription: '一个现代化的在线协作平台，支持实时多人编辑、版本控制、评论系统等功能。采用WebSocket技术确保数据同步的实时性和准确性。',
    category: 'Web应用',
    technologies: ['Vue.js', 'Socket.io', 'Node.js', 'MongoDB'],
    features: [
      '实时多人协作',
      '版本历史',
      '评论系统',
      '权限管理',
      '离线支持'
    ],
    demoUrl: 'https://collab.example.com'
  }
]

/**
 * 过滤后的项目列表
 */
const filteredProjects = computed(() => {
  if (selectedCategory.value === '全部') {
    return projects
  }
  return projects.filter(project => project.category === selectedCategory.value)
})

/**
 * 打开项目详情
 */
const openProjectDetail = (project: Project) => {
  selectedProject.value = project
  dialogVisible.value = true
}

/**
 * 打开外部链接
 */
const openUrl = (url: string) => {
  window.open(url, '_blank')
}
</script>

<style scoped>
.projects-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.project-card {
  transition: transform 0.3s ease;
}

.project-card:hover {
  transform: translateY(-5px);
}

:deep(.el-card) {
  background: rgba(255, 255, 255, 0.1) !important;
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
  backdrop-filter: blur(10px);
}

:deep(.project-dialog .el-dialog) {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>