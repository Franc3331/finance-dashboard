import React from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";
import { Plus, Search } from "lucide-react";

export default async function TransactionsPage() {
    const { data: transactions, error } = await supabase
        .from("transactions")
        .select("*")
        .order("date", { ascending: false });

    if (error) {
        console.error("Error fetching transactions:", JSON.stringify(error, null, 2), error.message);
    }

    const hasTransactions = transactions && transactions.length > 0;

    return (
        <div className="max-w-5xl mx-auto">
            <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
                        Historial de Transacciones
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Revisa y gestiona tus movimientos financieros.
                    </p>
                </div>
                <Link
                    href="/transacciones/nueva"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition-all duration-200 ease-in-out shadow-sm hover:shadow-md hover:-translate-y-0.5 shadow-indigo-600/20"
                >
                    <Plus className="w-4 h-4" />
                    Nueva Transacción
                </Link>
            </header>

            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
                {hasTransactions ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50 border-b border-slate-200/60">
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Fecha</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Descripción</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Categoría</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Monto</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {transactions.map((t) => (
                                    <tr key={t.id} className="hover:bg-slate-50/80 transition-colors duration-200 group">
                                        <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">
                                            {new Date(t.date).toLocaleDateString("es-ES", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium text-slate-900">
                                            {t.description}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/60">
                                                {t.category}
                                            </span>
                                        </td>
                                        <td className={`px-6 py-4 text-sm font-bold text-right whitespace-nowrap ${t.amount >= 0 ? "text-emerald-600" : "text-rose-600"
                                            }`}>
                                            {t.amount >= 0 ? "+" : ""}
                                            {t.amount.toLocaleString("es-ES", {
                                                style: "currency",
                                                currency: "EUR",
                                            })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-16 text-center flex flex-col items-center justify-center">
                        <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 border border-slate-100">
                            <Search className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900">Sin movimientos</h3>
                        <p className="text-slate-500 mt-1 max-w-sm mx-auto">
                            Aún no has registrado ninguna transacción. Haz clic en "Nueva Transacción" para comenzar.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
