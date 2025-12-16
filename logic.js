const INITIAL_BALANCE = 150000;
const INITIAL_TRANSACTIONS = [
    { type: 'credit', category: 'transferencia_recibida', amount: 25000, detail: 'TEF Recibida - Juan Pérez', date: 'Hoy' },
    { type: 'debit', category: 'compra', amount: 8990, detail: 'Compra - Netflix', date: 'Hoy' },
    { type: 'credit', category: 'deposito', amount: 50000, detail: 'Abono CajaVecina', date: 'Ayer' },
    { type: 'debit', category: 'transferencia_enviada', amount: 12500, detail: 'TEF Enviada - María Gonzalez', date: 'Ayer' }
];

function initializeData() {
    if (!localStorage.getItem('walletBalance')) {
        localStorage.setItem('walletBalance', INITIAL_BALANCE);
    }
    if (!localStorage.getItem('walletTransactions')) {
        localStorage.setItem('walletTransactions', JSON.stringify(INITIAL_TRANSACTIONS));
    }
}

function getBalance() {
    return parseInt(localStorage.getItem('walletBalance')) || 0;
}

function formatCurrency(amount) {
    return '$ ' + amount.toLocaleString('es-CL');
}

function updateBalance(amount) {
    let current = getBalance();
    let newBalance = current + amount;
    localStorage.setItem('walletBalance', newBalance);
    return newBalance;
}

function addTransaction(type, amount, detail, category = 'varios') {
    let transactions = JSON.parse(localStorage.getItem('walletTransactions')) || [];
    transactions.unshift({
        type: type,
        category: category,
        amount: Math.abs(amount),
        detail: detail,
        date: 'Reciente'
    });
    localStorage.setItem('walletTransactions', JSON.stringify(transactions));
}

document.addEventListener('DOMContentLoaded', initializeData);

// Register Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => {
                console.log('ServiceWorker registration successful with scope: ', registration.scope);
            })
            .catch(err => {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}
