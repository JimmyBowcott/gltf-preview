interface IProps {
  colour: string;
  onChange: (colour: string) => void;
}

export default function BackgroundColourPicker({ colour, onChange }: IProps) {

  return (
    <input
      type="color"
      value={colour}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-8 border rounded"
    />
  );
}
