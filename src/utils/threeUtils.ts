import * as THREE from 'three'
import * as CANNON from 'cannon-es'
import { createNoise2D } from 'simplex-noise'

/**
 * 创建lowpoly风格的几何体材质
 */
export const createLowPolyMaterial = (color: number, opacity = 1): THREE.MeshLambertMaterial => {
  return new THREE.MeshLambertMaterial({
    color,
    transparent: opacity < 1,
    opacity,
    flatShading: true,
  })
}

/**
 * 创建lowpoly风格的山脉
 */
// export const createLowPolyMountains = (noise2D: (x: number, y: number) => number): THREE.Group => {
//   const group = new THREE.Group()
//
//   // 创建多个山峰
//   for (let i = 0; i < 5; i++) {
//     const geometry = new THREE.ConeGeometry(
//       Math.random() * 3 + 2, // 底面半径
//       Math.random() * 8 + 5, // 高度
//       6, // 分段数，创建lowpoly效果
//     )
//
//     const material = createLowPolyMaterial(
//       new THREE.Color().setHSL(0.6 + Math.random() * 0.1, 0.7, 0.3 + Math.random() * 0.2).getHex(),
//     )
//
//     const mountain = new THREE.Mesh(geometry, material)
//     const posX = (Math.random() - 0.5) * 40
//     const posZ = (Math.random() - 0.5) * 40
//     const posY = noise2D(posX / 20, posZ / 20) * 3
//
//     mountain.position.set(
//       posX,
//       posY,
//       posZ,
//     )
//     mountain.castShadow = true
//     mountain.receiveShadow = true
//
//     group.add(mountain)
//   }
//
//   return group
// }

/**
 * 创建lowpoly风格的树木
 */
export const createLowPolyTrees = (noise2D: (x: number, y: number) => number): THREE.Group => {
  const group = new THREE.Group()

  for (let i = 0; i < 15; i++) {
    const treeGroup = new THREE.Group()

    // 树干
    const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 2, 6)
    const trunkMaterial = createLowPolyMaterial(0x8B4513)
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial)
    trunk.position.y = 1
    trunk.castShadow = true
    treeGroup.add(trunk)

    // 树冠
    const crownGeometry = new THREE.ConeGeometry(1.5, 3, 6)
    const crownMaterial = createLowPolyMaterial(0x228B22)
    const crown = new THREE.Mesh(crownGeometry, crownMaterial)
    crown.position.y = 3.5
    crown.castShadow = true
    treeGroup.add(crown)

    // 随机位置
    const posX = (Math.random() - 0.5) * 80
    const posZ = (Math.random() - 0.5) * 80
    const groundY = noise2D(posX / 20, -posZ / 20) * 3 // 修正Y轴计算以匹配地面
    treeGroup.position.set(
      posX,
      groundY,
      posZ,
    )

    // 随机Y轴旋转
    treeGroup.rotation.y = Math.random() * Math.PI * 2

    // 添加随机缩放
    const scale = Math.random() * 0.4 + 0.8 // 缩放范围 0.8 到 1.2
    treeGroup.scale.set(scale, scale, scale)

    group.add(treeGroup)
  }

  return group
}

/**
 * 创建lowpoly风格的云朵
 */
export const createLowPolyClouds = (): THREE.Group => {
  const group = new THREE.Group()
  
  for (let i = 0; i < 8; i++) {
    const cloudGroup = new THREE.Group()
    
    // 创建云朵的多个球体
    for (let j = 0; j < 3; j++) {
      const geometry = new THREE.SphereGeometry(
        Math.random() * 1 + 0.5,
        6, // 低分段数创建lowpoly效果
        4
      )
      const material = createLowPolyMaterial(0xffffff, 0.8)
      const sphere = new THREE.Mesh(geometry, material)
      
      sphere.position.set(
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 1,
        (Math.random() - 0.5) * 3
      )
      
      cloudGroup.add(sphere)
    }
    
    // 云朵位置
    cloudGroup.position.set(
      (Math.random() - 0.5) * 40,
      Math.random() * 10 + 15,
      (Math.random() - 0.5) * 40
    )
    
    // 添加缓慢旋转
    cloudGroup.userData.rotate = true
    
    group.add(cloudGroup)
  }
  
  return group
}

