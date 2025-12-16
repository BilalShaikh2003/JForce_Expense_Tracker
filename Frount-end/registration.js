document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    var username = document.getElementById('username').value;
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;
    
    console.log("Username: " + username);
    console.log("Email: " + email);
    console.log("Password: " + password);
    
    var userData = {
        name: username,
        email: email,
        password: password
    };
    
    var jsonData = JSON.stringify(userData);
    
    fetch('http://localhost:8080/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: jsonData
    })
    .then(function(response) {
        return response.text();
    })
    .then(function(data) {
        console.log("Backend says: " + data);
        alert(data);
        
        if (data === "Registration Success") {
            window.location.href = "login.html";
        }
    })
    .catch(function(error) {
        console.log('Error:', error);
        alert('Something went wrong!');
    });
});