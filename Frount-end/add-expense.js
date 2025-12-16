document.getElementById('expenseForm').addEventListener('submit', function(event) {
    event.preventDefault();

    var expenseName = document.getElementById('expenseName').value;
    var amount = document.getElementById('amount').value;
    var date = document.getElementById('date').value;
    var description = document.getElementById('description').value;
    
    console.log("Expense Name: " + expenseName);
    console.log("Amount: " + amount);
    console.log("Date: " + date);
    console.log("Description: " + description);
    
    var expenseData = {
        expenseName: expenseName,
        amount: amount,
        date: date,
        description: description
    };
    
    var jsonData = JSON.stringify(expenseData);
    
    fetch('http://localhost:8080/expense/add', {
        method: 'POST',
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
        
        if (message === "Expense Added Successfully") {
            // Clear the form
            document.getElementById('expenseForm').reset();
        }
    })
    .catch(function(error) {
        console.log('Error happened:', error);
        alert('Something went wrong!');
    });
});