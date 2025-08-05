import * as THREE from 'three'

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
export const createLowPolyMountains = (): THREE.Group => {
  const group = new THREE.Group()
  
  // 创建多个山峰
  for (let i = 0; i < 5; i++) {
    const geometry = new THREE.ConeGeometry(
      Math.random() * 3 + 2, // 底面半径
      Math.random() * 8 + 5, // 高度
      6 // 分段数，创建lowpoly效果
    )
    
    const material = createLowPolyMaterial(
      new THREE.Color().setHSL(0.6 + Math.random() * 0.1, 0.7, 0.3 + Math.random() * 0.2).getHex()
    )
    
    const mountain = new THREE.Mesh(geometry, material)
    mountain.position.set(
      (Math.random() - 0.5) * 20,
      0,
      (Math.random() - 0.5) * 20
    )
    mountain.castShadow = true
    mountain.receiveShadow = true
    
    group.add(mountain)
  }
  
  return group
}

/**
 * 创建lowpoly风格的树木
 */
export const createLowPolyTrees = (): THREE.Group => {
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
    treeGroup.position.set(
      (Math.random() - 0.5) * 30,
      0,
      (Math.random() - 0.5) * 30
    )
    
    // 随机旋转
    treeGroup.rotation.y = Math.random() * Math.PI * 2
    
    // 添加旋转动画标记
    treeGroup.userData.rotate = Math.random() > 0.7
    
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
export const createGround = (): THREE.Mesh => {
  const geometry = new THREE.PlaneGeometry(100, 100, 20, 20)
  const material = createLowPolyMaterial(0x90EE90)
  
  // 添加随机高度变化
  const positions = geometry.attributes.position.array as Float32Array
  for (let i = 0; i < positions.length; i += 3) {
    positions[i + 2] = Math.random() * 0.5 // z坐标添加随机高度
  }
  geometry.attributes.position.needsUpdate = true
  geometry.computeVertexNormals()
  
  const ground = new THREE.Mesh(geometry, material)
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  
  return ground
}

/**
 * 创建完整的lowpoly场景
 */
export const createLowPolyScene = (scene: THREE.Scene): void => {
  // 添加地面
  const ground = createGround()
  scene.add(ground)
  
  // 添加山脉
  const mountains = createLowPolyMountains()
  scene.add(mountains)
  
  // 添加树木
  const trees = createLowPolyTrees()
  scene.add(trees)
  
  // 添加云朵
  const clouds = createLowPolyClouds()
  scene.add(clouds)
}