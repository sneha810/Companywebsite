import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

const ThreeModel = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mountRef.current.appendChild(renderer.domElement);

        camera.position.z = 5;

        // Group to hold everything
        const group = new THREE.Group();
        scene.add(group);

        // Create a premium "Lattice" structure
        const geometry = new THREE.IcosahedronGeometry(2, 2); // Low detail for wireframe look
        const wireframe = new THREE.WireframeGeometry(geometry);
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0xc5ae79,
            transparent: true,
            opacity: 0.5
        });
        const mesh = new THREE.LineSegments(wireframe, lineMaterial);
        group.add(mesh);

        // Add "Points" at vertices for extra sparkle
        const pointsGeometry = new THREE.IcosahedronGeometry(2, 2);
        const pointsMaterial = new THREE.PointsMaterial({
            color: 0xc5ae79,
            size: 0.1,
            transparent: true,
            opacity: 0.8
        });
        const points = new THREE.Points(pointsGeometry, pointsMaterial);
        group.add(points);

        // Secondary inner structure
        const innerGeo = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
        const innerMat = new THREE.MeshPhongMaterial({
            color: 0xc5ae79,
            wireframe: true,
            transparent: true,
            opacity: 0.2
        });
        const innerMesh = new THREE.Mesh(innerGeo, innerMat);
        group.add(innerMesh);

        // Light for the Phong material
        const light = new THREE.PointLight(0xffffff, 1);
        light.position.set(5, 5, 5);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0x404040));

        // Animation
        const animate = () => {
            requestAnimationFrame(animate);
            group.rotation.y += 0.005;
            group.rotation.x += 0.002;

            // Pulse effect
            const scale = 1 + Math.sin(Date.now() * 0.002) * 0.05;
            group.scale.set(scale, scale, scale);

            renderer.render(scene, camera);
        };
        animate();

        // Scroll interaction
        const onScroll = () => {
            const scroll = window.scrollY;
            group.position.y = -scroll * 0.005;
            group.rotation.z = scroll * 0.001;
        };
        window.addEventListener('scroll', onScroll);

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', handleResize);
            if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
            geometry.dispose();
            innerGeo.dispose();
            lineMaterial.dispose();
            pointsMaterial.dispose();
            innerMat.dispose();
        };
    }, []);

    return (
        <div ref={mountRef} style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            pointerEvents: 'none'
        }} />
    );
};

export default ThreeModel;
