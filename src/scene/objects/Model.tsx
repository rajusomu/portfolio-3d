import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import type { ThreeElements } from '@react-three/fiber'
import type { Mesh, Object3D } from 'three'

interface ModelProps extends Omit<ThreeElements['group'], 'ref'> {
  url: string
}

export default function Model({ url, ...props }: ModelProps) {
  const { scene } = useGLTF(url)

  const cloned = useMemo(() => {
    const clone = scene.clone(true)
    clone.traverse((child: Object3D) => {
      if ((child as Mesh).isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
    return clone
  }, [scene])

  return <primitive object={cloned} {...props} />
}
