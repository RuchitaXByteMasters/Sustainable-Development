// js/three.js

// Only run if the canvas container exists
if(document.getElementById('canvas-container')) {
    
    // Scene setup
    const container = document.getElementById('canvas-container');
    const scene = new THREE.Scene();
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 2.5;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Group to hold Earth and objects
    const group = new THREE.Group();
    scene.add(group);

    // 1. Load Custom GLTF Model (Eco House Diorama)
    let mixer;
    const clock = new THREE.Clock();
    
    // Add more ambient light because the diorama is usually textured with its own shadows
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    // Setup DRACOLoader to decode compressed Sketchfab GLB models
    const dracoLoader = new THREE.DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/');
    
    const loader = new THREE.GLTFLoader();
    loader.setDRACOLoader(dracoLoader);
    
    loader.load('models/earth-cartoon.glb', function (gltf) {
        const model = gltf.scene;

        // Auto-Scale and Center the model dynamically regardless of its base size
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        // Fill a specific size (roughly 2.6 units in our space works great for globe shapes)
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 2.6 / maxDim;
        
        model.scale.setScalar(scale);
        
        // Center it perfectly in the group
        model.position.x = -center.x * scale;
        model.position.y = -center.y * scale;
        model.position.z = -center.z * scale;

        // Add soft shadows if materials support it
        model.traverse((node) => {
            if (node.isMesh) {
                node.castShadow = true;
                node.receiveShadow = true;
            }
        });

        group.add(model);

        // PLAY ANIMATIONS (Crucial for the "animate it" request)
        if (gltf.animations && gltf.animations.length > 0) {
            mixer = new THREE.AnimationMixer(model);
            gltf.animations.forEach((clip) => {
                mixer.clipAction(clip).play();
            });
        }

    }, 
    // onProgress callback
    function (xhr) {
        console.log((xhr.loaded / xhr.total * 100) + '% loaded');
    }, 
    // onError callback
    function (error) {
        console.error('An error happened loading eco-house_diorama.glb. Please ensure the path is correct.', error);
    });

    // 2. Create Floating Elements (Leaves, water drops)
    const objects = [];
    
    // Leaf geometry (simple custom shape using Cone/Cylinder)
    const leafGeo = new THREE.ConeGeometry(0.05, 0.15, 4);
    const leafMat = new THREE.MeshPhongMaterial({ color: 0x66BB6A, flatShading: true });
    
    // Water drop geometry
    const dropGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const dropMat = new THREE.MeshPhongMaterial({ color: 0x4FC3F7, shininess: 100 });

    // Add elements randomly around Earth
    for(let i = 0; i < 15; i++) {
        const isLeaf = Math.random() > 0.5;
        const mesh = new THREE.Mesh(isLeaf ? leafGeo : dropGeo, isLeaf ? leafMat : dropMat);
        
        // Random spherical position
        const radius = 1.3 + Math.random() * 0.4;
        const phi = Math.acos(-1 + (2 * i) / 15);
        const theta = Math.sqrt(15 * Math.PI) * phi;
        
        mesh.position.set(
            radius * Math.cos(theta) * Math.sin(phi),
            radius * Math.sin(theta) * Math.sin(phi),
            radius * Math.cos(phi)
        );
        
        // Random rotation
        mesh.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, Math.random()*Math.PI);
        
        // Store properties for floating animation
        objects.push({
            mesh: mesh,
            speed: 0.005 + Math.random() * 0.01,
            orbitSpeed: 0.002 + Math.random() * 0.005,
            axis: new THREE.Vector3(Math.random(), Math.random(), Math.random()).normalize()
        });
        
        group.add(mesh);
    }

    // Lights (Ambient Light declared at the top)

    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const blueLight = new THREE.PointLight(0x4FC3F7, 0.8);
    blueLight.position.set(-5, 0, -5);
    scene.add(blueLight);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const windowHalfX = container.clientWidth / 2;
    const windowHalfY = container.clientHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX);
        mouseY = (event.clientY - windowHalfY);
    });

    // Zoom Interaction (Limited Zoom In / Out)
    // Bind wheel directly to canvas container so we don't block normal webpage scrolling
    container.addEventListener('wheel', (event) => {
        event.preventDefault(); // Stop page scrolling when zooming model
        
        const zoomSpeed = 0.002;
        camera.position.z += event.deltaY * zoomSpeed;
        
        // Clamp Zoom (Limit zoom in and out)
        // 1.5 is very close, 4.0 is zoomed out. Starts at 2.5
        camera.position.z = Math.max(1.5, Math.min(camera.position.z, 4.0));
    }, { passive: false });

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);

        // Run Sketchfab glTF Animations
        if (mixer) {
            mixer.update(clock.getDelta());
        }

        // Smooth cursor rotation map
        targetX = mouseX * 0.010;
        targetY = mouseY * 0.010;
        
        // Base Rotation (slower for a diorama)
        group.rotation.y += 0.001;
        group.rotation.x += 0.05 * (targetY - group.rotation.x);
        group.rotation.y += 0.05 * (targetX - group.rotation.y);

        // Animate Floating Elements
        objects.forEach(obj => {
            obj.mesh.rotation.x += obj.speed;
            obj.mesh.rotation.y += obj.speed;
            
            // Orbit calculation
            obj.mesh.position.applyAxisAngle(obj.axis, obj.orbitSpeed);
        });

        renderer.render(scene, camera);
    }

    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        
        renderer.setSize(width, height);
        camera.aspect = width*2 / height;
        camera.updateProjectionMatrix();
    });
}
