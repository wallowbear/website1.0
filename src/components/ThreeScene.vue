<template>
  <div ref="containerRef" class="three-scene w-full h-full"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import * as CANNON from 'cannon-es'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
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
let controls: OrbitControls
let animationId: number
let targetDistance: number
let world: CANNON.World
let sphereBody: CANNON.Body
let sphereMesh: THREE.Mesh

/**
 * 处理鼠标滚轮事件以平滑缩放
 * @param {WheelEvent} event - 滚轮事件
 */
const onWheel = (event: WheelEvent) => {
  event.preventDefault()
  const zoomSpeed = 1.5 // 控制缩放速度
  const delta = event.deltaY > 0 ? 1 : -1
  targetDistance += delta * zoomSpeed
  // 限制缩放范围
  targetDistance = Math.max(controls.minDistance, Math.min(controls.maxDistance, targetDistance))
}

/**
 * 跟踪按键状态
 */
const keyStates: { [key: string]: boolean } = {}

/**
 * 处理键盘按下事件
 * @param {KeyboardEvent} event - 键盘事件
 */
const onKeyDown = (event: KeyboardEvent) => {
  keyStates[event.code] = true
}

/**
 * 处理键盘抬起事件
 * @param {KeyboardEvent} event - 键盘事件
 */
const onKeyUp = (event: KeyboardEvent) => {
  keyStates[event.code] = false
}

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
  camera.position.set(0, 5, 15)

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

  // 创建相机控制器
  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.05
  controls.screenSpacePanning = false
  controls.minDistance = 3
  controls.maxDistance = 40
  controls.maxPolarAngle = Math.PI / 2 - 0.05
  controls.target.set(0, 2, 0)

  // 平滑缩放设置
  controls.enableZoom = false // 禁用默认缩放，我们将手动处理
  targetDistance = camera.position.distanceTo(controls.target)

  controls.update()

  // 初始化物理世界
  world = new CANNON.World()
  world.gravity.set(0, -9.82, 0) // 设置重力

  // 创建物理材质
  const groundMaterial = new CANNON.Material('ground')
  const spherePhysicsMaterial = new CANNON.Material('sphere')

  const contactMaterial = new CANNON.ContactMaterial(groundMaterial, spherePhysicsMaterial, {
    friction: 0.3, // 摩擦力
    restitution: 0.4, // 弹性
  })
  world.addContactMaterial(contactMaterial)

  // 创建lowpoly场景内容
  createLowPolyScene(scene, world, groundMaterial)

  // 创建一个球体
  const sphereGeometry = new THREE.SphereGeometry(1, 32, 32)
  const sphereVisualMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 })
  sphereMesh = new THREE.Mesh(sphereGeometry, sphereVisualMaterial)
  sphereMesh.castShadow = true
  sphereMesh.position.set(0, 10, 0)
  scene.add(sphereMesh)

  // 创建球体的物理实体
  const sphereShape = new CANNON.Sphere(1)
  sphereBody = new CANNON.Body({
    mass: 1,
    position: new CANNON.Vec3(0, 10, 0),
    shape: sphereShape,
    material: spherePhysicsMaterial, // 应用材质
  })
  world.addBody(sphereBody)

  // 添加光源
  const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
  scene.add(ambientLight)

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
  directionalLight.position.set(10, 20, 5)
  directionalLight.castShadow = true
  directionalLight.shadow.mapSize.width = 2048
  directionalLight.shadow.mapSize.height = 2048
  directionalLight.shadow.camera.near = 0.5
  directionalLight.shadow.camera.far = 50
  directionalLight.shadow.camera.left = -50
  directionalLight.shadow.camera.right = 50
  directionalLight.shadow.camera.top = 50
  directionalLight.shadow.camera.bottom = -50
  directionalLight.shadow.bias = -0.0005
  scene.add(directionalLight)

  // 添加事件监听
  document.addEventListener('keydown', onKeyDown)
  document.addEventListener('keyup', onKeyUp)
  container.addEventListener('wheel', onWheel, { passive: false })

  // 开始动画循环
  animate()
}

/**
 * 动画循环函数
 */
const animate = () => {
  animationId = requestAnimationFrame(animate)

  if (!camera || !controls) return

  // 处理相机移动
  // 更新物理世界
  world.step(1 / 60)

  // 更新球体位置
  if (sphereMesh && sphereBody) {
    sphereMesh.position.copy(sphereBody.position as unknown as THREE.Vector3)
    sphereMesh.quaternion.copy(sphereBody.quaternion as unknown as THREE.Quaternion)
  }

  // 处理相机移动
  const moveSpeed = 0.1
  const moveDirection = new THREE.Vector3()
  const forward = new THREE.Vector3()
  camera.getWorldDirection(forward)
  forward.y = 0
  forward.normalize()
  const right = new THREE.Vector3().crossVectors(forward, camera.up).normalize()

  if (keyStates['KeyW'] || keyStates['ArrowUp']) {
    moveDirection.add(forward)
  }
  if (keyStates['KeyS'] || keyStates['ArrowDown']) {
    moveDirection.sub(forward)
  }
  if (keyStates['KeyA'] || keyStates['ArrowLeft']) {
    moveDirection.sub(right)
  }
  if (keyStates['KeyD'] || keyStates['ArrowRight']) {
    moveDirection.add(right)
  }

  if (moveDirection.lengthSq() > 0) {
    moveDirection.normalize().multiplyScalar(moveSpeed)
    controls.target.add(moveDirection)
    camera.position.add(moveDirection)
  }

  // 平滑更新相机距离
  const currentDistance = camera.position.distanceTo(controls.target)
  if (Math.abs(currentDistance - targetDistance) > 0.01) {
    const newDistance = THREE.MathUtils.lerp(currentDistance, targetDistance, 0.1)
    const direction = new THREE.Vector3().subVectors(camera.position, controls.target).normalize()
    camera.position.copy(controls.target).add(direction.multiplyScalar(newDistance))
  }

  // 更新控制器
  controls.update()
  
  // 旋转场景中的对象
  scene.traverse((child) => {
    if (child.userData.rotate) {
      child.rotation.y += 0.005 // 减慢旋转速度
    }
  })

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
    renderer.domElement.remove()
    renderer.dispose()
  }
  if (controls) {
    controls.dispose()
  }
  window.removeEventListener('resize', handleResize)
  document.removeEventListener('keydown', onKeyDown)
  document.removeEventListener('keyup', onKeyUp)
  containerRef.value?.removeEventListener('wheel', onWheel)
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