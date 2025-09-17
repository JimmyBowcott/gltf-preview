import { HDR } from "../../types";

interface IProps {
  environment: HDR;
  onChange: (env: HDR) => void;
}

const HDRS: HDR[] = ["studio", "forest", "sunset", "apartment", "dawn", "city", "lobby", "night", "warehouse", "park", undefined];

export default function EnvironmentSelector({ environment, onChange }: IProps) {
  return (
    <select
      value={environment || "none"}
      onChange={(e) => onChange(e.target.value !== "none" ? e.target.value as HDR : undefined)}
      className="border p-2 rounded"
    >
      {HDRS.map((env) => (
        <option key={env} value={env}>
          {env}
        </option>
      ))}
    </select>
  );
}