/**
 * 创建地面
 */
export const createGround = (noise2D: (x: number, y: number) => number, world: CANNON.World, groundMaterial?: CANNON.Material): THREE.Mesh => {
  const width = 100
  const height = 100
  const segmentsX = 100
  const segmentsY = 100

  const geometry = new THREE.PlaneGeometry(width, height, segmentsX, segmentsY)
  const material = createLowPolyMaterial(0x90EE90)

  // 使用Simplex Noise生成平滑地形
  const positions = geometry.attributes.position.array as Float32Array
  const heightData: number[][] = []
  for (let i = 0; i <= segmentsY; i++) {
    heightData.push([])
    for (let j = 0; j <= segmentsX; j++) {
      const x = positions[(i * (segmentsX + 1) + j) * 3]
      const y = positions[(i * (segmentsX + 1) + j) * 3 + 1]
      const z = noise2D(x / 20, y / 20) * 3
      positions[(i * (segmentsX + 1) + j) * 3 + 2] = z
      heightData[i].push(z)
    }
  }
  geometry.attributes.position.needsUpdate = true
  geometry.computeVertexNormals()

  const ground = new THREE.Mesh(geometry, material)
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true

  // 创建地面的物理实体
  const groundShape = new CANNON.Heightfield(heightData, {
    elementSize: width / segmentsX,
  })
  const groundBody = new CANNON.Body({ mass: 0, material: groundMaterial })
  groundBody.addShape(groundShape)
  groundBody.position.set(-width / 2, 0, height / 2)
  groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0)
  world.addBody(groundBody)

  return ground
}

/**
 * 创建lowpoly风格的石头
 */
export const createLowPolyStones = (noise2D: (x: number, y: number) => number): THREE.Group => {
  const group = new THREE.Group()

  for (let i = 0; i < 20; i++) {
    const geometry = new THREE.IcosahedronGeometry(Math.random() * 0.5 + 0.2, 0) // 使用0级细分来创建low-poly效果
    const material = createLowPolyMaterial(
      new THREE.Color().setHSL(0, 0, 0.5 + Math.random() * 0.2).getHex(),
    )
    const stone = new THREE.Mesh(geometry, material)

    const posX = (Math.random() - 0.5) * 90
    const posZ = (Math.random() - 0.5) * 90
    const groundY = noise2D(posX / 20, -posZ / 20) * 3 // 修正Y轴计算以匹配地面
    const stoneRadius = stone.geometry.parameters.radius || 0.5 // 获取石头半径，提供默认值
    stone.position.set(
      posX,
      groundY + stoneRadius * 0.5, // 将石头抬高一半的半径，使其看起来像是放在地面上
      posZ,
    )

    stone.rotation.set(
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2,
    )

    stone.castShadow = true
    group.add(stone)
  }

  return group
}

/**
 * Creates a seeded random number generator (sfc32).
 * @param seedStr The seed string.
 */
const createSeededRandom = (seedStr: string) => {
  let h = 1779033703, i = 0;
  for (i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
    h = h << 13 | h >>> 19;
  }

  return function() {
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967295;
  }
}

/**
 * 创建完整的lowpoly场景
 */
export const createLowPolyScene = (scene: THREE.Scene, world: CANNON.World, groundMaterial?: CANNON.Material) => {
  const random = createSeededRandom('wallowbear')
  const noise2D = createNoise2D(random)

  // 添加地面
  const ground = createGround(noise2D, world, groundMaterial)
  scene.add(ground)

  // 添加山脉
  // const mountains = createLowPolyMountains(noise2D)
  // scene.add(mountains)

  // 添加树木
  const trees = createLowPolyTrees(noise2D)
  scene.add(trees)

  // 添加石头
  const stones = createLowPolyStones(noise2D)
  scene.add(stones)

  // 添加云朵
  const clouds = createLowPolyClouds()
  scene.add(clouds)
}