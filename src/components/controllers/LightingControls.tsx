import { LightPreset, LightingConfig } from "../../types";

interface IProps {
  lighting: LightingConfig;
  onPresetChange: (preset: LightPreset) => void;
  onColourChange: (colour: string) => void;
}

const LIGHT_PRESETS: LightPreset[] = ["three-point", "overhead", "studio"];

export default function LightingControls({ lighting, onPresetChange, onColourChange }: IProps) {
  return (
    <div className="flex flex-col gap-2">
      <select
        value={lighting.preset}
        onChange={(e) => onPresetChange(e.target.value as LightPreset)}
        className="border p-2 rounded"
      >
        {LIGHT_PRESETS.map((preset) => (
          <option key={preset} value={preset}>
            {preset}
          </option>
        ))}
      </select>

      <input
        type="color"
        value={lighting.colour}
        onChange={(e) => onColourChange(e.target.value)}
        className="w-full h-8 border rounded"
      />
    </div>
  );
}
