// Get expense ID from URL
var url = window.location.href;
var expenseId = url.split('?id=')[1];

console.log("Expense ID: " + expenseId);

window.onload = function() {
    loadExpenseData();
};

function loadExpenseData() {
    fetch('http://localhost:8080/expense/get/' + expenseId, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(expense) {
        console.log("Expense data: ", expense);
        
        document.getElementById('expenseName').value = expense.expenseName;
        document.getElementById('amount').value = expense.amount;
        document.getElementById('date').value = expense.date;
        document.getElementById('description').value = expense.description;
    })
    .catch(function(error) {
        console.log('Error:', error);
        alert('Could not load expense data!');
    });
}

document.getElementById('updateExpenseForm').addEventListener('submit', function(event) {
    event.preventDefault();

    var expenseName = document.getElementById('expenseName').value;
    var amount = document.getElementById('amount').value;
    var date = document.getElementById('date').value;
    var description = document.getElementById('description').value;
    
    console.log("Updating Expense...");
    
    var expenseData = {
        id: expenseId,
        expenseName: expenseName,
        amount: amount,
        date: date,
        description: description
    };
    
    var jsonData = JSON.stringify(expenseData);
    
    fetch('http://localhost:8080/expense/update', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: jsonData
    })
    .then(function(response) {
        return response.text();
    })
    .then(function(message) {
        console.log("Backend says: " + message);
        alert(message);
        
        if (message === "Expense Updated Successfully") {
            window.location.href = "list-expenses.html";
        }
    })
    .catch(function(error) {
        console.log('Error happened:', error);
        alert('Something went wrong!');
    });
});