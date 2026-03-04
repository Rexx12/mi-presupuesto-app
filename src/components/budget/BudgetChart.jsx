import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BudgetChart({ categories = [], salary = 0 }) {
    // 1. Preparamos los datos para el gráfico
    // Solo mostramos categorías que tengan un porcentaje mayor a 0
    const data = categories
        .filter(cat => cat.percentage > 0)
        .map(cat => ({
            name: cat.name,
            value: (salary * cat.percentage) / 100,
            color: cat.color
        }));

    // Si no hay datos (sueldo 0 o sin categorías), mostramos un estado vacío
    if (data.length === 0) {
        return (
            <Card className="border-slate-100 shadow-sm h-full flex flex-col items-center justify-center p-8 text-slate-400">
                <p>Configura tu sueldo y categorías</p>
                <p className="text-sm">para ver la distribución</p>
            </Card>
        );
    }

    return (
        <Card className="border-slate-100 shadow-sm h-full">
            <CardHeader className="pb-0">
                <CardTitle className="text-lg font-bold text-slate-800">Distribución Mensual</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px] pt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip 
                            formatter={(value) => [`${value.toLocaleString('es-ES')} €`, 'Presupuesto']}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Legend 
                            verticalAlign="bottom" 
                            height={36}
                            iconType="circle"
                            formatter={(value) => <span className="text-xs font-medium text-slate-600">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}