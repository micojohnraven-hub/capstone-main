document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // 1. UI Loading Feedback
        const originalText = loginBtn.innerText;
        loginBtn.innerText = "Authenticating...";
        loginBtn.style.opacity = "0.7";
        loginBtn.disabled = true;

        // 2. Get credentials and role
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Safety check: ensure a role is actually selected
        const roleElement = document.querySelector('input[name="role"]:checked');
    

        const selectedRole = roleElement.value;

        // 3. Simulate a small delay
        setTimeout(() => {
            // Debugging: Check console to see what value is actually being passed
            console.log("Selected Role:", selectedRole);

            if (selectedRole === 'coach') {
                window.location.href = '../Coach/coachRole.html';
            } 
            else if (selectedRole === 'player') {
                window.location.href = '../UserPlayer/player.html';
            } 
            // NOTE: Ensure these match the "value" attribute in your HTML exactly (Case Sensitive)
            else if (selectedRole === 'Employee') {
                window.location.href = '../Employee/employeeRole.html';
            } 
            else if (selectedRole === 'UserAdmin') {
                window.location.href = '../UserAdmin/Admin.html';
            } 
            else {
                alert("Invalid Role Selected");
                resetUI();
            }

        }, 1000); 

        // Helper function to reset button if redirect fails or logic continues
        function resetUI() {
            loginBtn.innerText = originalText;
            loginBtn.style.opacity = "1";
            loginBtn.disabled = false;
        }
    });
});