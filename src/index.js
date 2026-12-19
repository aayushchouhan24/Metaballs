import './styles.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js'

let time = 0

const clock = new THREE.Clock()
const scene = new THREE.Scene()
scene.background = new THREE.Color(0x050505)
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 10000)
camera.position.set(0, 0, 1)

// LIGHTS
const light = new THREE.DirectionalLight(0xffffff, 3)
light.position.set(0.5, 0.5, 1)
scene.add(light)

const pointLight = new THREE.PointLight(0xff7c00, 3, 0, 0)
pointLight.position.set(0, 0, 100)
scene.add(pointLight)

const ambientLight = new THREE.AmbientLight(0x323232, 3)
scene.add(ambientLight)


let resolution = 28
let effect = new MarchingCubes(resolution, new THREE.MeshPhongMaterial({ color: 0xffffff, specular: 0x111111, shininess: 1, map: new THREE.TextureLoader().load('https://images.unsplash.com/photo-1568145675395-66a2eda0c6d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2535&q=80') }), true, true, 100000)
effect.position.set(0, 0, 0)
effect.scale.set(700, 700, 700)
effect.enableUvs = false
effect.enableColors = false
scene.add(effect)

// RENDERER
const renderer = new THREE.WebGLRenderer()
renderer.setPixelRatio(window.devicePixelRatio)
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

// CONTROLS
const controls = new OrbitControls(camera, renderer.domElement)
controls.minDistance = 500
controls.maxDistance = 5000

// EVENTS
window.addEventListener('resize', onWindowResize)

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}
function updateCubes(object, time, numblobs) {
  object.reset()
  const subtract = 12
  const strength = 1.2 / ((Math.sqrt(numblobs) - 1) / 4 + 1)
  for (let i = 0; i < numblobs; i++) {
    const ballx = Math.sin(i + 1.26 * time * (1.03 + 0.5 * Math.cos(0.21 * i))) * 0.27 + 0.5
    const bally = Math.abs(Math.cos(i + 1.12 * time * Math.cos(1.22 + 0.1424 * i))) * 0.77
    const ballz = Math.cos(i + 1.32 * time * 0.1 * Math.sin((0.92 + 0.53 * i))) * 0.27 + 0.5
    object.addBall(ballx, bally, ballz, strength, subtract)
    console.log(object);
  }
  object.update()
}

function animate() {
  const delta = clock.getDelta()
  time += delta * 0.5
  updateCubes(effect, time, 6)
  renderer.render(scene, camera)
  requestAnimationFrame(animate)
}

animate()
