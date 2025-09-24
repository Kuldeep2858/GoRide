const signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click",async (e)=>{
    console.log("uuuuuuuuuu")
    e.preventDefault();
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

     if(!username || !email || !password){
        alert("Please fill all the fields");
        return 
    }

    const res = await fetch("/user/signup",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                email: email,
                password: password,
                })
    });
     const data = await res.json();  
     console.log(data,"ddddddddddddddd")
      if(res.ok){
    window.location='login.html' }
    else{
        alert("User Already Exist")
    }
})