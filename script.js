document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;
    var role = document.getElementById('role').value;
    var message = document.getElementById('message');

    if (username === 'admin' && password === 'admin123' && role === 'admin') {
        message.style.color = "green";
        message.textContent = 'Hello biddu Admin login successful!';
    } else if (username === 'user' && password === 'user123' && role === 'user') {
        message.style.color = "green";
        message.textContent = 'User login successful!';
    } else {
        message.style.color = "red";
        message.textContent = 'Invalid login credentials!';
    }
});