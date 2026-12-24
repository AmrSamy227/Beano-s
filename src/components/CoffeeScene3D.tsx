import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Interactive 3D Three.js sculpture inspired by Beano's Bauhaus geometric cup
 * emblem and roasted 100% Arabica coffee beans. Responds to pointer parallax
 * and gently orbits while respecting prefers-reduced-motion.
 */
export function CoffeeScene3D({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }

    const width = container.clientWidth || 420
    const height = container.clientHeight || 420
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    camera.position.set(0, 0.5, 7.2)

    // Warm studio lighting
    const ambient = new THREE.AmbientLight('#fff4e6', 1.1)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight('#ffb870', 2.4)
    keyLight.position.set(4, 6, 5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight('#f36a22', 2.0)
    rimLight.position.set(-5, 2, -4)
    scene.add(rimLight)

    const crimsonFill = new THREE.PointLight('#9e1b32', 2.8, 14)
    crimsonFill.position.set(-2.5, -2.5, 3)
    scene.add(crimsonFill)

    // Root sculptural group
    const root = new THREE.Group()
    scene.add(root)

    // Materials
    const creamCeramic = new THREE.MeshStandardMaterial({
      color: '#fbf4ea',
      roughness: 0.25,
      metalness: 0.05,
    })
    const orangeMat = new THREE.MeshStandardMaterial({
      color: '#f36a22',
      roughness: 0.3,
      metalness: 0.12,
    })
    const crimsonMat = new THREE.MeshStandardMaterial({
      color: '#9e1b32',
      roughness: 0.35,
      metalness: 0.08,
    })
    const espressoMat = new THREE.MeshStandardMaterial({
      color: '#2b160e',
      roughness: 0.2,
      metalness: 0.15,
    })
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#ffc44d',
      roughness: 0.25,
      metalness: 0.75,
    })

    // 1. Sculptural Beano's Espresso Cup (Bauhaus-inspired silhouette)
    const cupGroup = new THREE.Group()
    const cupGeo = new THREE.CylinderGeometry(1.08, 0.74, 1.55, 48, 1, false)
    const cupMesh = new THREE.Mesh(cupGeo, creamCeramic)
    cupGroup.add(cupMesh)

    // Espresso crema disc inside cup
    const cremaGeo = new THREE.CylinderGeometry(0.96, 0.96, 0.08, 40)
    const cremaMesh = new THREE.Mesh(cremaGeo, orangeMat)
    cremaMesh.position.y = 0.76
    cupGroup.add(cremaMesh)

    // Cup handle
    const handleGeo = new THREE.TorusGeometry(0.42, 0.11, 20, 48, Math.PI)
    const handleMesh = new THREE.Mesh(handleGeo, creamCeramic)
    handleMesh.rotation.z = -Math.PI / 2
    handleMesh.position.set(0.98, 0.06, 0)
    cupGroup.add(handleMesh)

    // Bauhaus saucer
    const saucerGeo = new THREE.CylinderGeometry(1.55, 1.25, 0.14, 48)
    const saucerMesh = new THREE.Mesh(saucerGeo, crimsonMat)
    saucerMesh.position.y = -0.84
    cupGroup.add(saucerMesh)

    // Orange brand band around cup
    const bandGeo = new THREE.CylinderGeometry(0.99, 0.91, 0.32, 48, 1, true)
    const bandMesh = new THREE.Mesh(bandGeo, orangeMat)
    bandMesh.position.y = 0.15
    cupGroup.add(bandMesh)

    cupGroup.position.set(0, -0.15, 0)
    cupGroup.rotation.z = -0.08
    root.add(cupGroup)

    // 2. Orbiting Bauhaus geometric ring + brass accent
    const ringGeo = new THREE.TorusGeometry(2.15, 0.035, 16, 80)
    const ringMesh = new THREE.Mesh(ringGeo, brassMat)
    ringMesh.rotation.x = Math.PI / 2.6
    ringMesh.rotation.y = 0.35
    root.add(ringMesh)

    // 3. Floating 3D roasted coffee beans
    const beans: { mesh: THREE.Group; basePos: THREE.Vector3; speed: number; phase: number }[] = []
    const beanBodyGeo = new THREE.SphereGeometry(0.2, 24, 18)
    beanBodyGeo.scale(1.25, 0.85, 0.72)

    const beanPositions = [
      new THREE.Vector3(-1.85, 1.15, 0.6),
      new THREE.Vector3(1.9, 0.95, 0.4),
      new THREE.Vector3(-1.6, -1.05, 0.9),
      new THREE.Vector3(1.75, -0.95, -0.4),
      new THREE.Vector3(0.35, 1.65, -0.5),
      new THREE.Vector3(-0.65, -1.55, 0.5),
    ]

    beanPositions.forEach((pos, idx) => {
      const beanGroup = new THREE.Group()
      const beanMesh = new THREE.Mesh(beanBodyGeo, espressoMat)
      beanGroup.add(beanMesh)

      // Subtle crease ring
      const creaseGeo = new THREE.TorusGeometry(0.14, 0.018, 8, 24)
      const creaseMesh = new THREE.Mesh(creaseGeo, orangeMat)
      creaseMesh.rotation.x = Math.PI / 2
      creaseMesh.scale.set(1.2, 0.4, 1)
      beanGroup.add(creaseMesh)

      beanGroup.position.copy(pos)
      beanGroup.rotation.set(idx * 0.7, idx * 1.1, idx * 0.4)
      root.add(beanGroup)
      beans.push({ mesh: beanGroup, basePos: pos, speed: 0.7 + idx * 0.14, phase: idx * 1.3 })
    })

    // Pointer parallax state
    let targetX = 0
    let targetY = 0
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      targetX = nx * 0.35
      targetY = -ny * 0.25
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || 420
      const h = container.clientHeight || 420
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const clock = new THREE.Clock()

    const renderFrame = () => {
      const t = clock.getElapsedTime()
      if (!reducedMotion) {
        root.rotation.y += (targetX + Math.sin(t * 0.45) * 0.18 - root.rotation.y) * 0.05
        root.rotation.x += (targetY + Math.cos(t * 0.35) * 0.08 - root.rotation.x) * 0.05
        ringMesh.rotation.z = t * 0.25

        beans.forEach((b) => {
          b.mesh.position.y = b.basePos.y + Math.sin(t * b.speed + b.phase) * 0.14
          b.mesh.rotation.y += 0.008 * b.speed
          b.mesh.rotation.x += 0.004 * b.speed
        })
      }
      renderer.render(scene, camera)
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    renderFrame()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={containerRef} className={className} aria-hidden="true" />
}
