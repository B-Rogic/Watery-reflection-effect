'use client'
import React, { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useControls } from "leva";
import { OrbitControls, Torus, MeshTransmissionMaterial } from "@react-three/drei";

const AnimatedTorus = () => {
        const {viewport} = useThree();
        const torusRef = useRef(null);
    
        useFrame(() => {
            if(!torusRef.current) return;
            torusRef.current.rotation.x += 0.01;
            torusRef.current.rotation.y += 0.01
        }, []);

        // const materialProps = useControls({
        //     thickness: { value: 0.2, min: 0, max: 3, step: 0.05 },
        //     roughness: { value: 0, min: 0, max: 1, step: 0.1 },
        //     transmission: { value: 1, min: 0, max: 1, step: 0.1 },
        //     ior: { value: 1.2, min: 0, max: 3, step: 0.1 },
        //     chromaticAberration: { value: 0.02, min: 0, max: 1},
        //     backSide: {value: true}
        // })

        return (
            <group scale={viewport.width / 8}>
                <Torus ref={torusRef} args={[0.8, 0.5, 128, 258]}>
                    <meshStandardMaterial color="hotpink" />
                    <MeshTransmissionMaterial thickness={1.10} roughness={0} transmission={1.0} ior={1.2} chromaticAberration={0.47} backSide={true} />
                </Torus>
            </group>
        )
    }
export default AnimatedTorus;