import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Receipt, 
  Trash2, 
  PiggyBank, 
  Gamepad2, 
  CreditCard, 
  Car, 
  Utensils, 
  Zap, 
  Heart, 
  ShoppingBag, 
  Plus 
} from "lucide-react";

// Mapeamos los nombres de los iconos con sus componentes reales
const IconMap = {
  PiggyBank, Gamepad2, CreditCard, Car, Utensils, Zap, Heart, ShoppingBag, Plus
};

export default function RecentExpenses({ expenses = [], categories = [], onDelete }) {
    const getCategory = (id) => categories.find(c => c.id === id);

    return (
        <Card className="border-slate-100 shadow-sm mt-6">
            <CardContent className="p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Gastos Recientes</h3>

                {expenses.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-8 text-slate-400">
                        <Receipt className="w-12 h-12 mb-3 opacity-40 text-slate-300" />
                        <p className="font-medium text-slate-600">No hay gastos registrados</p>
                        <p className="text-sm">Añade tu primer gasto con el botón +</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {expenses.map((expense) => {
                            const category = getCategory(expense.category_id);
                            // Buscamos el componente del icono o usamos Plus por defecto
                            const IconComponent = IconMap[category?.icon] || Plus;
                            
                            const expDate = new Date(expense.date).toLocaleDateString('es-ES', {
                                day: '2-digit', month: 'short', year: 'numeric'
                            });

                            return (
                                <div key={expense.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-100">
                                    <div className="flex items-center gap-4">
                                        <div 
                                            className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm"
                                            style={{ backgroundColor: category?.color || '#cbd5e1' }}
                                        >
                                            {/* Cambio clave: Icono en lugar de letra inicial */}
                                            <IconComponent className="w-5 h-5" strokeWidth={2.5} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-800 leading-none mb-1">{expense.description}</p>
                                            <p className="text-xs text-slate-500 capitalize">{category?.name} • {expDate}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-slate-800">
                                            -{expense.amount.toLocaleString('es-ES')} €
                                        </span>
                                        <Button 
                                            variant="ghost" 
                                            size="icon"
                                            onClick={() => onDelete(expense.id)}
                                            className="text-red-400 hover:text-red-600 hover:bg-red-50 h-8 w-8 rounded-full"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}