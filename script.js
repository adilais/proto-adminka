const transactions = [
    { id: 1001, client: "Алибек О.", amount: 15000, bankStatus: "SUCCESS", ticketonStatus: "SUCCESS" },
    { id: 1002, client: "Мария К.", amount: 5000, bankStatus: "SUCCESS", ticketonStatus: "SUCCESS" },
    { id: 1003, client: "Ержан Б.", amount: 25000, bankStatus: "SUCCESS", ticketonStatus: "ERROR_SYNC" }, // ПРОБЛЕМА!
    { id: 1004, client: "Дмитрий В.", amount: 5000, bankStatus: "PENDING", ticketonStatus: "WAITING" }
];

const tableBody = document.getElementById('log-table');

// Функция отрисовки таблицы
function renderTable() {
    tableBody.innerHTML = '';

    transactions.forEach(tx => {
        const row = document.createElement('tr');
        
        const bankClass = tx.bankStatus === 'SUCCESS' ? 'status-ok' : '';
        const ticketClass = tx.ticketonStatus === 'SUCCESS' ? 'status-ok' : 'status-err';

        // Если статус Ошибка - показываем кнопку "Синхронизировать"
        let actionButton = '<span style="color: #bdc3c7;">Нет действий</span>';
        
        if (tx.ticketonStatus === 'ERROR_SYNC') {
            actionButton = `<button class="sync-btn" onclick="fixTransaction(${tx.id})">🔄 Force Sync</button>`;
        } else if (tx.ticketonStatus === 'SUCCESS') {
            actionButton = `<span style="color: #27ae60;">✔️ Выписан</span>`;
        }

        row.innerHTML = `
            <td>#${tx.id}</td>
            <td>${tx.client}</td>
            <td>${tx.amount} ₸</td>
            <td class="${bankClass}">${tx.bankStatus}</td>
            <td class="${ticketClass}">${tx.ticketonStatus}</td>
            <td>${actionButton}</td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Функция "Починить транзакцию"
function fixTransaction(id) {
    const tx = transactions.find(t => t.id === id);
    
    if (tx) {
        // Имитация запроса к серверу
        const btn = document.querySelector(`button[onclick="fixTransaction(${id})"]`);
        btn.innerText = "⏳ Проверка в банке...";
        btn.disabled = true;

        setTimeout(() => {
            // "Чиним" заказ
            tx.ticketonStatus = 'SUCCESS';
            alert(`Успешно! Транзакция #${id} синхронизирована. Билет отправлен клиенту.`);
            renderTable();
        }, 1500);
    }
}

renderTable();
