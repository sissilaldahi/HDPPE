
import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function TireModel({ progress, reducedMotion }) {
    const group = useRef();
    const { scene } = useGLTF('/models/tire.glb');

    const { model, scale } = useMemo(() => {
        const model = scene.clone(true);
        const bounds = new THREE.Box3().setFromObject(model);
        const size = bounds.getSize(new THREE.Vector3());
        const max = Math.max(size.x, size.y, size.z);

        return {
            model,
            scale: max > 0 ? 2.8 / max : 1
        };
    }, [scene]);

    useFrame((state, delta) => {
        if (!group.current) return;

        const p = reducedMotion ? 0 : progress.current;
        const smooth = 1 - Math.exp(-5 * delta);

        // Turn tire toward the customer
        const rotation = -0.4 + p * Math.PI * 1.8;

        group.current.rotation.y = THREE.MathUtils.lerp(
            group.current.rotation.y,
            rotation,
            smooth
        );

        // Subtle floating movement
        group.current.position.y = reducedMotion
            ? 0
            : Math.sin(state.clock.elapsedTime * 1.3) * 0.055;
    });

    return (
        <group ref={group}>
            <Center>
                <primitive object={model} scale={scale} />
            </Center>
        </group>
    );
}

export default function Tire3D({ progress, reducedMotion = false }) {
    return (
        <div className="tire-canvas">
            <Canvas
                camera={{ position: [0, 0, 6], fov: 45 }}
                dpr={[1, 1.5]}
                gl={{ alpha: true, antialias: true }}
            >
                <ambientLight intensity={2.5} />

                <directionalLight
                    position={[5, 5, 7]}
                    intensity={4}
                />

                <directionalLight
                    position={[-5, 3, 2]}
                    intensity={3}
                    color="#F5B800"
                />

                <Suspense fallback={null}>
                    <TireModel
                        progress={progress}
                        reducedMotion={reducedMotion}
                    />
                </Suspense>
            </Canvas>
        </div>
    );
}

useGLTF.preload('/models/tire.glb');
