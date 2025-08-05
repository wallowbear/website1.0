<template>
  <div class="contact-page min-h-screen pt-20 pb-16">
    <div class="container mx-auto px-6">
      <!-- 页面标题 -->
      <div class="text-center mb-16">
        <h1 class="text-5xl md:text-6xl font-bold text-white mb-6">
          联系我
        </h1>
        <p class="text-xl text-white/80 max-w-2xl mx-auto">
          有项目想法？让我们一起讨论并创造出色的作品
        </p>
      </div>
      
      <!-- 主要内容 -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        <!-- 联系表单 -->
        <div>
          <el-card class="bg-white/10 backdrop-blur-md border-white/20">
            <template #header>
              <h2 class="text-2xl font-bold text-white">发送消息</h2>
            </template>
            
            <el-form
              ref="formRef"
              :model="form"
              :rules="rules"
              label-position="top"
              class="space-y-6"
            >
              <el-form-item label="姓名" prop="name">
                <el-input
                  v-model="form.name"
                  placeholder="请输入您的姓名"
                  size="large"
                  class="contact-input"
                />
              </el-form-item>
              
              <el-form-item label="邮箱" prop="email">
                <el-input
                  v-model="form.email"
                  type="email"
                  placeholder="请输入您的邮箱地址"
                  size="large"
                  class="contact-input"
                />
              </el-form-item>
              
              <el-form-item label="主题" prop="subject">
                <el-input
                  v-model="form.subject"
                  placeholder="请输入消息主题"
                  size="large"
                  class="contact-input"
                />
              </el-form-item>
              
              <el-form-item label="消息内容" prop="message">
                <el-input
                  v-model="form.message"
                  type="textarea"
                  :rows="6"
                  placeholder="请详细描述您的项目需求或想法..."
                  class="contact-input"
                />
              </el-form-item>
              
              <el-form-item>
                <el-button
                  type="primary"
                  size="large"
                  class="w-full"
                  :loading="submitting"
                  @click="submitForm"
                >
                  {{ submitting ? '发送中...' : '发送消息' }}
                </el-button>
              </el-form-item>
            </el-form>
          </el-card>
        </div>
        
        <!-- 联系信息 -->
        <div class="space-y-8">
          <!-- 联系方式 -->
          <el-card class="bg-white/10 backdrop-blur-md border-white/20">
            <template #header>
              <h2 class="text-2xl font-bold text-white">联系方式</h2>
            </template>
            
            <div class="space-y-6">
              <div
                v-for="contact in contactMethods"
                :key="contact.type"
                class="flex items-center gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              >
                <div class="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <el-icon class="text-2xl text-blue-200">
                    <component :is="contact.icon" />
                  </el-icon>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-white">{{ contact.type }}</h3>
                  <p class="text-white/70">{{ contact.value }}</p>
                </div>
              </div>
            </div>
          </el-card>
          
          <!-- 社交媒体 -->
          <el-card class="bg-white/10 backdrop-blur-md border-white/20">
            <template #header>
              <h2 class="text-2xl font-bold text-white">社交媒体</h2>
            </template>
            
            <div class="grid grid-cols-2 gap-4">
              <a
                v-for="social in socialLinks"
                :key="social.name"
                :href="social.url"
                target="_blank"
                class="flex items-center gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
              >
                <el-icon class="text-2xl text-white/70 group-hover:text-white">
                  <component :is="social.icon" />
                </el-icon>
                <span class="text-white/70 group-hover:text-white font-medium">
                  {{ social.name }}
                </span>
              </a>
            </div>
          </el-card>
          
          <!-- 工作时间 -->
          <el-card class="bg-white/10 backdrop-blur-md border-white/20">
            <template #header>
              <h2 class="text-2xl font-bold text-white">工作时间</h2>
            </template>
            
            <div class="space-y-3 text-white/80">
              <div class="flex justify-between">
                <span>周一 - 周五</span>
                <span>9:00 - 18:00</span>
              </div>
              <div class="flex justify-between">
                <span>周六</span>
                <span>10:00 - 16:00</span>
              </div>
              <div class="flex justify-between">
                <span>周日</span>
                <span>休息</span>
              </div>
              <div class="mt-4 p-3 bg-blue-500/20 rounded-lg">
                <p class="text-sm text-blue-200">
                  紧急项目可随时联系，我会尽快回复
                </p>
              </div>
            </div>
          </el-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, type FormInstance } from 'element-plus'

/**
 * 表单引用
 */
const formRef = ref<FormInstance>()

/**
 * 提交状态
 */
const submitting = ref(false)

/**
 * 表单数据
 */
const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

/**
 * 表单验证规则
 */
const rules = {
  name: [
    { required: true, message: '请输入您的姓名', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  subject: [
    { required: true, message: '请输入消息主题', trigger: 'blur' }
  ],
  message: [
    { required: true, message: '请输入消息内容', trigger: 'blur' },
    { min: 10, message: '消息内容至少10个字符', trigger: 'blur' }
  ]
}

/**
 * 联系方式数据
 */
const contactMethods = [
  {
    type: '邮箱',
    value: 'contact@wallowbear.com',
    icon: 'message'
  },
  {
    type: '电话',
    value: '+86 138 0000 0000',
    icon: 'phone'
  },
  {
    type: '地址',
    value: '中国 · 北京 · 朝阳区',
    icon: 'location'
  }
]

/**
 * 社交媒体链接
 */
const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com',
    icon: 'platform'
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com',
    icon: 'link'
  },
  {
    name: '微博',
    url: 'https://weibo.com',
    icon: 'platform'
  },
  {
    name: '知乎',
    url: 'https://zhihu.com',
    icon: 'link'
  }
]

/**
 * 提交表单
 */
const submitForm = async () => {
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
    submitting.value = true
    
    // 模拟提交过程
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    ElMessage.success('消息发送成功！我会尽快回复您。')
    
    // 重置表单
    formRef.value.resetFields()
  } catch (error) {
    ElMessage.error('请检查表单信息是否完整')
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.contact-page {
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

:deep(.el-form-item__label) {
  color: rgba(255, 255, 255, 0.9) !important;
  font-weight: 600;
}

:deep(.contact-input .el-input__wrapper) {
  background: rgba(255, 255, 255, 0.1) !important;
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
  backdrop-filter: blur(5px);
}

:deep(.contact-input .el-input__inner) {
  color: white !important;
}

:deep(.contact-input .el-input__inner::placeholder) {
  color: rgba(255, 255, 255, 0.5) !important;
}

:deep(.contact-input .el-textarea__inner) {
  background: rgba(255, 255, 255, 0.1) !important;
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
  color: white !important;
  backdrop-filter: blur(5px);
}

:deep(.contact-input .el-textarea__inner::placeholder) {
  color: rgba(255, 255, 255, 0.5) !important;
}
</style>