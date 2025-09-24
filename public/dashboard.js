
const navbar = document.getElementsByClassName("navbar")[0];
const profile = document.getElementsByClassName("profile")[0];
const mainDiv = document.getElementsByClassName("mainDiv")[0];
const imageDiv = document.getElementsByClassName("imageDiv")[0];
const image = document.getElementById("image");
const profileContainer = document.getElementsByClassName("container")[0];
const homeLink = document.getElementById("homeLink");
const bookingForm = document.getElementById("bookingForm");
const seatInput = document.getElementById("seatInput");
const findLink = document.getElementById("findLink");
const postLink  = document.getElementById("postLink");
const notiLink = document.getElementById("noti");
const publishDiv = document.getElementsByClassName("publishDiv")[0]; 
const myRides = document.getElementById("myRides");
const myBookings = document.getElementById("myBookings");
const allRidesDiv = document.querySelector(".allRidesDiv");
const bookingForm2 = document.getElementById("bookingForm2");
const seatInput2 = document.getElementById("seatInput2");
const allRidesList = document.getElementById("allRidesList");
const myBookingsDiv = document.getElementsByClassName("myBookingsDiv")[0];
const myallRides  = document.getElementById("myallRides");
const welcomeBox = document.getElementsByClassName("welcome-box")[0];
const welcomeImage = document.getElementsByClassName("welcome-img")[0];
const findResult = document.getElementById("findResults");
const logout = document.getElementsByClassName("card logout")[0];
 

profile.addEventListener("click", ()=>{
 
    mainDiv.style.display = "none";
    imageDiv.style.display = "none"
    profileContainer.style.display = "block"
    homeLink.style.border = "none"
    profile.style.borderBottom = "4px solid green"
    publishDiv.style.display = "none";
    postLink.style.border = "none"
    homeLink.style.color = "black"
    findLink.style.borderBottom = "none";
    findLink.style.color= "black"
    postLink.style.color = "black"
    allRidesDiv.style.display = "none"
})

homeLink.addEventListener("click",()=>{
    profileContainer.style.display = "none";
    mainDiv.style.display = "block";
     imageDiv.style.display = "block"
    homeLink.style.borderBottom = "4px solid green"
    profile.style.border = "none"
    publishDiv.style.display = "none";
    allRidesDiv.style.display = "none"
    findLink.style.borderBottom = "none"
    findLink.style.color = "black";
    homeLink.style.color = "green"
    postLink.style.color = "black"
    postLink.style.borderBottom = "none"
    findLink.style.borderBottom  ="none";
    findLink.style.color  ="black"
 
})

postLink?.addEventListener("click", () => {
  postLink.style.color = "green"
  mainDiv.style.display = "none";
  publishDiv.style.display = "block";
  homeLink.style.border = "none";
  postLink.style.borderBottom = "4px solid green";
  imageDiv.style.display = "none"
  profileContainer.style.display="none"
  profile.style.border = "none"
  allRidesDiv.style.display = "none"
  homeLink.style.color = "black"
  findLink.style.borderBottom = "none";
  findLink.style.color= "black"

});





const darkModeToggle = document.getElementById("darkModeToggle");
navbar.style.color = "white"
darkModeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    darkModeToggle.textContent = "☀️";
  } else {
    darkModeToggle.textContent = "🌙";
  }
});

document.addEventListener("DOMContentLoaded",async function () {
 try{

  const res = await fetch("/user/name",{
  method: "GET",
  credentials: "include" 
});
  const data = await res.json();
 
  if(res.ok){
    const profileName = document.getElementById("profile-name");
    profileName.textContent = data.name;
    const cardName = document.getElementById("cardName");
    cardName.textContent = data.name;
    const cardEmail = document.getElementById("cardEmail");
    cardEmail.textContent = data.email;
  }
  else{
    alert("data.message : ", data);
  }
}
catch{
alert("Something Went Wrong ")
return
}
});




document.getElementById("quickFindBtn")?.addEventListener("click", () => {
  findLink.click(); 
});
document.getElementById("quickPostBtn")?.addEventListener("click", () => {
  postLink.click();
});




