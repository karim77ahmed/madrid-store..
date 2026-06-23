// JS
//  Ask the user for their type
const savedtype = sessionStorage.getItem("usertype");
if (!savedtype) {
  let usertype = prompt("please enter your type :User , Admin , مستخدم , ادمن");
  if (usertype !== null) {
    usertype = usertype.trim().toLowerCase();
    
    if (usertype === "user" || usertype === "مستخدم") {
      sessionStorage.setItem("usertype", "user");
      alert("Welcome To MADRID STORE");
    } else if (usertype === "admin" || usertype === "ادمن") {
      sessionStorage.setItem("usertype", "admin" );
      window.location.href = "Admin.html";
    } else {
      alert("Invalid type");
      location.reload();
      usertype = prompt("please enter your type :User or Admin");
    }
  }
}
// end ask the user for their type

//   Search 
function searchphone() {
  let searchValue = document.getElementById("searchphone").value.toLowerCase();
  let phonecard = document.querySelectorAll(".phone-card");

  phonecard.forEach(function (card) {
    let phone = card.querySelector("h2");
    if (!phone) return;

    let phoneName = phone.textContent.toLowerCase();
    if (phoneName.includes(searchValue)) {
      card.style.display = "block";
      card.style.width = "340px";
      card.style.margin = "auto";
    } else {
      card.style.display = "none";
    }
  });
}
// end Search

// mode
let mode = document.getElementById("mode");
let savedmode = localStorage.getItem("mode");
if (savedmode === "white") {
  document.documentElement.classList.add("white");
  mode.innerHTML = '<i class="fa-solid fa-moon"></i>';
} else {
  document.documentElement.classList.remove("white");
  mode.innerHTML = '<i class="fa-solid fa-sun"></i>';
}
mode.onclick = function () {
  document.documentElement.classList.toggle("white");
  if (document.documentElement.classList.contains("white")) {
    mode.innerHTML = '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem("mode", "white");
  } else {
    mode.innerHTML = '<i class="fa-solid fa-sun"></i>';
    localStorage.setItem("mode", "dark");
  }
}
// end mode

// confirm order
let cname =document.getElementById("name");
let phone =document.getElementById("phone");
let type =document.getElementById("type");
let address =document.getElementById("address");
function confirm(){
  if (cname.value != "" && phone.value != "" && type.value != "" && address.value != "") {
    alert("Your order has been sent successfully" + "\n" + "Your name : " + cname.value + "\n" + "Your phone number : " + phone.value + "\n" + "Your phone type : " + type.value + "\n" + "Your address : " + address.value);
    cname.value="";
    phone.value="";
    type.value="";
    address.value="";
  }
  else{
    alert("Please fill in all fields");
  }
}


// time
setInterval(() => {
        let showtime = document.getElementById("time"); 
        let time = new Date();
        let hours = String(time.getHours()).padStart(2,"0");
        let minutes = String(time.getMinutes()).padStart(2,"0");
        let seconds = String(time.getSeconds()).padStart(2,"0");
        showtime.innerHTML = `${hours}:${minutes}:${seconds}`;
      })
// end time

// end js