import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import * as LucideIcons from "lucide-react";

// Los iconos y colores exactos que tenías en tu aplicación
const ICONS = ['PiggyBank', 'Gamepad2', 'CreditCard', 'Car', 'Shirt', 'UtensilsCrossed', 'Gift', 'Smartphone', 'Music', 'Dumbbell'];
const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6'];

export default function CategoryForm({ open, onOpenChange, onSave, initialData }) {
    const [name, setName] = useState('');
    const [icon, setIcon] = useState(ICONS[0]);
    const [color, setColor] = useState(COLORS[0]);
    const [percentage, setPercentage] = useState(10);

    // Esto sirve para que, si estamos "editando" en lugar de creando, se rellenen los datos automáticamente
    useEffect(() => {
        if (initialData) {
            setName(initialData.name);
            setIcon(initialData.icon);
            setColor(initialData.color);
            setPercentage(initialData.percentage);
        } else {
            setName('');
            setIcon(ICONS[0]);
            setColor(COLORS[0]);
            setPercentage(10);
        }
    }, [initialData, open]);

    const handleSubmit = () => {
        if (!name.trim()) return; // Evitar crear categorías sin nombre
        onSave({ name, icon, color, percentage });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] bg-white rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                        {initialData ? 'Editar Categoría' : 'Nueva Categoría'}
                    </DialogTitle>
                </DialogHeader>
                
                <div className="grid gap-5 py-4">
                    {/* Campo Nombre */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700">Nombre</label>
                        <Input 
                            placeholder="Ej: Ahorro" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="border-slate-200"
                        />
                    </div>

                    {/* Selector de Icono */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700">Icono</label>
                        <div className="flex flex-wrap gap-2">
                            {ICONS.map((i) => {
                                const IconComponent = LucideIcons[i] || LucideIcons.HelpCircle;
                                return (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => setIcon(i)}
                                        className={`p-3 rounded-2xl border-2 transition-all ${
                                            icon === i 
                                            ? 'border-indigo-500 bg-indigo-50 text-indigo-500' 
                                            : 'border-transparent bg-slate-50 text-slate-400 hover:bg-slate-100'
                                        }`}
                                    >
                                        <IconComponent className="w-6 h-6" />
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Selector de Color */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700">Color</label>
                        <div className="flex flex-wrap gap-3 mt-1">
                            {COLORS.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => setColor(c)}
                                    className={`w-8 h-8 rounded-full transition-transform ${
                                        color === c ? 'scale-125 ring-2 ring-offset-2 ring-slate-400 shadow-sm' : ''
                                    }`}
                                    style={{ backgroundColor: c }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Slider de Porcentaje */}
                    <div className="flex flex-col gap-2 mt-2">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-semibold text-slate-700">Porcentaje del sueldo</label>
                            <span className="text-xl font-bold text-indigo-600">{percentage}%</span>
                        </div>
                        <input 
                            type="range" 
                            min="1" 
                            max="100" 
                            value={percentage} 
                            onChange={(e) => setPercentage(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                    </div>
                </div>

                {/* Botones */}
                <div className="flex justify-between gap-3 mt-4">
                    <Button variant="outline" className="w-full border-slate-200" onClick={() => onOpenChange(false)}>
                        Cancelar
                    </Button>
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" onClick={handleSubmit}>
                        {initialData ? 'Guardar Cambios' : 'Crear'}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}