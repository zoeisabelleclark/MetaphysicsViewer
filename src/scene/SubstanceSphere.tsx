
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type {
    AttributeMode,
    ViewMode,
} from "../types/metaphysics";

type Props = {
    viewMode: ViewMode;
    attributeMode: AttributeMode;
    showLabels: boolean;
};

const RADIUS = 1.35;
const MODE_COUNT = 48;
const MODE_HEIGHT = 0.42;
const MODE_WIDTH = 0.065;

export function SubstanceSphere({
    viewMode,
    attributeMode,
    showLabels,
}: Props) {
    const differentiation = useRef(
        viewMode === "whole" ? 0 : 1
    );

    const { geometry, original, displacement } = useMemo(() => {
        const geometry = new THREE.SphereGeometry(
            RADIUS,
            160,
            112
        );

        const positions = geometry.getAttribute("position") as THREE.BufferAttribute;
        positions.setUsage(THREE.DynamicDrawUsage);

        const original = new Float32Array(positions.array);
        const displacement = new Float32Array(positions.count);

        // Distribute mode centres evenly across the sphere.
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));

        const modes = Array.from(
            { length: MODE_COUNT },
            (_, i) => {
                const y = 1 - (2 * (i + 0.5)) / MODE_COUNT;
                const radius = Math.sqrt(1 - y * y);
                const theta = goldenAngle * i;

                return {
                    direction: new THREE.Vector3(
                        radius * Math.cos(theta),
                        y,
                        radius * Math.sin(theta)
                    ),
                    height:
                        MODE_HEIGHT *
                        (0.8 + 0.2 * Math.sin(i * 2.7)),
                };
            }
        );

        const direction = new THREE.Vector3();

        // Calculate a continuous displacement field.
        for (let i = 0; i < positions.count; i++) {
            direction
                .fromBufferAttribute(positions, i)
                .normalize();

            let height = 0;

            for (const mode of modes) {
                const dot = direction.dot(mode.direction);

                // Smooth radial peak around each mode centre.
                const falloff = Math.exp(
                    -(1 - dot) / (MODE_WIDTH * MODE_WIDTH)
                );

                height += mode.height * falloff;
            }

            displacement[i] = height;
        }

        geometry.boundingSphere = new THREE.Sphere(
            new THREE.Vector3(),
            RADIUS + MODE_HEIGHT + 0.1
        );

        return { geometry, original, displacement };
    }, []);

    useFrame((_, delta) => {
        const target = viewMode === "whole" ? 0 : 1;

        const next = THREE.MathUtils.damp(
            differentiation.current,
            target,
            3,
            delta
        );

        if (
            Math.abs(next - differentiation.current) < 0.000001
        ) {
            return;
        }

        differentiation.current = next;

        const positions = geometry.attributes.position;

        for (let i = 0; i < positions.count; i++) {
            const scale =
                1 +
                (displacement[i] * differentiation.current) /
                RADIUS;

            positions.setXYZ(
                i,
                original[i * 3] * scale,
                original[i * 3 + 1] * scale,
                original[i * 3 + 2] * scale
            );
        }

        positions.needsUpdate = true;
    });

    const colour =
        attributeMode === "thought"
            ? "#b3a2ff"
            : attributeMode === "extension"
                ? "#55c8ff"
                : "#82c9ff";

    return (
        <group>
            {/* The continuous substance surface */}
            <mesh geometry={geometry}>
                <meshBasicMaterial
                    color={colour}
                    transparent
                    opacity={viewMode === "modes" ? 0.07 : 0.035}
                    depthWrite={false}
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* Wireframe of the exact same geometry */}
            <mesh geometry={geometry}>
                <meshBasicMaterial
                    color={colour}
                    wireframe
                    transparent
                    opacity={viewMode === "modes" ? 0.24 : 0.15}
                    depthWrite={false}
                />
            </mesh>

            {showLabels && (
                <Html position={[0, 1.95, 0]} center>
                    <div className="scene-label">
                        {viewMode === "whole"
                            ? "Substance — God or Nature"
                            : "Substance expressed through modes"}
                    </div>
                </Html>
            )}
        </group>
    );
}
