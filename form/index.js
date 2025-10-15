//  import _ from './node_modules/lodash';

const loginBtn = document.getElementById("loginBtn");
const signUpBtn = document.querySelector("#signUpBtn");
const login = document.querySelector(".login");
const signup = document.querySelector(".signup");
const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");
const body = document.getElementsByTagName("body")[0];

// let oldDisplay = window.getComputedStyle(login).display;
 const originalLogin = getComputedStyle(login).display;
 const originalSignup = getComputedStyle(signup).display;
 login.style.display = "none"

showLogin.addEventListener('click', ()=>{
    signup.style.display = 'none';
    login.style.display = originalLogin; 
})

showSignup.addEventListener("click" , () => {
    signup.style.display = originalSignup;
    login.style.display = 'none';
})

signUpBtn.addEventListener("click" , () => {
    
    const fullName = document.getElementById("fullName").value.trim();
    const emailId = document.getElementById("emailId").value.trim();
    const city = document.getElementById("city").value.trim();
    const password = document.getElementById("password").value.trim();



    if(!fullName || !emailId || !city || !password){
        alert("Required all feild");
        return;
    }

    const userDetails = { emailId   , password};

    localStorage.setItem("signupDetails" , JSON.stringify(userDetails));

     console.log(localStorage.getItem("signupDetails"));

    let allUsers = JSON.parse(localStorage.getItem('signupDetails')) || [];

    localStorage.setItem('users', JSON.stringify(allUsers));

    signup.style.display = "none";
    login.style.display = originalLogin;
})

loginBtn.addEventListener("click" , () => {

    const loginEmailId = document.querySelector("#loginEmailId").value.trim();
    const loginPassword = document.querySelector("#loginPassword").value.trim();
    // console.log(loginPassword);

    if(!loginEmailId || !loginPassword) {
        alert("Required All Feild")
    }

    const storedData = JSON.parse(localStorage.getItem("signupDetails"))
    const loginDetails = {loginEmailId , loginPassword};
    console.log(loginDetails);

    // console.log(JSON.stringify(loginDetails));
   
    // console.log(localStorage.getItem( "signupDetails"));

    if(storedData.emailId === loginDetails.loginEmailId && storedData.password === loginDetails.loginPassword){
        console.log("User logged in");
        login.style.display = "none";
        const LoggedIn = document.createElement("h1");
        LoggedIn.style.display = "flex"
        LoggedIn.style.justifyContent = "center";
        LoggedIn.style.alignItems = "center"
        LoggedIn.textContent = " Hurry! User Logged In";
        body.appendChild(LoggedIn);
    }else{
        login.style.display = 'none'
        const Register = document.createElement("h2");
        Register.style.display = "flex"
        Register.style.justifyContent = "center";
        Register.style.alignItems = "center"
        Register.textContent = `"You have to Register First !!"`
        body.appendChild(Register);
        
    }
})
