let total = 0;

function addExpense() {
  let item = document.getElementById('item').value;
  let amount = document.getElementById('amount').value;

  if (item === "" || amount === "") {
    alert("Please enter both item and amount");
    return;
  }

  let list = document.getElementById('list');
  let li = document.createElement('li');
  li.textContent = item + " - ₹" + amount;
  list.appendChild(li);

  total += parseFloat(amount);
  document.getElementById('total').textContent = total;

 
  document.getElementById('item').value = "";
  document.getElementById('amount').value = "";
}

function clearAll() {
  document.getElementById('list').innerHTML = "";
  total = 0;
  document.getElementById('total').textContent = total;
}