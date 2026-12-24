import * as THREE from "three";

// Scroll animations re-measure themselves (ScrollTrigger refreshes on resize),
// so only the renderer and camera need updating here.
export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  container: HTMLElement
) {
  const { width, height } = container.getBoundingClientRect();
  if (!width || !height) return;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
