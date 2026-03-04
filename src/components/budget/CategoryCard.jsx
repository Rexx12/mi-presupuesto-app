import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import * as LucideIcons from "lucide-react";

export default function CategoryCard({ category, salary, spent = 0 }) {
    // 1. Cálculos matemáticos
    const budget = (salary * category.percentage) / 100;
    const available = budget - spent;
    const progressPercentage = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
    
    // 2. Cargar el icono dinámicamente (si no existe, pone un círculo de ayuda)
    const Icon = LucideIcons[category.icon] || LucideIcons.HelpCircle;

    return (
        <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5">
                {/* Cabecera: Icono, Nombre y Porcentaje */}
                <div className="flex items-center gap-4 mb-6">
                    <div 
                        className="p-3 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${category.color}15`, color: category.color }}
                    >
                        <Icon className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-800">{category.name}</h3>
                        <p className="text-sm text-slate-500">{category.percentage}% del sueldo</p>
                    </div>
                </div>

                {/* Resumen de dinero: Presupuesto vs Disponible */}
                <div className="flex justify-between items-end mb-2">
                    <div>
                        <p className="text-2xl font-bold text-slate-800">
                            {budget.toLocaleString('es-ES')} €
                        </p>
                        <p className="text-xs text-slate-400 uppercase tracking-wider">presupuesto</p>
                    </div>
                    <div className="text-right">
                        <p className={`text-lg font-bold ${available >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {available >= 0 ? '+' : ''}{available.toLocaleString('es-ES')} €
                        </p>
                        <p className="text-xs text-slate-400 uppercase tracking-wider">disponible</p>
                    </div>
                </div>

                {/* Barra de progreso */}
                <Progress 
                    value={progressPercentage} 
                    className="h-2 mb-2 bg-slate-100" 
                    indicatorColor={category.color}
                />

                {/* Pie de la tarjeta */}
                <p className="text-center text-xs text-slate-500 mt-3">
                    Gastado: {spent.toLocaleString('es-ES')} € de {budget.toLocaleString('es-ES')} €
                </p>
            </CardContent>
        </Card>
    );
}