"use client";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: string;
  gradient: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export default function StatCard({ title, value, icon, gradient, trend }: StatCardProps) {
  return (
    <div className={`bg-gradient-to-br ${gradient} p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow`}>
      <div className="flex justify-between items-start mb-4">
        <div className="text-4xl">{icon}</div>
        {trend && (
          <span className={`text-sm px-2 py-1 rounded ${trend.isPositive ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
            {trend.isPositive ? '↑' : '↓'} {trend.value}
          </span>
        )}
      </div>
      <h3 className="text-sm font-medium text-white/80 mb-1">{title}</h3>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  );
}