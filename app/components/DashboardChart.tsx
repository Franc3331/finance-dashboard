"use client";

import { useMemo } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

type Transaction = {
  id: number;
  date: string;
  amount: number;
  description: string;
  category: string;
};

export default function DashboardChart({ transactions }: { transactions: Transaction[] }) {
  const data = useMemo(() => {
    // Agrupar por fecha
    const grouped = transactions.reduce((acc, t) => {
      const dateStr = new Date(t.date).toLocaleDateString("es-AR", { day: '2-digit', month: 'short' });
      if (!acc[dateStr]) {
        acc[dateStr] = { date: dateStr, ingresos: 0, gastos: 0 };
      }
      if (t.amount > 0) {
        acc[dateStr].ingresos += t.amount;
      } else {
        acc[dateStr].gastos += Math.abs(t.amount);
      }
      return acc;
    }, {} as Record<string, { date: string, ingresos: number, gastos: number }>);
    
    // Convertir a array y revertir para ordenar cronológicamente
    return Object.values(grouped).reverse();
  }, [transactions]);

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[300px] text-slate-400 text-sm bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
        <span className="text-2xl mb-2">📊</span>
        No hay datos suficientes para graficar
      </div>
    );
  }

  return (
    <div className="h-[300px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', fontWeight: 600 }}
            formatter={(value: number) => [`$${value.toLocaleString("es-AR")}`, '']}
          />
          <Area type="monotone" dataKey="ingresos" name="Ingresos" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorIngresos)" />
          <Area type="monotone" dataKey="gastos" name="Gastos" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorGastos)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
