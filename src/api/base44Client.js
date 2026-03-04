// Simulamos un pequeño retraso para que parezca que carga de internet
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

class LocalEntity {
    constructor(name) {
        this.name = name;
        // Creamos una "caja" en tu navegador con este nombre
        this.storageKey = `base44_${name}`;
    }

    _getData() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    _saveData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    async list(sortParams) {
        await delay(100); 
        let data = this._getData();
        
        // Simulación básica de cómo Base44 ordenaba las cosas
        if (sortParams === 'order') {
            data.sort((a, b) => (a.order || 0) - (b.order || 0));
        } else if (sortParams === '-date') {
            data.sort((a, b) => new Date(b.date) - new Date(a.date));
        }
        return data;
    }

    async create(data) {
        await delay(100);
        const items = this._getData();
        // Le inventamos un ID único usando la fecha actual
        const newItem = { ...data, id: Date.now().toString() };
        items.push(newItem);
        this._saveData(items);
        return newItem;
    }

    async update(id, data) {
        await delay(100);
        const items = this._getData();
        const index = items.findIndex(item => item.id === id);
        if (index !== -1) {
            items[index] = { ...items[index], ...data };
            this._saveData(items);
            return items[index];
        }
        throw new Error('Item not found');
    }

    async delete(id) {
        await delay(100);
        const items = this._getData();
        const filteredItems = items.filter(item => item.id !== id);
        this._saveData(filteredItems);
        return true;
    }

    async bulkCreate(dataArray) {
        await delay(100);
        const items = this._getData();
        const newItems = dataArray.map((data, index) => ({
            ...data,
            id: (Date.now() + index).toString()
        }));
        const combined = [...items, ...newItems];
        this._saveData(combined);
        return newItems;
    }
}

// Exportamos exactamente lo que tu Home.jsx está esperando
export const base44 = {
    entities: {
        BudgetConfig: new LocalEntity('BudgetConfig'),
        BudgetCategory: new LocalEntity('BudgetCategory'),
        Expense: new LocalEntity('Expense')
    }
};