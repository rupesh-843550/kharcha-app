<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#4f46e5">
  <link rel="manifest" href="manifest.json">
  <title>Mera Kharcha</title>
  <style>
    body { font-family: sans-serif; margin: 0; background: #f3f4f6; }
    header { background: #4f46e5; color: #fff; padding: 16px; text-align: center; }
    header h2 { margin: 0; }
    #total { font-size: 28px; margin-top: 6px; }
    main { padding: 12px; max-width: 500px; margin: auto; }
    input, select, button { font-size: 18px; padding: 12px; width: 100%; box-sizing: border-box; margin: 6px 0; border: 1px solid #ccc; border-radius: 8px; }
    button { background: #4f46e5; color: #fff; border: none; }
    .item { background: #fff; padding: 12px; border-radius: 8px; margin: 8px 0; display: flex; justify-content: space-between; align-items: center; }
    .item small { color: #666; }
    .del { background: #ef4444; width: auto; padding: 6px 12px; margin: 0; font-size: 14px; }
  </style>
</head>
<body>
  <header>
    <h2>Mera Kharcha</h2>
    <div id="total">₹0</div>
  </header>
  <main>
    <input id="title" placeholder="Kya kharcha kiya? (jaise chai)">
    <input id="amount" type="number" placeholder="Kitne rupaye?">
    <select id="category">
      <option>Khana</option>
      <option>Travel</option>
      <option>Shopping</option>
      <option>Bill</option>
      <option>Other</option>
    </select>
    <button onclick="addExpense()">Add Karo</button>
    <div id="list"></div>
  </main>

  <script>
    let expenses = JSON.parse(localStorage.getItem('expenses') || '[]');

    function save() {
      localStorage.setItem('expenses', JSON.stringify(expenses));
    }

    function addExpense() {
      const title = document.getElementById('title').value.trim();
      const amount = parseFloat(document.getElementById('amount').value);
      const category = document.getElementById('category').value;
      if (!title || !amount) { alert('Naam aur amount dono daalo'); return; }
      expenses.unshift({ id: Date.now(), title, amount, category, date: new Date().toLocaleDateString('en-IN') });
      save();
      document.getElementById('title').value = '';
      document.getElementById('amount').value = '';
      render();
    }

    function removeExpense(id) {
      expenses = expenses.filter(e => e.id !== id);
      save();
      render();
    }

    function render() {
      const list = document.getElementById('list');
      list.innerHTML = expenses.map(e => `
        <div class="item">
          <div>
            <b>${e.title}</b> - ₹${e.amount}<br>
            <small>${e.category} | ${e.date}</small>
          </div>
          <button class="del" onclick="removeExpense(${e.id})">X</button>
        </div>`).join('');
      const total = expenses.reduce((s, e) => s + e.amount, 0);
      document.getElementById('total').textContent = '₹' + total;
    }

    render();

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
  </script>
</body>
</html>self.addEventListener('install', e => {
  e.waitUntil(caches.open('kharcha-v2').then(c => c.addAll(['./', './index.html', './manifest.json'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});