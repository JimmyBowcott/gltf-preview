import { useState } from "react";
import FileUploader from "./components/controllers/FileSelector";
import EnvironmentSelector from "./components/controllers/EnvironmentSelector";
import LightingControls from "./components/controllers/LightingControls";
import BackgroundColourPicker from "./components/controllers/BackgroundColourPicker";
import Scene from "./components/scene";
import { HDR, LightPreset } from "./types";
import "./App.css";

export default function App() {
  const [glbUrl, setGlbUrl] = useState<string | undefined>();
  const [environment, setEnvironment] = useState<HDR>("studio");
  const [lightingPreset, setLightingPreset] = useState<LightPreset>("three-point");
  const [lightColour, setLightColour] = useState<string>("#FCEBBF");
  const [backgroundColour, setBackgroundColour] = useState<string>("#3D3846");

  return (
    <div className="flex h-screen bg-stone-800 text-stone-200">
      <div className="w-64 p-4 flex flex-col gap-4">
        <FileUploader onFileSelect={setGlbUrl} />
        <EnvironmentSelector
          environment={environment}
          onChange={setEnvironment}
        />
        <LightingControls
          lighting={{ preset: lightingPreset, colour: lightColour }}
          onPresetChange={setLightingPreset}
          onColourChange={setLightColour}
        />
        <BackgroundColourPicker
          colour={backgroundColour}
          onChange={setBackgroundColour}
        />
      </div>

      <div className="flex-1">
        <Scene
          glbUrl={glbUrl}
          environment={environment}
          lightingPreset={lightingPreset}
          lightColour={lightColour}
          backgroundColour={backgroundColour}
        />
      </div>
    </div>
  );
}

