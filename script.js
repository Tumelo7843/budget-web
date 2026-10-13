(() => {
  const STORAGE_KEY = 'ledger-transactions-v1';
  const form = document.getElementById('transaction-form');
  const itemInput = document.getElementById('item');
  const amountInput = document.getElementById('amount');
  const typeInput = document.getElementById('type');
  const list = document.getElementById('money');
  const emptyState = document.getElementById('empty-state');
  const noResults = document.getElementById('no-results');
  const searchInput = document.getElementById('search');
  const count = document.getElementById('transaction-count');
  const error = document.getElementById('form-error');
  let activeFilter = 'all';
  let transactions = loadTransactions();

  function loadTransactions() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(saved) ? saved.filter(entry => entry && typeof entry.item === 'string' && Number.isFinite(Number(entry.amount)) && ['income', 'expense'].includes(entry.type)) : [];
    } catch { return []; }
  }

  function saveTransactions() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions)); }
    catch { error.textContent = 'Your browser could not save this update. Your entries are still visible for now.'; }
  }

  function formatMoney(value) {
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', minimumFractionDigits: 2 }).format(value);
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }

  function render() {
    const income = transactions.reduce((sum, entry) => sum + (entry.type === 'income' ? Number(entry.amount) : 0), 0);
    const expenses = transactions.reduce((sum, entry) => sum + (entry.type === 'expense' ? Number(entry.amount) : 0), 0);
    const balance = income - expenses;
    document.getElementById('total-income').textContent = formatMoney(income);
    document.getElementById('total-expense').textContent = formatMoney(expenses);
    document.getElementById('net-income').textContent = formatMoney(balance);
    document.getElementById('balance-note').textContent = balance < 0 ? 'You have spent more than you earned' : balance === 0 && transactions.length ? 'Income and expenses are even' : 'Your income minus expenses';
    document.getElementById('transaction-count').textContent = transactions.length;

    const query = searchInput.value.trim().toLowerCase();
    const visible = transactions.filter(entry => (activeFilter === 'all' || entry.type === activeFilter) && entry.item.toLowerCase().includes(query));
    list.replaceChildren();
    visible.forEach(entry => {
      const row = document.createElement('div');
      row.className = 'transaction-row';
      const safeName = escapeHTML(entry.item);
      const date = new Date(entry.createdAt || Date.now());
      row.innerHTML = `<span class="transaction-symbol ${entry.type}">${entry.type === 'income' ? '↙' : '↗'}</span><span class="transaction-details"><strong>${safeName}</strong><small>${entry.type === 'income' ? 'Income' : 'Expense'} · ${date.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' })}</small></span><span class="transaction-amount ${entry.type}">${entry.type === 'income' ? '+' : '−'}${formatMoney(Number(entry.amount))}</span><button class="delete-button" type="button" aria-label="Delete ${safeName}" title="Delete transaction">×</button>`;
      row.querySelector('.delete-button').addEventListener('click', () => {
        transactions = transactions.filter(transaction => transaction.id !== entry.id);
        saveTransactions();
        render();
      });
      list.append(row);
    });

    emptyState.hidden = transactions.length > 0;
    noResults.hidden = transactions.length === 0 || visible.length > 0;
    document.getElementById('clear-all').hidden = transactions.length === 0;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const item = itemInput.value.trim();
    const amount = Number(amountInput.value);
    if (!item || !Number.isFinite(amount) || amount <= 0) {
      error.textContent = 'Add a description and an amount greater than zero.';
      return;
    }
    error.textContent = '';
    transactions.unshift({ id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, item, amount: Math.round(amount * 100) / 100, type: typeInput.value, createdAt: new Date().toISOString() });
    saveTransactions();
    form.reset();
    render();
    itemInput.focus();
  });

  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(filter => filter.classList.toggle('active', filter === button));
    render();
  }));
  searchInput.addEventListener('input', render);
  document.getElementById('clear-all').addEventListener('click', () => {
    if (!transactions.length) return;
    transactions = [];
    saveTransactions();
    render();
  });

  document.getElementById('today-date').textContent = new Intl.DateTimeFormat('en-ZA', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date());
  render();
})();
