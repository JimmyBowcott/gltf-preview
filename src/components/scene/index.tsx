import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Lights from "./Lights";
import Model from "./Model";
import { HDR, LightPreset } from "../../types";

interface IProps {
  glbUrl?: string;
  environment: HDR;
  lightingPreset: LightPreset;
  lightColour: string;
  backgroundColour: string;
}

export default function Scene({ glbUrl, environment, lightingPreset, lightColour, backgroundColour }: IProps) {
  return (
    <Canvas style={{ background: backgroundColour }}>
      <Suspense fallback={null}>
        {glbUrl && <Model url={glbUrl} />}
        <Environment preset={environment} />
        <Lights preset={lightingPreset} colour={lightColour} />
        <OrbitControls />
      </Suspense>
    </Canvas>
  );
}
