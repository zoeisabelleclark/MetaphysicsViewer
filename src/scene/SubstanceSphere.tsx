
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import type { AttributeMode } from "../types/metaphysics";

import {
    thoughtVertexShader,
    thoughtFragmentShader,
} from "./materials/thoughtShader";

type Props = {
    differentiation: number;
    attributeMode: AttributeMode;
};

const RADIUS = 1.35;
const MODE_COUNT = 48;
const MODE_HEIGHT = 0.42;
const MODE_WIDTH = 0.065;

export function SubstanceSphere({
    differentiation,
    attributeMode,
}: Props) {
    const currentDifferentiation = useRef(0);
    const lastApplied = useRef(-1);

    const { geometry, original, displacement } =
        useMemo(() => {
            const geometry = new THREE.SphereGeometry(
                RADIUS,
                160,
                112
            );

            const positions = geometry.attributes.position as THREE.BufferAttribute;
            positions.setUsage(THREE.DynamicDrawUsage);

            const original = new Float32Array(
                positions.array
            );

            const displacement = new Float32Array(
                positions.count
            );

            const goldenAngle =
                Math.PI * (3 - Math.sqrt(5));

            const modes = Array.from(
                { length: MODE_COUNT },
                (_, i) => {
                    const y =
                        1 - (2 * (i + 0.5)) / MODE_COUNT;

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

            for (let i = 0; i < positions.count; i++) {
                direction
                    .fromBufferAttribute(positions, i)
                    .normalize();

                let height = 0;

                for (const mode of modes) {
                    const dot = direction.dot(mode.direction);

                    const falloff = Math.exp(
                        -(1 - dot) / (MODE_WIDTH * MODE_WIDTH)
                    );

                    height += mode.height * falloff;
                }

                displacement[i] = height;
            }

            geometry.boundingSphere = new THREE.Sphere(
                new THREE.Vector3(),
                RADIUS +
                displacement.reduce(
                    (max, value) => Math.max(max, value),
                    0
                ) +
                0.1
            );

            return {
                geometry,
                original,
                displacement,
            };
        }, []);

    const thoughtUniforms = useMemo(
        () => ({
            uRadius: { value: RADIUS },
            uModeHeight: { value: MODE_HEIGHT },
        }),
        []
    );

    useFrame((_, delta) => {
        // Smoothly follow the slider.
        let next = THREE.MathUtils.damp(
            currentDifferentiation.current,
            differentiation,
            9,
            delta
        );

        // Snap to the exact endpoint when close enough.
        if (Math.abs(next - differentiation) < 0.0001) {
            next = differentiation;
        }

        currentDifferentiation.current = next;

        // Avoid unnecessary geometry updates.
        if (Math.abs(next - lastApplied.current) < 0.00001) {
            if (next !== differentiation ||
                next === lastApplied.current) {
                return;
            }
        }

        lastApplied.current = next;

        const positions = geometry.attributes.position;

        for (let i = 0; i < positions.count; i++) {
            const scale =
                1 + (displacement[i] * next) / RADIUS;

            positions.setXYZ(
                i,
                original[i * 3] * scale,
                original[i * 3 + 1] * scale,
                original[i * 3 + 2] * scale
            );
        }

        positions.needsUpdate = true;

        // The thought shader needs accurate surface normals.
        geometry.computeVertexNormals();
    });

    return (
        <group>
            {/* EXTENSION: geometric, blueprint rendering */}

            <group visible={attributeMode === "extension"}>
                <mesh geometry={geometry}>
                    <meshBasicMaterial
                        color="#55c8ff"
                        transparent
                        opacity={0.035}
                        depthWrite={false}
                        side={THREE.DoubleSide}
                    />
                </mesh>

                <mesh geometry={geometry}>
                    <meshBasicMaterial
                        color="#55c8ff"
                        wireframe
                        transparent
                        opacity={0.15}
                        depthWrite={false}
                    />
                </mesh>
            </group>

            {/* THOUGHT: luminous rendering of the same mesh */}

            <group visible={attributeMode === "thought"}>
                <mesh geometry={geometry}>
                    <shaderMaterial
                        uniforms={thoughtUniforms}
                        vertexShader={thoughtVertexShader}
                        fragmentShader={thoughtFragmentShader}
                        transparent
                        depthWrite={false}
                        side={THREE.DoubleSide}
                        blending={THREE.AdditiveBlending}
                    />
                </mesh>
            </group>
        </group>
    );
}
