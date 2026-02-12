import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LatticeReveal = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mountRef.current.appendChild(renderer.domElement);

        camera.position.z = window.innerWidth < 768 ? 12 : 10;

        const count = window.innerWidth < 768 ? 12000 : 20000;
        const positions = new Float32Array(count * 3);
        const targetPositions = new Float32Array(count * 3);
        const initialPositions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        const goldColor = new THREE.Color(0xc5ae79);

        // --- Shape 1: The 3D Lattice ---
        const icosahedron = new THREE.IcosahedronGeometry(3, 4);
        const icoPos = icosahedron.attributes.position.array;
        const icoCount = icoPos.length / 3;

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            const vertIndex = (i % icoCount) * 3;
            initialPositions[i3] = icoPos[vertIndex];
            initialPositions[i3 + 1] = icoPos[vertIndex + 1];
            initialPositions[i3 + 2] = icoPos[vertIndex + 2];

            positions[i3] = initialPositions[i3];
            positions[i3 + 1] = initialPositions[i3 + 1];
            positions[i3 + 2] = initialPositions[i3 + 2];

            const color = goldColor.clone().multiplyScalar(0.7 + Math.random() * 0.6);
            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;
        }

        // --- Shape 2: High-Density Text Sampling ---
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const isMobile = window.innerWidth < 768;
        canvas.width = 2400;
        canvas.height = 1200;

        const generateTextPoints = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            const fontSize = isMobile ? '120px' : '130px';
            ctx.font = `900 ${fontSize} "Cinzel", serif`;

            const lines = isMobile ? [
                "WE ARE",
                "KRYVVO",
                "WEB",
                "SOLUTIONS"
            ] : [
                "WE ARE KRYVVO",
                "A DIGITAL WEB SOLUTIONS",
                "BASED COMPANY"
            ];

            const spacing = isMobile ? 160 : 200;
            lines.forEach((line, index) => {
                ctx.fillText(line, canvas.width / 2, (canvas.height / 2 - (lines.length - 1) * spacing / 2) + index * spacing);
            });

            const pixelData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            const pts = [];
            const step = isMobile ? 4 : 4;
            for (let y = 0; y < canvas.height; y += step) {
                for (let x = 0; x < canvas.width; x += step) {
                    const idx = (y * canvas.width + x) * 4;
                    if (pixelData[idx] > 128) {
                        pts.push({
                            x: (x - canvas.width / 2) * (isMobile ? 0.007 : 0.009),
                            y: -(y - canvas.height / 2) * (isMobile ? 0.007 : 0.009),
                            z: (Math.random() - 0.5) * 0.1
                        });
                    }
                }
            }
            return pts;
        };

        const createReveal = () => {
            const textPoints = generateTextPoints();
            if (textPoints.length === 0) {
                setTimeout(createReveal, 100);
                return;
            }

            for (let i = 0; i < count; i++) {
                const i3 = i * 3;
                const target = textPoints[i % textPoints.length];
                targetPositions[i3] = target.x;
                targetPositions[i3 + 1] = target.y;
                targetPositions[i3 + 2] = target.z;
            }
        };

        createReveal();

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: isMobile ? 0.06 : 0.045,
            vertexColors: true,
            transparent: true,
            opacity: 0.9,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        // --- Decorative Floating Rings ---
        const ringGeo = new THREE.TorusGeometry(isMobile ? 3.5 : 4.5, 0.008, 16, 100);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xc5ae79, transparent: true, opacity: 0.15 });
        const ring1 = new THREE.Mesh(ringGeo, ringMat);
        const ring2 = new THREE.Mesh(ringGeo, ringMat);
        ring2.rotation.x = Math.PI / 2;
        scene.add(ring1, ring2);

        const animState = { progress: 0, rotation: 0 };

        gsap.to(animState, {
            progress: 1,
            rotation: 0,
            ease: "none",
            scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "+=300%",
                scrub: 0.5,
                onUpdate: () => {
                    const p = animState.progress;
                    const attr = geometry.attributes.position;
                    const noiseAmount = Math.sin(p * Math.PI) * 2 * Math.pow(1 - p, 1.5);

                    for (let i = 0; i < count; i++) {
                        const i3 = i * 3;
                        const nx = (Math.random() - 0.5) * noiseAmount;
                        const ny = (Math.random() - 0.5) * noiseAmount;
                        const nz = (Math.random() - 0.5) * noiseAmount;

                        attr.array[i3] = initialPositions[i3] * (1 - p) + (targetPositions[i3] + nx) * p;
                        attr.array[i3 + 1] = initialPositions[i3 + 1] * (1 - p) + (targetPositions[i3 + 1] + ny) * p;
                        attr.array[i3 + 2] = initialPositions[i3 + 2] * (1 - p) + (targetPositions[i3 + 2] + nz) * p;
                    }
                    attr.needsUpdate = true;
                    points.rotation.y = animState.rotation;
                    ring1.rotation.z = -p * 2;
                    ring2.rotation.z = p * 2;
                    ringMat.opacity = 0.15 * (1 - p);
                }
            }
        });

        const animate = () => {
            requestAnimationFrame(animate);
            if (animState.progress < 0.1) {
                points.rotation.y += 0.0015;
            }
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
            geometry.dispose();
            material.dispose();
            icosahedron.dispose();
            ringGeo.dispose();
            ringMat.dispose();
        };
    }, []);

    return <div ref={mountRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }} />;
};

export default LatticeReveal;
