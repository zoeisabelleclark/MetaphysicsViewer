import { Html } from "@react-three/drei";
import { modeData } from "../data/spinoza";
import type { AttributeMode, ViewMode } from "../types/metaphysics";
import { ModeFilament } from "./ModeFilament";

type Props = {
    viewMode: ViewMode;
    attributeMode: AttributeMode;
    showLabels: boolean;
};

export function SubstanceSphere({ viewMode, attributeMode, showLabels }: Props) {
    const sphereOpacity =
        viewMode === "whole" ? 0.3 : viewMode === "both" ? 0.2 : 0.08;

    return (
        <group>
            <mesh>
                <sphereGeometry args={[1.35, 64, 64]} />
                <meshStandardMaterial
                    color="#57b8ff"
                    wireframe
                    transparent
                    opacity={sphereOpacity}
                />
            </mesh>

            <mesh>
                <sphereGeometry args={[1.32, 64, 64]} />
                <meshStandardMaterial
                    color="#4aa8ff"
                    transparent
                    opacity={0.05}
                />
            </mesh>

            {viewMode !== "whole" &&
                modeData.map((mode) => (
                    <ModeFilament
                        key={mode.id}
                        mode={mode}
                        attributeMode={attributeMode}
                    />
                ))}

            {showLabels && (
                <Html position={[0, 1.7, 0]} center>
                    <div className="scene-label">Substance (God/Nature)</div>
                </Html>
            )}
        </group>
    );
}