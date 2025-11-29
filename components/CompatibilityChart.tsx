import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { DimensionScore } from '../types';

interface CompatibilityChartProps {
  data: DimensionScore[];
}

const CompatibilityChart: React.FC<CompatibilityChartProps> = ({ data }) => {
  // Shorten labels for the chart
  const formatLabel = (label: string) => {
    const map: Record<string, string> = {
      "Emotional Connection & Communication": "Emotional",
      "Shared Values & Beliefs": "Values",
      "Lifestyle & Habits Compatibility": "Lifestyle",
      "Long-term Goals & Future Alignment": "Goals",
      "Intellectual Compatibility": "Intellect",
      "Family & Background Synergy": "Family"
    };
    return map[label] || label.split(' ')[0];
  };

  const chartData = data.map(d => ({
    subject: formatLabel(d.dimension),
    A: d.score,
    fullMark: 100,
  }));

  return (
    <div className="w-full h-[300px] flex items-center justify-center font-sans text-xs">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Compatibility"
            dataKey="A"
            stroke="#f43f5e"
            strokeWidth={3}
            fill="#fb7185"
            fillOpacity={0.4}
          />
          <Tooltip 
             contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
             itemStyle={{ color: '#e11d48', fontWeight: 600 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CompatibilityChart;
