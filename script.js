
  const money = [];

   function addd() {
    const item = document.getElementById('item').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;   

    if (!item || !amount>0) return;

    money.push({ item, amount, type });

    let income = 0;
    let expense = 0;
    var listitem = '';

    for (let i of money) {
      listitem += `<li>${i.item}: R${i.amount} (${i.type})</li>`;
      if (i.type === 'income') income += i.amount;
      else expense += i.amount;
    }

    document.getElementById('money').innerHTML = listitem;
    document.getElementById('total-income').textContent = "R"+income;
    document.getElementById('total-expense').textContent ="R"+expense;
    document.getElementById('net-income').textContent = "R"+(income - expense);
    if (income-expense<500)
        document.getElementById('net-income').style.color = 'red';
    else
        document.getElementById('net-income').style.color = 'green';
    

    document.getElementById('item').value = '';
    document.getElementById('amount').value = '';
  };
