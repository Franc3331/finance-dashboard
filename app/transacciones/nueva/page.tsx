import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabase } from "@/app/lib/supabase";
import { ArrowLeft, Check } from "lucide-react";
import Link from "next/link";

export default function NuevaTransaccion() {
    async function guardarTransaccion(formData: FormData) {
        "use server";
        const { error } = await supabase.from("transactions").insert({
            description: formData.get("description") as string,
            amount: Number(formData.get("amount")),
            date: formData.get("date") as string,
            category: formData.get("category") as string,
        });

        if (error) {
            console.error("Error al guardar:", error);
            return;
        }

        revalidatePath("/transacciones");
        redirect("/transacciones");
    }
    
    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <Link 
                    href="/transacciones" 
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Volver al historial
                </Link>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-8 md:p-10 hover:shadow-md transition-shadow duration-300">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Registrar transacción
                    </h2>
                    <p className="text-slate-500 text-sm mt-1">
                        Ingresa los detalles para mantener tus cuentas actualizadas.
                    </p>
                </div>

                <form action={guardarTransaccion} className="flex flex-col gap-6">
                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Descripción</label>
                        <input 
                            type="text" 
                            name="description" 
                            required 
                            placeholder="Ej. Compra de supermercado" 
                            className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-slate-900 placeholder:text-slate-400" 
                        />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700">Monto</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                                <input 
                                    type="number" 
                                    step="0.01" 
                                    name="amount" 
                                    required 
                                    placeholder="-120.00" 
                                    className="w-full pl-8 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-slate-900 placeholder:text-slate-400 font-medium" 
                                />
                            </div>
                            <p className="text-xs text-slate-500">Usa el signo menos (-) para gastos.</p>
                        </div>
                        
                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-slate-700">Fecha</label>
                            <input 
                                type="date" 
                                name="date" 
                                required 
                                className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-slate-900" 
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Categoría</label>
                        <select 
                            name="category" 
                            required 
                            className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all duration-200 text-slate-900 appearance-none"
                        >
                            <option value="" disabled selected>Selecciona una categoría...</option>
                            <option value="Alimentación">Alimentación</option>
                            <option value="Sueldo">Sueldo</option>
                            <option value="Transporte">Transporte</option>
                            <option value="Ocio">Ocio</option>
                            <option value="Servicios">Servicios</option>
                            <option value="Otros">Otros</option>
                        </select>
                    </div>
                    
                    <button 
                        type="submit" 
                        className="mt-4 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3.5 rounded-xl transition-all duration-200 ease-in-out shadow-sm hover:shadow-md hover:-translate-y-0.5 shadow-indigo-600/20"
                    >
                        <Check className="w-5 h-5" />
                        Guardar Registro
                    </button>
                </form>
            </div>
        </div>
    );
}