"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface ScoreChartProps {
  data: { date: string; [key: string]: string | number }[];
}

const agentColors: Record<string, string> = {
  support: "#10b981",
  codeReview: "#8b5cf6",
  dataAnalysis: "#f59e0b",
  writer: "#ef4444",
};

const agentLabels: Record<string, string> = {
  support: "Customer Support",
  codeReview: "Code Review",
  dataAnalysis: "Data Analysis",
  writer: "Content Writer",
};

export function ScoreChart({ data }: ScoreChartProps) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h3 className="text-base font-semibold text-white mb-4">Quality Score Trends</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                border: "1px solid #374151",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              labelStyle={{ color: "#9ca3af" }}
            />
            <Legend
              formatter={(value: string) => agentLabels[value] || value}
              wrapperStyle={{ fontSize: "12px" }}
            />
            {Object.entries(agentColors).map(([key, color]) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={color}
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
