const signinBtn = document.getElementById("signinBtn");
signinBtn.addEventListener("click", async()=>{
 
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    if(email==="" || password==="" ){alert("Fill all the Entries");return}

    const res = await fetch("/user/login",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body : JSON.stringify({email,password})
    })
    const data = await res.json();
    console.log("Server Response:", data.message);
     
    if(res.ok){
        window.location.href = "dashboard.html";
        alert(`${data.message}`);
    }
    else {
        alert("Invalid Email or Password");
    }
     
})

const forgotLink = document.getElementById("forgotLink");
const modal = document.getElementById("forgotModal");
const closeModal = document.getElementById("closeModal");
const forgotForm = document.getElementById("forgotForm");
const forgotEmailInput = document.getElementById("forgotEmail");
const sendLinkBtn = document.getElementById("sendLinkBtn");

forgotLink.addEventListener("click",()=>{
    modal.style.display = "block";
})

closeModal.addEventListener("click",()=>{
    modal.style.display = "none"
})

sendLinkBtn.addEventListener("click",async ()=>{
    const email = forgotEmailInput.value.trim();
 
    sendLinkBtn.disabled = true;
    sendLinkBtn.textContent = "Sending...";

    try{
        const res = await fetch("/user/forgot",{
            method : "POST",
            headers : {"Content-type" : "application/json"},
            body : JSON.stringify({email})
        });

        const data = await res.json();
        if(res.ok){
            alert(data.message || "Reset link sent — check your email");
            modal.style.display = "none";
        }
        else{
            alert(data.message || "Error sending reset link");
        }
        }
    catch (err) {
        console.error(err);
        alert("Network error");
     } 
     finally {
        sendLinkBtn.disabled = false;
        sendLinkBtn.textContent = "Send Reset Link";
  }
    
})