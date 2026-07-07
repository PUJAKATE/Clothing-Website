document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); 

    
    const name = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const mobno = document.getElementById('Mob-no').value; 
    const address = document.getElementById('Address').value; 

    const userAccount = { name, email, mobile: mobno, address };

    localStorage.setItem('userData', JSON.stringify(userAccount));

    
    showProfile(userAccount);
});

function showProfile(user) {
    document.getElementById('prof-name').innerText = user.name;
    document.getElementById('prof-email').innerText = user.email;
    document.getElementById('prof-mob').innerText = user.mobile;
    document.getElementById('prof-address').innerText = user.address;

    document.getElementById('registrationForm').style.display = 'none';
    document.getElementById('profile-card').style.display = 'block';
}


window.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('userData');
    if (savedUser) {
        showProfile(JSON.parse(savedUser));
    }
});


document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('userData');
    location.reload();
});