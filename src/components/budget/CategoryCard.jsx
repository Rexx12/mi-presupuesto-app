import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Trash2, PiggyBank, Gamepad2, CreditCard, Car, Utensils, Zap, Heart, ShoppingBag } from "lucide-react";

const IconMap = {
  PiggyBank, Gamepad2, CreditCard, Car, Utensils, Zap, Heart, ShoppingBag
};

export default function CategoryCard({ category, salary, spent, onDelete }) {
    const budget = (salary * category.percentage) / 100;
    const available = budget - spent;
    const progress = budget > 0 ? (spent / budget) * 100 : 0;
    const IconComponent = IconMap[category.icon] || PiggyBank;

    return (
        <Card className="shadow-sm border-slate-100 hover:shadow-md transition-shadow relative group">
            <CardContent className="p-6 pt-6">
                
                {onDelete && (
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDelete(category.id)}
                        // CAMBIO AQUÍ: Se ve siempre en móvil (opacity-100) 
                        // y solo al pasar el ratón en PC (md:opacity-0 -> md:group-hover:opacity-100)
                        className="absolute top-4 right-4 h-8 w-8 text-slate-300 hover:text-red-500 hover:bg-red-50 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                )}

                <div className="flex items-center gap-4 mb-6">
                    <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm"
                        style={{ backgroundColor: category.color || '#cbd5e1' }}
                    >
                        <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800 leading-none mb-1">{category.name}</h3>
                        <p className="text-sm text-slate-500">{category.percentage}% del sueldo</p>
                    </div>
                </div>

                <div className="flex justify-between items-end mb-2">
                    <div>
                        <p className="text-3xl font-black text-slate-800">{budget.toLocaleString('es-ES')} €</p>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Presupuesto</p>
                    </div>
                    <div className="text-right">
                        <p className={`text-lg font-bold ${available >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                            {available > 0 ? '+' : ''}{available.toLocaleString('es-ES')} €
                        </p>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Disponible</p>
                    </div>
                </div>

                <Progress value={progress} className="h-2 mb-2" />
                
                <p className="text-center text-xs text-slate-500 mt-3">
                    Gastado: {spent.toLocaleString('es-ES')} € de {budget.toLocaleString('es-ES')} €
                </p>
            </CardContent>
        </Card>
    );
}