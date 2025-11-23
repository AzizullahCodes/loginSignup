// signup.js

const signupForm = document.getElementById('signupForm');
if(signupForm){
    signupForm.addEventListener('submit', function(e){
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const jsondata = localStorage.getItem('users');
        const users = JSON.parse(jsondata)|| [];

        if(users.some((u)=>u.email === email)){
            alert('Email already exist , try logging in ');
            return;
        }
        else{users.push({name,email,password})
    localStorage.setItem('users',JSON.stringify(users));
alert('sign up successfull')
window.location.href = 'login.html'}

    })
}

// login 

const loginForm = document.getElementById('loginForm')
if(loginForm){
    loginForm.addEventListener('submit',function(e){
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const jsondata = localStorage.getItem('users');
        const users = JSON.parse(jsondata)|| [];

        const valiUser = users.find((user)=>user.email === email && user.password === password);
        if(valiUser){
            localStorage.setItem('LoginUser',JSON.stringify(valiUser))
            window.location.href = 'index.html'

        }
        else {
            document.getElementById('errorMsg').textContent = 'Invalid email and password'
        }
    })
    
}
// 
if(window.location.pathname.includes('index.html')){
        const loggedUser = JSON.parse(localStorage.getItem('loggedInUser'))
        if(!loggedUser){window.location.href = 'login.html'}
       
        else{document.getElementById('welcome').textContent = `welcome ${loggedUser.name} you are logged in successfully`}
        // document.getElementById('logout').addEventListener('click',()=>{
        //     localStorage.removeItem('loggedInUser')
        //     window.location.href = 'login.html'
        // })
    }