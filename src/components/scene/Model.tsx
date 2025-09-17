import { useGLTF } from "@react-three/drei";

interface IProps {
  url: string;
}

export default function Model({ url }: IProps) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}
