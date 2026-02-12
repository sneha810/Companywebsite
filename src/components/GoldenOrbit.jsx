import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GoldenOrbit = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        // Scene setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mountRef.current.appendChild(renderer.domElement);

        camera.position.z = 5;

        // Golden Orbit Lines
        const group = new THREE.Group();
        scene.add(group);

        const createOrbit = (radius, rotationSpeed, color) => {
            const curve = new THREE.EllipseCurve(0, 0, radius, radius * 0.6, 0, 2 * Math.PI, false, 0);
            const points = curve.getPoints(100);
            const geometry = new THREE.BufferGeometry().setFromPoints(points);
            const material = new THREE.LineBasicMaterial({
                color: color,
                transparent: true,
                opacity: 0.4,
                linewidth: 1
            });
            const orbit = new THREE.Line(geometry, material);

            // Random initial orientation
            orbit.rotation.x = Math.random() * Math.PI;
            orbit.rotation.y = Math.random() * Math.PI;

            group.add(orbit);
            return orbit;
        };

        const orbits = [];
        const colors = [0xc5ae79, 0xdfcc9a, 0xa18b56];

        // Create exactly 2 orbits as requested
        for (let i = 0; i < 2; i++) {
            const orbit = createOrbit(2.5 + i * 1.5, 0.01, colors[i % colors.length]);
            orbit.rotation.z = Math.random() * Math.PI;
            orbits.push(orbit);
        }

        // GSAP Scroll Animation
        const scrollAnim = { rotation: 0 };

        gsap.to(scrollAnim, {
            rotation: Math.PI * 4,
            ease: "none",
            scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                scrub: 1.5,
                onUpdate: (self) => {
                    group.rotation.y = scrollAnim.rotation;
                    group.rotation.x = scrollAnim.rotation * 0.5;
                }
            }
        });

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        const animate = () => {
            requestAnimationFrame(animate);
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            if (mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
            orbits.forEach(o => {
                o.geometry.dispose();
                o.material.dispose();
            });
        };
    }, []);

    return (
        <div
            ref={mountRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                pointerEvents: 'none',
                opacity: 0.6
            }}
        />
    );
};

export default GoldenOrbit;
