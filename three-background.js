// ===== Three.js 3D Background =====
let scene, camera, renderer, particles, lines;

function initThree() {
    // Scene setup
    scene = new THREE.Scene();
    
    // Camera setup
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    // Renderer setup
    renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    document.getElementById('three-container').appendChild(renderer.domElement);

    // Create particles
    createParticles();
    
    // Create lines
    createLines();
    
    // Add lights
    addLights();

    // Handle resize
    window.addEventListener('resize', onWindowResize, false);
    
    // Start animation
    animate();
}

function createParticles() {
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    
    const posArray = new Float32Array(particlesCount * 3);
    
    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 100;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.1,
        color: 0x2563eb,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.8,
    });
    
    particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);
}

function createLines() {
    const linesGeometry = new THREE.BufferGeometry();
    const linesCount = 500;
    
    const posArray = new Float32Array(linesCount * 6);
    
    for(let i = 0; i < linesCount * 6; i += 6) {
        // Start point
        posArray[i] = (Math.random() - 0.5) * 80;
        posArray[i + 1] = (Math.random() - 0.5) * 80;
        posArray[i + 2] = (Math.random() - 0.5) * 80;
        
        // End point (connected lines)
        posArray[i + 3] = posArray[i] + (Math.random() - 0.5) * 10;
        posArray[i + 4] = posArray[i + 1] + (Math.random() - 0.5) * 10;
        posArray[i + 5] = posArray[i + 2] + (Math.random() - 0.5) * 10;
    }
    
    linesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const linesMaterial = new THREE.LineBasicMaterial({
        color: 0x7c3aed,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending
    });
    
    lines = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(lines);
}

function addLights() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);
    
    // Point lights for glow effect
    const pointLight1 = new THREE.PointLight(0x2563eb, 1, 50);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0x7c3aed, 1, 50);
    pointLight2.position.set(-10, -10, -10);
    scene.add(pointLight2);
}

function animate() {
    requestAnimationFrame(animate);
    
    // Rotate particles
    particles.rotation.x += 0.0005;
    particles.rotation.y += 0.0005;
    
    // Rotate lines
    lines.rotation.x += 0.0003;
    lines.rotation.y += 0.0003;
    
    // Mouse interaction
    if (mouseX !== undefined) {
        particles.rotation.y += (mouseX * 0.00001 - particles.rotation.y) * 0.05;
        particles.rotation.x += (mouseY * 0.00001 - particles.rotation.x) * 0.05;
        
        lines.rotation.y += (mouseX * 0.000005 - lines.rotation.y) * 0.05;
        lines.rotation.x += (mouseY * 0.000005 - lines.rotation.x) * 0.05;
    }
    
    renderer.render(scene, camera);
}

let mouseX, mouseY;

document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX - window.innerWidth / 2;
    mouseY = event.clientY - window.innerHeight / 2;
});

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Initialize Three.js
initThree();