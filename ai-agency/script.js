function sendOrder(service){

let token = "8743705891:AAH39w-LbwVbwKJEttjFVP0w-xZeSdXgzAM";
let chat_id = "8339886750";

let text = "📦 Yangi Buyurtma!\n\n🛠 Xizmat: " + service;

fetch(`https://api.telegram.org/bot${token}/sendMessage`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
chat_id:chat_id,
text:text
})
});

showPopup();
}

function showPopup(){

let popup = document.getElementById("popup");

popup.style.display = "block";

setTimeout(function(){
popup.style.display = "none";
},2000);

}