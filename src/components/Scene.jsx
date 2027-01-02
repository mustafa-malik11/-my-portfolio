import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Stars, Sparkles } from '@react-three/drei';
import { useRef } from 'react'; import *as THREE from 'three';

function Core() {
    const ref = useRef();
    const lightRef = useRef();
    const materialRef = useRef();

    const purple = new THREE.Color('#a78bfa');
    const lime = new THREE.Color('#baff57');
    const cyan = new THREE.Color('#67e8f9');

    const targetColor = useRef(
        new THREE.Color('#baff57')
    );

    useFrame((s, d) => {
        if (!ref.current) return;

        ref.current.rotation.y += d * 0.16;

        ref.current.rotation.x = THREE.MathUtils.damp(
            ref.current.rotation.x,
            s.pointer.y * 0.12,
            3,
            d
        );

        ref.current.rotation.z = THREE.MathUtils.damp(
            ref.current.rotation.z,
            -s.pointer.x * 0.12,
            3,
            d
        );

        if (lightRef.current) {
            const t = s.clock.elapsedTime;

            lightRef.current.position.set(
                Math.cos(t * 0.8) * 3,
                Math.sin(t * 0.8) * 2,
                2.5
            );
        }
        const pointerX = THREE.MathUtils.clamp(s.pointer.x, -1, 1);

        if (pointerX < 0) {
            targetColor.current.copy(purple).lerp(
                lime,
                pointerX + 1
            );
        } else {
            targetColor.current.copy(lime).lerp(
                cyan,
                pointerX
            );
        }

        if (materialRef.current) {
            materialRef.current.color.lerp(
                targetColor.current,
                d * 3
            );
        }
    });

    return (
        <Float
            speed={1.4}
            rotationIntensity={0.28}
            floatIntensity={0.55}
        >
            <pointLight
                ref={lightRef}
                color="#baff57"
                intensity={8}
                distance={6}
            />

            <mesh ref={ref} scale={1.55}>
                <icosahedronGeometry args={[1, 3]} />
                <MeshDistortMaterial
                    ref={materialRef}
                    color="#baff57"
                    roughness={0.18}
                    metalness={0.68}
                    distort={0.34}
                    speed={1.7}
                />
            </mesh>

            <mesh scale={1.9}>
                <icosahedronGeometry args={[1, 2]} />
                <meshBasicMaterial
                    color="#baff57"
                    wireframe
                    transparent
                    opacity={0.15}
                />
            </mesh>
        </Float>
    );
}


function Rings() {
    const g = useRef();

    useFrame((s, d) => {
        if (!g.current) return;

        g.current.rotation.z += d * 0.12;

        g.current.rotation.x = THREE.MathUtils.damp(
            g.current.rotation.x,
            1.08 + s.pointer.y * 0.16,
            3,
            d
        );

        g.current.rotation.y = THREE.MathUtils.damp(
            g.current.rotation.y,
            0.2 + s.pointer.x * 0.16,
            3,
            d
        );
    });

    return (
        <group ref={g} rotation={[1.08, 0.2, -0.3]}>
            <mesh>
                <torusGeometry args={[2.35, 0.009, 12, 220]} />
                <meshBasicMaterial
                    color="#a78bfa"
                    transparent
                    opacity={0.72}
                />
            </mesh>

            <mesh rotation={[0.35, 0.8, 0.2]}>
                <torusGeometry args={[2.7, 0.006, 10, 220]} />
                <meshBasicMaterial
                    color="#67e8f9"
                    transparent
                    opacity={0.48}
                />
            </mesh>

            <mesh position={[2.35, 0, 0]}>
                <sphereGeometry args={[0.075, 24, 24]} />
                <meshBasicMaterial color="#baff57" />
            </mesh>
        </group>
    );
}

export default function Scene() {
    return <div className="scene-canvas"><Canvas camera={{ position: [0, 0, 8], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}><ambientLight intensity={.85} /><pointLight position={[4, 4, 5]} intensity={30} color="#a78bfa" /><pointLight position={[-4, -2, 2]} intensity={18} color="#67e8f9" />
        <Stars radius={55} depth={35} count={650} factor={2} fade speed={.35} />
        <Sparkles count={35} scale={8} size={2} speed={.3} color="#baff57" />
        <Core /><Rings /></Canvas></div>
}