// GP CONNECT v2

// Save username
function saveUser(username){
    localStorage.setItem("username", username);
}

// Get username
function getUser(){
    return localStorage.getItem("username") || "Guest";
}

// Logout
function logout(){
    localStorage.removeItem("username");
    window.location.href="index.html";
}

// Dark Mode
function toggleDarkMode(){
    document.body.classList.toggle("dark");
    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark")
    );
}

// Load Theme
window.onload=function(){

if(localStorage.getItem("darkMode")=="true"){

document.body.classList.add("dark");

}

let user=document.getElementById("userName");

if(user){

user.innerHTML=getUser();

}
}
// ===============================
// GP CONNECT Functions
// ===============================

// Chat
function sendMessage(){

let input=document.getElementById("message");

if(!input) return;

let text=input.value.trim();

if(text==="") return;

let chat=document.getElementById("chatBox");

let msg=document.createElement("div");

msg.className="right";

msg.innerHTML=text;

chat.appendChild(msg);

chat.scrollTop=chat.scrollHeight;

input.value="";

}

// Search
function searchItems(){

let input=document.getElementById("searchInput");

if(!input) return;

let filter=input.value.toLowerCase();

let cards=document.querySelectorAll(".result");

cards.forEach(function(card){

card.style.display=
card.innerText.toLowerCase().includes(filter)
? "flex"
: "none";

});

}

// Photo Preview
function previewPhoto(event){

const file=event.target.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=function(e){

let img=document.getElementById("preview");

if(img){

img.src=e.target.result;

}

};

reader.readAsDataURL(file);

}

// GPS
function getLocation(){

if(!navigator.geolocation){

alert("GPS not supported");

return;

}

navigator.geolocation.getCurrentPosition(function(pos){

alert(
"Latitude: "+pos.coords.latitude+
"\nLongitude: "+pos.coords.longitude
);

});

}

// SOS
function sendSOS(){

alert("🚨 SOS Activated!");

if(navigator.vibrate){

navigator.vibrate([500,200,500]);

}

}

// Compass Demo
function startCompass(){

alert("Compass Started (Demo)");

}






<script>
const map = L.map('map').setView([15.3350, 74.7600], 7);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
maxZoom:19,
attribution:'© OpenStreetMap'
}
).addTo(map);

L.marker([15.3350,74.7600])
.addTo(map)
.bindPopup("GP CONNECT Demo Location")
.openPopup();

function myLocation(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(function(pos){

const lat=pos.coords.latitude;
const lng=pos.coords.longitude;

map.setView([lat,lng],16);

L.marker([lat,lng])
.addTo(map)
.bindPopup("You are here")
.openPopup();

document.getElementById("locationText").innerHTML=
"Latitude: "+lat+
"<br>Longitude: "+lng;

});

}

}
</script>