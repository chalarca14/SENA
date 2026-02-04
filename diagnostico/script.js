
let lista = [];

function addExpense() {
    const amountInput = document.getElementById('amount');
    const amount = parseFloat(amountInput.value);

    if (!amount || amount <= 0) {
        alert('Por favor ingresa un monto válido');
        return;
    }

    lista.push(amount);
    amountInput.value = '';
    updateDisplay();
}

function calculateStats() {
    if (lista.length === 0) {
        return { average: 0, max: 0, min: 0 };
    }

    const sum = lista.reduce((total, amount) => total + amount, 0);
    const average = sum / lista.length;
    const max = Math.max(...lista);
    const min = Math.min(...lista);

    return { average, max, min };
}

function formatCurrency(amount) {
    return '$' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

function updateDisplay() {
    // Actualizar estadísticas
    const stats = calculateStats();
    document.getElementById('average').textContent = formatCurrency(stats.average);
    document.getElementById('max').textContent = formatCurrency(stats.max);
    document.getElementById('min').textContent = formatCurrency(stats.min);

    // Actualizar lista
    const listContainer = document.getElementById('expenseList');

    if (lista.length === 0) {
        listContainer.innerHTML = '<div class="empty">No hay gastos registrados</div>';
        return;
    }

    listContainer.innerHTML = '';1
    lista.forEach((amount, index) => {
        const item = document.createElement('div');
        item.className = 'expense-item';
        item.innerHTML = `
                    <span>Gasto #${index + 1}</span>
                    <span>${formatCurrency(amount)}</span>
                `;
        listContainer.appendChild(item);
    });
}

// Permitir agregar con Enter
document.getElementById('amount').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addExpense();
    }
});