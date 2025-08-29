import { useGLTF } from '@react-three/drei';
import { MeshProps } from '@react-three/fiber';

export default function Model({ url, ...props }: { url: string } & MeshProps) {
  const gltf = useGLTF(url);
  return <primitive object={gltf.scene} {...props} />;
}

useGLTF.preload('/models/demo.glb');