const publishBtn = document.getElementById("publishBtn");
publishBtn?.addEventListener("click", async (e) => {
  e.preventDefault();

  const from = document.getElementById("fromPublish").value;
  const to = document.getElementById("toPublish").value;
  const date = document.getElementById("datePublish").value;
  const seats = document.getElementById("seats").value;
  const price = document.getElementById("price").value;
  const form = document.getElementById("publishForm");

  const alphaRegex = /^[A-Za-z ]+$/;
  if(!alphaRegex.test(from)){
    form.reset();
    return alert("From location can only contain alphabets!");
  }
  if(!alphaRegex.test(to)){
    form.reset();
    return alert("To location can only contain alphabets!");
  }

  if(!from || !to || !date || !seats || !price){
    return alert("Please fill all fields");
  }

  const res = await fetch("/rides/publish", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, date, seats, price })
  });
  
  const data = await res.json();
 
  form.reset();  
   if (res.ok) {
    alert("Ride Published!");
 
   } else {
    alert(data.message || "Error publishing ride");
  }
});




function showLoader() {
  document.getElementById("loader").style.display = "block";
}
function hideLoader() {
  document.getElementById("loader").style.display = "none";
}



const findBtn = document.getElementById("FindRideBtn");
const findResults = document.getElementById("findResults");
const findRidesList = document.getElementById("findRidesList");
findBtn?.addEventListener("click", async (e) => {
  e.preventDefault();

  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const date = document.getElementById("date").value;

  if(!from || !to || !date){
    return alert("Please enter From, To and Date");
  }

  const alphaRegex = /^[A-Za-z ]+$/;
  if(!alphaRegex.test(from)){
    return alert("From location can only contain alphabets!");
  }
  if(!alphaRegex.test(to)){
    return alert("To location can only contain alphabets!");
  }

  
  imageDiv.style.border = "none"
  imageDiv.style.boxShadow = "none";
  welcomeBox.style.display = "none";
  welcomeImage.style.display = "none";
  findResult.style.display = "block";
 

showLoader();
  const res = await fetch("/rides/find", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, date })
  });
  hideLoader()

  const data = await res.json();  
  findRidesList.innerHTML = "";
  document.querySelector("form").reset();

  if (res.ok && data.length > 0) {
  findResults.style.display = "block"; 

  let filteredData = applyFilters(data);

  renderRides(filteredData, findRidesList);

  document.querySelectorAll("#sortPrice, #sortDate, #filterSeats").forEach(el => {
    el.addEventListener("change", () => {
      let filtered = applyFilters(data);
      renderRides(filtered, findRidesList);
    });
  });
}
else {
    findResults.style.display = "block";
    findRidesList.innerHTML = `
      <div class="empty-state">
        <img src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png" alt="No Rides Found">
        <p>No rides found for your search. Try different route!</p>
      </div>
    `;
  }
 
  findRidesList.addEventListener("click", async (e) => {
  if (e.target && e.target.classList.contains("bookBtn")) {
    const rideId = e.target.dataset.id;
    bookingForm.style.display = "block";
 
  document.getElementById("seatForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const seats = seatInput.value;

  if (!seats || seats <= 0) {
    return alert("Please enter valid seats!");
  }
 
  const res = await fetch(`/rides/book/${rideId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ seats })
  });

  const data = await res.json();
  if (res.ok) {
    alert("Booking Confirmed!");
    bookingForm.style.display = "none";
  } else {
    alert(data.message || "Error booking ride");
  }
});
document.getElementById("closeForm").addEventListener("click",()=>{
  console.log("vvvvvvvvvvvvvvvvvvvvvv");
  bookingForm.style.display = "none";

})
}
});
});







function renderRides(rides, container) {
  container.innerHTML = "";
  if (rides.length === 0) {
    findRidesList.innerHTML = `
      <div class="empty-state">
        <img src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png" alt="No Rides Found">
        <p>No rides found for your search. Try different route!</p>
      </div>
    `;
  }
  rides.forEach(ride => {
    const card = document.createElement("div");
    card.classList.add("ride-card");
    card.innerHTML = `
      <h3><strong>Driver:</strong> ${ride.owner}</h3>
      <h3>${ride.from} ➝ ${ride.to}</h3>
      <p><b>Date:</b> ${ride.date}</p>
      <p><b>Seats:</b> ${ride.seats}</p>
      <p><b>Price:</b> ₹${ride.price}</p>
      <button class="bookBtn" data-id="${ride._id}">Book</button>
    `;
    container.appendChild(card);
  });
}





function applyFilters(rides) {
  let filtered = [...rides];
  const sortPrice = document.getElementById("sortPrice").value;
  const sortDate = document.getElementById("sortDate").value;
  const minSeats = document.getElementById("filterSeats").value;

  if (minSeats) {
    filtered = filtered.filter(r => r.seats >= parseInt(minSeats));
  }

  if (sortPrice === "low") filtered.sort((a,b) => a.price - b.price);
  if (sortPrice === "high") filtered.sort((a,b) => b.price - a.price);

  if (sortDate === "asc") filtered.sort((a,b) => new Date(a.date) - new Date(b.date));
  if (sortDate === "desc") filtered.sort((a,b) => new Date(b.date) - new Date(a.date));

  return filtered;
}




findLink?.addEventListener("click", async (e) => {
  profile.style.borderBottom = "none"
  postLink.style.borderBottom = "none";
  postLink.style.color = "black"
  homeLink.style.color = "black";
  homeLink.style.borderBottom = "none"
  findLink.style.color = "green"
  findLink.style.borderBottom = "4px solid green"
  mainDiv.style.display = "none";
  publishDiv.style.display = "none";
  profileContainer.style.display = "none";
  allRidesDiv.style.display = "block";
  imageDiv.style.display = "none";

  const res = await fetch("/rides/all");
  const data = await res.json();

  allRidesList.innerHTML = ""; 
  if (res.ok && data.length > 0) {
    data.forEach(ride => {
      const card = document.createElement("div");
      card.classList.add("ride-card");
      card.innerHTML = `
        <h3><strong>Driver:</strong> ${ride.owner}</h3>
        <h3>${ride.from} ➝ ${ride.to}</h3>
        <p><b>Date:</b> ${ride.date}</p>
        <p><b>Seats:</b> ${ride.seats}</p>
        <p><b>Price:</b> ₹${ride.price}</p>
        <button class="bookBtn" data-id="${ride._id}" >Book</button>
      `;
      allRidesList.appendChild(card);
    });
  } else {
    allRidesList.innerHTML = "<p>No rides available</p>";
  }


allRidesList.addEventListener("click", async (e) => {
  if (e.target && e.target.classList.contains("bookBtn")) {
 
    const rideId = e.target.dataset.id;
  navbar.classList.add("blur");
  allRidesList.classList.add("blur");
  bookingForm2.style.display = "block";
 
  document.getElementById("seatForm2").addEventListener("submit", async (e) => {
  e.preventDefault();
  const seats = seatInput2.value;

  if (!seats || seats <= 0) {
    return alert("Please enter valid seats!");
  }
 
  const res = await fetch(`/rides/book/${rideId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ seats })
  });

  const data = await res.json();
  if (res.ok) {
    alert("Booking Confirmed!");
    bookingForm2.style.display = "none";
  } else {
    alert(data.message || "Error booking ride");
  }
});
document.getElementById("closeForm2").addEventListener("click",()=>{
  bookingForm2.style.display = "none";
  navbar.classList.remove("blur");
  allRidesList.classList.remove("blur");

})

  }
});
});

 



