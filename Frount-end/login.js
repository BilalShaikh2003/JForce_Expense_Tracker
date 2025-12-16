document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;
    
    console.log("Email: " + email);
    console.log("Password: " + password);
    
    var userData = {
        email: email,
        password: password
    };
    
    var jsonData = JSON.stringify(userData);
    
    fetch('http://localhost:8080/login', {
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
        
        if (message === "Login Success") {
            window.location.href = "dashboard.html";
        }
    })
    
});