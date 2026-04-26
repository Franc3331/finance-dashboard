import React from "react";
import supabase from "@/app/lib/supabase";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 flex items-center justify-center">
      <h1 className="text-white text-4xl font-bold text-center">
        Dashboard de Finanzas Personales
      </h1>
    </main>
  );
}
export default async function Home() {
  const { data: transactions, error } = await supabase.from("transactions").select("amount").
    if(error) {
      console.error("Error cargando dashboard", error)
  const txs = transactions || []
  return sumaAcumulada + transacciones actual.amount;
}, 0);
const ingresos = txs
  .filter((t) => t.amount > 0)
  .reduce((suma, t) => suma + t.amount, 0)
const gastos = txs
  .filter((t) => t.amount < 0)
  .reduce((suma, t) => suma + t.amount, 0)
const formatearMoneda = (valor: number) => {
  return new Intl.NumberFormat('es-AR', { style: "currency", currency: "ARS" }).format(valor)
}
return (
  <div>
    <h2 className="text-3xl font-bold mb-6 text-slate-900">Resumen Financiero</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      //tarjeta de ballance
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-slate-500 text-sm font-medium">Balance total</h3>
        <p className={'text-3xl font-bold mt-2' `${balancetotal > 0 ? 'text-slate-900' : 'text-red-600'}`}  >{formatearMoneda(balancetotal)}</p>
      </div>
    //tarjeta de ingresos
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-slate-500 text-sm font-medium">Ingresos</h3>
        <p className='text-3xl font-bold mt-2'>{formatearMoneda(ingresos)}</p>
      </div>
    //tarjeta de gastos
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-slate-500 text-sm font-medium">Gastos</h3>
        <p className='text-3xl font-bold mt-2'>{formatearMoneda(gastos)}</p>
      </div>




    </div>

  </div>
)
}