myRides.addEventListener("click",async (req,res)=>{
  myBookings.style.backgroundColor = "white"
  myRides.style.backgroundColor = "lightgreen"
  myallRides.style.display = "block"
  myBookingsDiv.style.display = "none"

    const response = await fetch("/rides/myRides");
    const data = await response.json();
     myallRides.innerHTML = "";
    if (response.ok && data.length > 0) {
         data.forEach(ride => {
            const card = document.createElement("div");
            card.classList.add("ride-card");
            card.innerHTML = `
            <h3>${ride.from} ➝ ${ride.to}</h3>
            <p><b>Date:</b> ${ride.date}</p>
            <p><b>Seats:</b> ${ride.seats}</p>
            <p><b>Price:</b> ₹${ride.price}</p>
            <div class = "ride-card-footer"> 
            <button class="editBtn" data-id="${ride._id}">Edit</button>
            <button class="deleteBtn" data-id="${ride._id}">Delete</button></div>
            `;
            myallRides.appendChild(card);
})}
else {
    myallRides.innerHTML = `
      <div class="empty-state">
        <img src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png" alt="No Rides">
        <p>No rides published yet. Try posting a ride!</p>
      </div>
    `;}

}) 
document.addEventListener("click", async (e) => {
   if (e.target && e.target.classList.contains("deleteBtn")) {
    const rideId = e.target.dataset.id;
    if (!confirm("Are you sure you want to delete this ride?")) return;

    const res = await fetch(`/rides/delete/${rideId}`, {
      method: "DELETE"
    });

    const data = await res.json();
    if (res.ok) {
      alert("Ride deleted successfully!");
      e.target.closest(".ride-card").remove(); 
    } else {
      alert(data.message || "Error deleting ride");
    }
  }
  if (e.target && e.target.classList.contains("editBtn")) {
    const rideId = e.target.dataset.id;
    const newPrice = prompt("Enter new price:");
    const newSeats = prompt("Enter new seats (leave blank to keep same):");

    if (!newPrice && !newSeats) return alert("No changes made");

    const res = await fetch(`/rides/edit/${rideId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: newPrice, seats: newSeats })
    });

    const data = await res.json();
    if (res.ok) {
      alert("Ride updated successfully!");
      location.reload(); 
    } else {
      alert(data.message || "Error updating ride");
    }
  }
});




myBookings.addEventListener("click", async () => {
    myBookings.style.backgroundColor = "lightgreen"
    myallRides.style.display = "none"
    myBookingsDiv.style.display = "block"
    myRides.style.backgroundColor = "white"

  const res = await fetch("/rides/myBookings");
  const data = await res.json();

  myBookingsDiv.innerHTML = "";
  if (res.ok && data.length > 0) {
    data.forEach(b => {
      if (!b.rideId) return;
      const card = document.createElement("div");
      card.classList.add("ride-card");
      card.innerHTML = `
        <h3>${b.rideId.from} ➝ ${b.rideId.to}</h3>
        <p><b>Date:</b> ${b.rideId.date}</p>
        <p><b>Seats Booked:</b> ${b.seats}</p>
        <p><b>Price:</b> ₹${b.rideId.price}</p>
        <button class="cancelBtn" data-id="${b._id}">Cancel Booking</button>
      `;
      myBookingsDiv.appendChild(card);
    });
  } else {
    myBookingsDiv.innerHTML = `
      <div class="empty-state">
        <img src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png" alt="No Bookings">
        <p>No bookings found. Start booking your first ride!</p>
      </div>
    `;
  }
});

document.addEventListener("click", async (e) => {
  if (e.target && e.target.classList.contains("cancelBtn")) {
    const bookingId = e.target.dataset.id;

    if (!confirm("Are you sure you want to cancel this booking?")) return;

    const res = await fetch(`/rides/cancel/${bookingId}`, {
      method: "DELETE"
    });

    const data = await res.json();
    if (res.ok) {
      alert("Booking cancelled successfully!");
      e.target.closest(".ride-card").remove(); 
    } else {
      alert(data.message || "Error cancelling booking");
    }
  }
});





logout.addEventListener("click", async () => {
  try {
    const res = await fetch("/rides/logout", {
      method: "POST",  
      credentials: "include" 
    });

    const data = await res.json(); 
 
    if (res.ok) {
      alert(data.message); 
      window.location = "login.html";
    } else {
      alert("something went wrong");
    }
  } catch (err) {
     alert("Error logging out");
  }
});

