import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { base44 } from '@/api/base44Client';

// Importamos los componentes de diseño (Shadcn)
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// Importamos las piezas visuales que creamos
import SalaryCard from '@/components/budget/SalaryCard';
import CategoryCard from '@/components/budget/CategoryCard';
import BudgetChart from '@/components/budget/BudgetChart';
import RecentExpenses from '@/components/budget/RecentExpenses';
import CategoryForm from '@/components/budget/CategoryForm';
import ExpenseForm from '@/components/budget/ExpenseForm';

export default function Home() {
  const queryClient = useQueryClient();
  const [categoryFormOpen, setCategoryFormOpen] = useState(false);
  const [expenseFormOpen, setExpenseFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // 1. Cargar datos desde nuestro "Cerebro" Local
  const { data: config } = useQuery({
    queryKey: ['config'],
    queryFn: () => base44.entities.BudgetConfig.list(),
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => base44.entities.BudgetCategory.list('order'),
  });

  const { data: expenses = [] } = useQuery({
    queryKey: ['expenses'],
    queryFn: () => base44.entities.Expense.list('-date'),
  });

  // 2. Funciones para guardar y borrar datos
  const saveSalaryMutation = useMutation({
    mutationFn: async (amount) => {
      const existing = config?.[0];
      if (existing) {
        return base44.entities.BudgetConfig.update(existing.id, {
          salary: amount,
        });
      }
      return base44.entities.BudgetConfig.create({ salary: amount });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['config'] }),
  });

  const saveCategoryMutation = useMutation({
    mutationFn: (data) => base44.entities.BudgetCategory.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      setCategoryFormOpen(false);
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: (id) => base44.entities.BudgetCategory.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categories'] }),
  });

  const saveExpenseMutation = useMutation({
    mutationFn: (data) => base44.entities.Expense.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      setExpenseFormOpen(false);
    },
  });

  const deleteExpenseMutation = useMutation({
    mutationFn: (id) => base44.entities.Expense.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  });

  const initDefaultCategories = async () => {
    const defaults = [
      { name: 'Ahorro', percentage: 30, icon: 'PiggyBank', color: '#6366f1' },
      { name: 'Ocio', percentage: 25, icon: 'Gamepad2', color: '#8b5cf6' },
      {
        name: 'Suscripciones',
        percentage: 10,
        icon: 'CreditCard',
        color: '#f97316',
      },
      { name: 'Transporte', percentage: 10, icon: 'Car', color: '#06b6d4' },
    ];
    await base44.entities.BudgetCategory.bulkCreate(defaults);
    queryClient.invalidateQueries({ queryKey: ['categories'] });
  };

  // 3. Cálculos matemáticos
  const salary = config?.[0]?.salary || 0;

  const spentByCategory = expenses.reduce((acc, exp) => {
    acc[exp.category_id] = (acc[exp.category_id] || 0) + exp.amount;
    return acc;
  }, {});

  // 4. El Diseño Visual
  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Cabecera y Botones */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Mi Presupuesto
            </h1>
            <p className="text-slate-500">
              Organiza tu dinero de forma inteligente
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setEditingCategory(null);
                setCategoryFormOpen(true);
              }}
              className="text-indigo-600 border-indigo-200 hover:bg-indigo-50 font-semibold"
            >
              <Plus className="w-4 h-4 mr-2" /> Categoría
            </Button>
            <Button
              onClick={() => setExpenseFormOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md"
            >
              <Plus className="w-4 h-4 mr-2" /> Gasto
            </Button>
          </div>
        </div>

        {/* Tarjeta de Sueldo */}
        <SalaryCard
          salary={salary}
          onSave={(amount) => saveSalaryMutation.mutate(amount)}
        />

        {/* Botón temporal por si no hay categorías creadas */}
        {categories.length === 0 && (
          <div className="text-center py-6">
            <Button
              onClick={initDefaultCategories}
              variant="outline"
              className="border-indigo-200 text-indigo-600"
            >
              Cargar categorías por defecto
            </Button>
          </div>
        )}

        {/* Contenedor Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna Izquierda: Tarjetas de Categorías */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  salary={salary}
                  spent={spentByCategory[category.id] || 0}
                  onDelete={(id) => deleteCategoryMutation.mutate(id)}
                />
              ))}
            </div>
          </div>

          {/* Columna Derecha: Gráfico y Gastos Recientes */}
          <div className="space-y-6">
            <RecentExpenses
              expenses={expenses}
              categories={categories}
              onDelete={(id) => deleteExpenseMutation.mutate(id)}
            />
            <BudgetChart categories={categories} salary={salary} />
          </div>
        </div>
      </div>

      {/* Ventanas Emergentes */}
      <CategoryForm
        open={categoryFormOpen}
        onOpenChange={setCategoryFormOpen}
        onSave={(data) => saveCategoryMutation.mutate(data)}
        initialData={editingCategory}
      />

      <ExpenseForm
        open={expenseFormOpen}
        onOpenChange={setExpenseFormOpen}
        onSave={(data) => saveExpenseMutation.mutate(data)}
        categories={categories}
      />
    </div>
  );
}
