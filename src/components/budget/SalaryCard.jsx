import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Wallet, Pencil, Check } from "lucide-react";

export default function SalaryCard({ salary, onSave }) {
    const [editing, setEditing] = useState(!salary);
    const [value, setValue] = useState(salary || '');

    useEffect(() => {
        if (salary !== undefined) {
            setValue(salary);
        }
    }, [salary]);

    const handleSave = () => {
        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {
            onSave(numValue);
            setEditing(false);
        }
    };

    return (
        <Card className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-0 shadow-xl overflow-hidden">
            <CardContent className="p-10 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-md">
                        <Wallet className="w-10 h-10 text-white" />
                    </div>
                    <div>
                        <p className="text-indigo-100 text-xs font-bold uppercase tracking-[0.2em] mb-1">
                            Tu Sueldo Mensual
                        </p>
                        {editing ? (
                            <div className="flex items-center gap-3 mt-2">
                                <Input
                                    type="number"
                                    value={value}
                                    onChange={(e) => setValue(e.target.value)}
                                    className="w-32 bg-white/10 border-white/30 text-white text-3xl font-bold h-14"
                                    autoFocus
                                />
                                <span className="text-3xl font-bold opacity-80">€</span>
                                <Button 
                                    size="icon" 
                                    variant="ghost" 
                                    onClick={handleSave}
                                    className="hover:bg-white/20 h-12 w-12"
                                    style={{ color: 'white' }} // Fuerza el blanco total
                                >
                                    <Check className="w-8 h-8" />
                                </Button>
                            </div>
                        ) : (
                            <p className="text-5xl font-black mt-1">
                                {Number(salary || 0).toLocaleString('es-ES')} <span className="text-3xl font-light opacity-70">€</span>
                            </p>
                        )}
                    </div>
                </div>
                
                {!editing && (
                    <Button 
                        size="icon" 
                        variant="ghost" 
                        onClick={() => setEditing(true)}
                        className="hover:bg-white/20 h-12 w-12"
                        style={{ color: 'white' }} // Fuerza el blanco total
                    >
                        <Pencil className="w-6 h-6" />
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}