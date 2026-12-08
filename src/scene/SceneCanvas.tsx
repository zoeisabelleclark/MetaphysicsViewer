
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { SpinozaScene } from "./SpinozaScene";
import type { AttributeMode } from "../types/metaphysics";

type Props = {
    differentiation: number;
    attributeMode: AttributeMode;
};

export function SceneCanvas({
    differentiation,
    attributeMode,
}: Props) {
    return (
        <div className="canvas-wrap">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                dpr={[1, 2]}
            >
                <color attach="background" args={["#050816"]} />

                <Stars
                    radius={70}
                    depth={40}
                    count={2000}
                    factor={2}
                    fade
                />

                <SpinozaScene
                    differentiation={differentiation}
                    attributeMode={attributeMode}
                />

                <OrbitControls
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.08}
                    minDistance={2.5}
                    maxDistance={12}
                />
            </Canvas>
        </div>
    );
}
