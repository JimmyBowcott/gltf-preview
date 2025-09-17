import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import {
  Color,
  DirectionalLight,
  PointLight,
  SpotLight,
  ArrowHelper,
  SphereGeometry,
  ConeGeometry,
  LineBasicMaterial,
  LineSegments,
  EdgesGeometry,
  Object3D,
  CircleGeometry,
} from "three";
import { LightPreset } from "../../types";

interface LightsProps {
  preset: LightPreset;
  colour: string;
  showHelpers?: boolean;
}

const LIGHT_CONFIG = { color: 0x000000, opacity: 0.1 };

type Light =
  | { type: "directional"; pos: [number, number, number]; intensity: number }
  | { type: "point"; pos: [number, number, number]; intensity: number }
  | { type: "spot"; pos: [number, number, number]; intensity: number; target: [number, number, number] };

const PRESETS: Record<LightPreset, Light[]> = {
  "three-point": [
    { type: "directional", pos: [5, 5, 5], intensity: 1 },
    { type: "directional", pos: [-5, 2, 5], intensity: 0.5 },
    { type: "directional", pos: [0, 5, -5], intensity: 0.3 },
  ],
  overhead: [
    { type: "directional", pos: [0, 10, 0], intensity: 1.2 }
  ],
  studio: [
    { type: "point", pos: [2, 2, 2], intensity: 0.8 },
    { type: "spot", pos: [-2, 3, -2], intensity: 0.5, target: [0, 0, 0] },
  ],
};

const createSunHelper = (light: DirectionalLight): Object3D => {
  const group = new Object3D();

  const circleGeom = new CircleGeometry(0.2, 16);
  const circleMat = new LineBasicMaterial(LIGHT_CONFIG);
  const circle = new LineSegments(new EdgesGeometry(circleGeom), circleMat);
  circle.position.copy(light.position);
  group.add(circle);

  const dir = light.position.clone().normalize().negate();
  const arrow = new ArrowHelper(dir, light.position, 1, LIGHT_CONFIG.color);
  group.add(arrow);

  return group;
};

const createSphereHelper = (light: PointLight): Object3D => {
  const geom = new SphereGeometry(0.2, 8, 8);
  const mat = new LineBasicMaterial(LIGHT_CONFIG);
  const wire = new LineSegments(new EdgesGeometry(geom), mat);
  wire.position.copy(light.position);
  return wire;
};

const createConeHelper = (light: SpotLight): Object3D => {
  const distance = 0.5;
  const radius = Math.tan(light.angle) * distance;

  const geom = new ConeGeometry(radius, distance, 16, 1, true);
  geom.translate(0, -distance / 2, 0);
  geom.rotateX(-Math.PI / 2);

  const mat = new LineBasicMaterial(LIGHT_CONFIG);
  const wire = new LineSegments(new EdgesGeometry(geom), mat);

  wire.position.copy(light.position);
  wire.lookAt(light.target.position);

  return wire;
};

const createHelper = (light: DirectionalLight | PointLight | SpotLight) => {
  if (light instanceof DirectionalLight) return createSunHelper(light);
  if (light instanceof PointLight) return createSphereHelper(light);
  if (light instanceof SpotLight) return createConeHelper(light);
  return null;
};

const createLight = (light: Light, colour: Color) => {
  switch (light.type) {
    case "directional":
      const d = new DirectionalLight(colour, light.intensity);
      d.position.set(...light.pos);
      return d;

    case "point":
      const p = new PointLight(colour, light.intensity);
      p.position.set(...light.pos);
      return p;

    case "spot":
      const s = new SpotLight(colour, light.intensity);
      s.position.set(...light.pos);
      s.target.position.set(...light.target);
      return s;
  }
};

export default function Lights({ preset, colour, showHelpers = true }: LightsProps) {
  const { scene } = useThree();
  const colourObj = new Color(colour);

  const clearScene = () => {
    scene.children = scene.children.filter(
      (c) => !(c as any).isLight && !(c as any).userData.isLightHelper
    );
  }

  useEffect(() => {
    clearScene();

    const lights = PRESETS[preset];

    lights.forEach((def) => {
      const light = createLight(def, colourObj);
      scene.add(light);

      if (showHelpers) {
        const helper = createHelper(light);
        if (helper) {
          helper.userData.isLightHelper = true;
          scene.add(helper);
        }
      }
    });
  }, [preset, colourObj, scene, showHelpers]);

  return null;
}

