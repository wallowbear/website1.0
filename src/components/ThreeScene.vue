<template>
  <div ref="containerRef" class="three-scene w-full h-full"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import { createLowPolyScene } from '@/utils/threeUtils'

/**
 * 容器引用
 */
const containerRef = ref<HTMLElement>()

/**
 * Three.js 相关变量
 */
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let renderer: THREE.WebGLRenderer
let animationId: number

/**
 * 初始化Three.js场景
 */
const initThreeScene = () => {
  if (!containerRef.value) return

  const container = containerRef.value
  const width = container.clientWidth
  const height = container.clientHeight

  // 创建场景
  scene = new THREE.Scene()
  scene.fog = new THREE.Fog(0x667eea, 1, 100)

  // 创建相机
  camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
  camera.position.set(0, 5, 10)

  // 创建渲染器
  renderer = new THREE.WebGLRenderer({ 
    antialias: true, 
    alpha: true,
    powerPreference: 'high-performance'
  })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.outputColorSpace = THREE.SRGBColorSpace

  container.appendChild(renderer.domElement)

  // 创建lowpoly场景内容
  createLowPolyScene(scene)

  // 添加光源
  const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
  scene.add(ambientLight)

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
  directionalLight.position.set(10, 10, 5)
  directionalLight.castShadow = true
  directionalLight.shadow.mapSize.width = 2048
  directionalLight.shadow.mapSize.height = 2048
  scene.add(directionalLight)

  // 开始动画循环
  animate()
}

/**
 * 动画循环函数
 */
const animate = () => {
  animationId = requestAnimationFrame(animate)
  
  // 旋转场景中的对象
  scene.traverse((child) => {
    if (child.userData.rotate) {
      child.rotation.y += 0.01
    }
  })

  // 相机轻微摆动
  camera.position.x = Math.sin(Date.now() * 0.0005) * 2
  camera.lookAt(0, 0, 0)

  renderer.render(scene, camera)
}

/**
 * 处理窗口大小变化
 */
const handleResize = () => {
  if (!containerRef.value) return

  const width = containerRef.value.clientWidth
  const height = containerRef.value.clientHeight

  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height)
}

/**
 * 组件挂载时初始化
 */
onMounted(() => {
  initThreeScene()
  window.addEventListener('resize', handleResize)
})

/**
 * 组件卸载时清理资源
 */
onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  if (renderer) {
    renderer.dispose()
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.three-scene {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
}

.three-scene canvas {
  display: block;
}
</style>