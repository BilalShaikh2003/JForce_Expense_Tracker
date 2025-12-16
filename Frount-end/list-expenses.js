window.onload = function() {
    loadExpenses();
};

function loadExpenses() {
    
    fetch('http://localhost:8080/expense/all', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(expenses) {
        console.log("Expenses: ", expenses);
        displayExpenses(expenses);
    })
    
}

function displayExpenses(expenses) {
    
    var expenseListDiv = document.getElementById('expenseList');
    
    // Create HTML for all expenses
    var html = '';
    
    for (var i = 0; i < expenses.length; i++) {
        var expense = expenses[i];
        
        html += '<div class="expense-card">';
        html += '<h3>' + expense.expenseName + '</h3>';
        html += '<p><strong>Amount:</strong> $' + expense.amount + '</p>';
        html += '<p><strong>Date:</strong> ' + expense.date + '</p>';
        html += '<p><strong>Description:</strong> ' + expense.description + '</p>';
        html += '<button class="Button" onclick="updateExpense(' + expense.id + ')">Update</button>';
        html += '</div>';
    }
    
    expenseListDiv.innerHTML = html;
}

function updateExpense(expenseId) {
    window.location.href = "update-expense.html?id=" + expenseId;
}