
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { SpinozaScene } from "./SpinozaScene";
import type {
    AttributeMode,
    ViewMode,
} from "../types/metaphysics";

type Props = {
    viewMode: ViewMode;
    attributeMode: AttributeMode;
};

export function SceneCanvas({
    viewMode,
    attributeMode,
}: Props) {
    return (
        <div className="canvas-wrap">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <color attach="background" args={["#050816"]} />

                <ambientLight intensity={0.6} />
                <pointLight position={[5, 5, 5]} intensity={1.3} />

                <Stars
                    radius={70}
                    depth={40}
                    count={2000}
                    factor={2}
                    fade
                />

                <SpinozaScene
                    viewMode={viewMode}
                    attributeMode={attributeMode}
                />

                <OrbitControls enablePan={false} />
            </Canvas>
        </div>
    );
}
