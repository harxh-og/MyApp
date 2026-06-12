// Global Session State
let currentUser = null;

// Authentication Function
function doLogin() {
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value.trim();
    const errDiv = document.getElementById('loginErr');

    if ((user === 'admin' && pass === 'admin123') || (user === 'staff' && pass === 'staff123')) {
        currentUser = { username: user, role: user };
        errDiv.style.display = 'none';
        
        // Setup UI base on role
        document.getElementById('currentUserLabel').innerText = `Welcome, ${user.toUpperCase()}`;
        if (user === 'admin') {
            document.getElementById('usersNavBtn').style.display = 'block';
        } else {
            document.getElementById('usersNavBtn').style.display = 'none';
        }

        // Screen Shift
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('app').style.display = 'flex';
        showPage('dashboard');
        showToast('Successfully signed in!');
    } else {
        errDiv.style.display = 'block';
    }
}

function doLogout() {
    currentUser = null;
    document.getElementById('loginUser').value = '';
    document.getElementById('loginPass').value = '';
    document.getElementById('app').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'flex';
    showToast('Signed out successfully.');
}

// Page Routing System
function showPage(pageId) {
    // Deactivate all pages and tabs
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));
    
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(b => b.classList.remove('active'));

    // Activate current choice
    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) targetPage.classList.add('active');

    // Highlight active nav button
    event.target.classList.add('active');
}

// Calculations for New Bill
function bCalc() {
    const rateA = parseFloat(document.getElementById('rA').value) || 0;
    const hoursA = parseFloat(document.getElementById('hA').value) || 0;
    
    const totalA = rateA * hoursA;
    document.getElementById('amtA').innerText = `₹${totalA.toFixed(2)}`;
}

// Toast Utility System
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.innerText = message;
    toast.style.display = 'block';
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}