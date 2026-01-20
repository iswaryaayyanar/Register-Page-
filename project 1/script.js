const form = document.querySelector('#form');
const username = document.querySelector('#username');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const cpassword = document.querySelector('#cpassword');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    validateinputs();
});

function validateinputs(){
    console.log("validateinput is running...");
    const uval = username.value.trim();
    const evalue = email.value.trim();
    const pval = password.value.trim();
    const cpval = cpassword.value.trim();
    if(uval===''){
     setError(username,"Username is required");
    }
    else setsuccess(username);

    if(evalue===''){
        setError(email,"Email is required");
    }
    else if(!validateEmail(evalue)){
        setError(email,"Fill the email correctly");
    } 
    else setsuccess(email);
    if(pval===''){
        setError(password,"Password is required");
    }
    else if(pval.length <8){
        setError(password,"Password length should be at least 8");
    }
    else setsuccess(password);

    if(cpval==''){
        setError(cpassword,"Confirm password is required");
    }
    else if(cpval!==pval){
        setError(cpassword,"Password is not match");
    }
    else setsuccess(cpassword);
    
}

function setError(element,msg){
   const grp = element.parentElement;
   const errorelement = grp.querySelector(".err");
   errorelement.innerText = msg;
   grp.classList.add('error');
   grp.classList.remove('success');
}

function setsuccess(element){
   const grp = element.parentElement;
   const errorelement = grp.querySelector(".err");
   errorelement.innerText = '';
   grp.classList.add('success');
   grp.classList.remove('error');
}

function validateEmail(email){
    const regex = /^[a-zA-Z0-9._+%\-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return regex.test(String(email).toLowerCase());
}