
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
}

const StatCard: React.FC<StatCardProps> = ({ label, value }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 text-center transition-transform transform hover:-translate-y-1">
      <div className="text-gray-500 font-semibold text-base">{label}</div>
      <div className="text-4xl font-bold text-[#3498db] my-2">{value}</div>
    </div>
  );
};

export default StatCard;
