import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ExpenseForm({ open, onOpenChange, onSave, categories = [] }) {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [categoryId, setCategoryId] = useState('');
    
    // Esto hace que por defecto siempre aparezca seleccionada la fecha de hoy
    const today = new Date().toISOString().split('T')[0];
    const [date, setDate] = useState(today);

    const handleSubmit = () => {
        // Validamos que no se guarde vacío
        if (!description || !amount || !categoryId) return;
        
        onSave({
            description,
            amount: parseFloat(amount),
            category_id: categoryId,
            date: new Date(date).toISOString()
        });
        
        // Limpiamos el formulario después de guardar
        setDescription('');
        setAmount('');
        setCategoryId('');
        setDate(today);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] bg-white rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">Registrar Gasto</DialogTitle>
                </DialogHeader>

                <div className="grid gap-5 py-4">
                    {/* Descripción */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700">Descripción</label>
                        <Input 
                            placeholder="Ej: Cena con amigos" 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="border-slate-200"
                        />
                    </div>

                    {/* Monto */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700">Monto (€)</label>
                        <Input 
                            type="number"
                            placeholder="0.00" 
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="border-slate-200"
                        />
                    </div>

                    {/* Categoría (El famoso desplegable) */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700">Categoría</label>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="" disabled>Selecciona categoría</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Fecha */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-slate-700">Fecha</label>
                        <Input 
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="border-slate-200 text-slate-700"
                        />
                    </div>
                </div>

                {/* Botones */}
                <div className="flex justify-between gap-3 mt-4">
                    <Button variant="outline" className="w-full border-slate-200" onClick={() => onOpenChange(false)}>
                        Cancelar
                    </Button>
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" onClick={handleSubmit}>
                        Guardar
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}