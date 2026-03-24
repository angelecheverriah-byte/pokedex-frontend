import React from "react";

interface Props {
  label: string;
  value: number;
  color: string;
}

const StatBar: React.FC<Props> = ({ label, value, color }) => {
  // La PokeAPI suele tener stats de 0 a 255. Calculamos el porcentaje.
  const percentage = Math.min((value / 150) * 100, 100);

  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1">
        <span className="text-xs font-bold uppercase text-gray-500">
          {label}
        </span>
        <span className="text-xs font-black text-gray-700">{value}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-1000 ${color}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default StatBar;
