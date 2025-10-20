'use client'
import React from 'react'
import { Environment, OrbitControls, Text} from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import AnimatedTorus from './Torus'

const Scene = () => {

  return (
    <Canvas className='bg-black'>
        <OrbitControls />
        <Text fontSize={1.25} fontWeight={700} position={[0, 0, -1]}>
            Hello World
        </Text>
        <AnimatedTorus />
        <directionalLight intensity={3} position={[0, 2, 3]} />
        <Environment preset="city" />
    </Canvas>
  )
}

export default Scene