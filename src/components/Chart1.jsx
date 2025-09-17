import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

const data = [
  { name: "Apr", value: 1200 },
  { name: "May", value: 1800 },
  { name: "Jun", value: 900 },
  { name: "Jul", value: 1400 },
  { name: "Aug", value: 2000 },
  { name: "Sep", value: 1600 },
];

export default function DarkChart() {
  return (
    <div className="w-full max-w-4xl mx-auto bg-[#0f0f0f] p-4 rounded-2xl">
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="30%" stopColor="#ffffff" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} />
          <XAxis dataKey="name" stroke="#9fa3af" />
          <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#000"
            strokeWidth={2}
            fill="url(#colorValue)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
