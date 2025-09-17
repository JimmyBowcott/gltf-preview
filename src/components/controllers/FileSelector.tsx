interface IProps {
  onFileSelect: (url: string) => void;
}

export default function FileSelector({ onFileSelect }: IProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.name.endsWith(".glb")) {
      const url = URL.createObjectURL(file);
      onFileSelect(url);
    }
  };

  return (
    <input
      type="file"
      accept=".glb"
      onChange={handleFileChange}
      className="border p-2 rounded"
    />
  );
}
