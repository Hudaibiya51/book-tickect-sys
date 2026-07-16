

var firebaseConfig = {
  apiKey: "AIzaSyD0dniUvOwEw3X43VMSZdc1K7ddKqcpkd8",
  authDomain: "project-2-61b90.firebaseapp.com",
  databaseURL: "https://project-2-61b90-default-rtdb.firebaseio.com",
  projectId: "project-2-61b90",
  storageBucket: "project-2-61b90.firebasestorage.app",
  messagingSenderId: "648653408165",
  appId: "1:648653408165:web:53a464df6766a2d8554a4c"
};
// Initialize Firebase
//const app = initializeApp(firebaseConfig);

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

document.addEventListener("DOMContentLoaded", function() {
    const registerBtn = document.getElementById("register-btn");
    const loginBtn = document.getElementById("login-btn");
    
    if (registerBtn) {
        registerBtn.addEventListener("click", function() {
            const user_name= document.getElementById("user-name").value;
            const email = document.getElementById("user-email").value;
            const password = document.getElementById("user-password").value;
            localStorage.setItem("user_name",user_name);
            localStorage.setItem("email",email);

            auth.createUserWithEmailAndPassword(email, password)
                .then(userCredential => {
                    alert("Registration successful! Welcome " + userCredential.user.email);
                    window.location.href = "event_selection.html"; // Redirect to next page
                })
                .catch(error => {
                    alert(error.message);
                });
        });
    }
    
    if (loginBtn) {
        loginBtn.addEventListener("click", function() {
            const user_name= document.getElementById("user-name").value;
            const email = document.getElementById("user-email").value;
            const password = document.getElementById("user-password").value;
            localStorage.setItem("user_name",user_name);
            localStorage.setItem("email",email);
            auth.signInWithEmailAndPassword(email, password)
                .then(userCredential => {
                    alert("Login successful! Welcome back " + userCredential.user.email);
                    window.location.href = "event_selection.html"; // Redirect to next page
                })
                .catch(error => {
                    alert(error.message);
                });
        });
    }
});