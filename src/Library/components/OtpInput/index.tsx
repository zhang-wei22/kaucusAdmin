import { useRef, useState } from "react";
import { Box } from "../Layout";

type OtpInputProps = {
  length?: number;
  onChange: (value: string) => void;
  loading?: boolean;
};

export const OtpInput = ({
  length = 4,
  onChange,
  loading = false,
}: OtpInputProps) => {
  const [values, setValues] = useState(Array(length).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);
    onChange(newValues.join(""));

    if (value && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").slice(0, length).split("");
    const newValues = [...values];
    pasted.forEach((char, i) => {
      if (/^[0-9]$/.test(char)) {
        newValues[i] = char;
      }
    });
    setValues(newValues);
    onChange(newValues.join(""));

    const nextIndex = Math.min(pasted.length, length - 1);
    inputsRef.current[nextIndex]?.focus();
  };

  return (
    <Box className="flex gap-2">
      {values.map((val, i) => {
        const isFilled = val !== "";
        return (
          <input
            key={i}
            ref={(el) => { inputsRef.current[i] = el; }}
            value={val}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            maxLength={1}
            disabled={loading}
            className={`w-16 h-16 text-center text-5xl  border-2 rounded-[10px] focus:outline-none transition-colors duration-150
              ${
                loading
                  ? "border border-gray-300 text-gray-400 bg-gray-100"
                  : isFilled
                  ? "border border-blue-500 text-blue-600"
                  : "border border-gray-300 text-gray-600"
              }
              focus:none focus:ring-blue-500`}
          />
        );
      })}
    </Box>
  );
};
