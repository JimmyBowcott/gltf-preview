export type HDR = "studio" | "forest" | "sunset" | "apartment" | "dawn" | "city" | "lobby" | "night" | "warehouse" | "park" | undefined;

export type LightPreset = "three-point" | "overhead" | "studio";

export interface LightingConfig {
  preset: LightPreset;
  colour: string;
}

export interface ViewerConfig {
  environment: HDR;
  lighting: LightingConfig;
  backgroundColour: string;
}
