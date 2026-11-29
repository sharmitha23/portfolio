import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * A slowly morphing drop of liquid chrome. It reflects a studio
 * environment, leans toward the cursor and pauses when off-screen.
 */
export default function ChromeObject({ className = '' }) {
  const mount = useRef(null)

  useEffect(() => {
    const el = mount.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.outputColorSpace = THREE.SRGBColorSpace
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50)
    camera.position.set(0, 0, 6)

    const geo = new THREE.SphereGeometry(1.15, window.innerWidth < 768 ? 80 : 140, window.innerWidth < 768 ? 80 : 140)
    const base = geo.attributes.position.array.slice()
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xe9e7e3, metalness: 1, roughness: 0.07,
      iridescence: 0.35, iridescenceIOR: 1.6, clearcoat: 1, clearcoatRoughness: 0.05,
    })
    const blob = new THREE.Mesh(geo, mat)
    scene.add(blob)

    const ember = new THREE.PointLight(0xff5a2b, 40, 12)
    ember.position.set(-2.5, -1.5, 2)
    scene.add(ember)
    const cool = new THREE.PointLight(0x9db4ff, 25, 12)
    cool.position.set(2.5, 2, 1.5)
    scene.add(cool)

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove)

    const pos = geo.attributes.position
    const deform = (t) => {
      const a = pos.array
      for (let i = 0; i < a.length; i += 3) {
        const x = base[i], y = base[i + 1], z = base[i + 2]
        const d =
          0.14 * Math.sin(2.2 * x + t) * Math.sin(2.6 * y + t * 1.3) * Math.sin(2.1 * z + t * 0.7) +
          0.05 * Math.sin(5.1 * x + 4.3 * y + t * 1.7) +
          0.08 * (mouse.x * x - mouse.y * y) * 0.5
        const k = 1 + d
        a[i] = x * k; a[i + 1] = y * k; a[i + 2] = z * k
      }
      pos.needsUpdate = true
      geo.computeVertexNormals()
    }

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)

    let raf, t = 0
    const clock = new THREE.Clock()
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      t += clock.getDelta() * 0.6
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04
      deform(t)
      blob.rotation.y = t * 0.15 + mouse.x * 0.4
      blob.rotation.x = mouse.y * 0.3
      renderer.render(scene, camera)
    }
    if (reduce) { deform(0.8); renderer.render(scene, camera) } else loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', onMove)
      geo.dispose(); mat.dispose(); pmrem.dispose(); renderer.dispose()
      el.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mount} className={`[&>canvas]:h-full [&>canvas]:w-full ${className}`} aria-hidden />
}
