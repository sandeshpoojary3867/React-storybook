export type InputProps = {
  width: number;
  height: number;
  placeholder: string;
  padding: number;
};

export default function Input({
  width,
  height,
  placeholder,
  padding,
}: InputProps) {
  return (
    <>
      <input
        type="text"
        className={`border`}
        style={{ width, height,padding }}
        placeholder={`${placeholder}`}
      />
    </>
  );
}
