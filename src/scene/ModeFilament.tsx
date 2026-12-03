import * as THREE from "three";
import { Vector3 } from "three";
import type { AttributeMode, ModeDatum } from "../types/metaphysics";

type Props = {
    mode: ModeDatum;
    attributeMode: AttributeMode;
};

function sphericalToCartesian(radius: number, theta: number, phi: number) {
    return new Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
    );
}

export function ModeFilament({ mode, attributeMode }: Props) {
    const start = sphericalToCartesian(1.35, mode.theta, mode.phi);
    const end = sphericalToCartesian(1.35 + mode.length, mode.theta, mode.phi);

    const mid = start.clone().lerp(end, 0.5);
    const direction = end.clone().sub(start);
    const length = direction.length();

    return (
        <group>
            {(attributeMode === "extension" || attributeMode === "both") && (
                <mesh position={mid} quaternion={new THREE.Quaternion().setFromUnitVectors(
                    new THREE.Vector3(0, 1, 0),
                    direction.clone().normalize()
                )}>
                    <cylinderGeometry args={[0.015, 0.03, length, 8]} />
                    <meshStandardMaterial color="#58d0ff" transparent opacity={0.8} />
                </mesh>
            )}

            {(attributeMode === "thought" || attributeMode === "both") && (
                <mesh position={end}>
                    <sphereGeometry args={[0.045, 16, 16]} />
                    <meshStandardMaterial
                        color="#c7b8ff"
                        emissive="#8e7cff"
                        emissiveIntensity={2}
                    />
                </mesh>
            )}
        </group>
    );
}