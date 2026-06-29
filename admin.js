
if(!localStorage.getItem("adminUser")){

localStorage.setItem("adminUser","swalih");

localStorage.setItem("adminPass","852123");

}

function login(){

const u=document
.getElementById("username")
.value;

const p=document
.getElementById("password")
.value;

const user=
localStorage.getItem("adminUser");

const pass=
localStorage.getItem("adminPass");

if(u===user && p===pass){

sessionStorage.setItem(
"loggedIn",
"yes"
);

location.href="admin.html";

}else{

document
.getElementById("msg")
.innerHTML="Invalid Login";

}

}

if(location.pathname.includes("admin.html")){

if(
sessionStorage.getItem("loggedIn")!="yes"
){

location.href="login.html";

}

}
let menu=
JSON.parse(localStorage.getItem("menu"))||[];

const adminMenu=
document.getElementById("adminMenu");

if(adminMenu){

renderAdminMenu();

}
function renderAdminMenu(){

adminMenu.innerHTML="";

menu.forEach(item=>{

adminMenu.innerHTML+=`

<div class="card">

<b>${item.name}</b>

<br>

₹${item.price}

<br><br>

<button
onclick="editItem(${item.id})">

Edit

</button>

<button
onclick="deleteItem(${item.id})">

Delete

</button>

</div>

`;

});

}


function addItem(){

const name=
document
.getElementById("itemName")
.value;

const price=
Number(
document
.getElementById("itemPrice")
.value
);

if(name=="" || price<=0){

alert("Enter item");

return;

}

menu.push({

id:Date.now(),

name:name,

price:price,

qty:0

});

localStorage.setItem(
"menu",
JSON.stringify(menu)
);

renderAdminMenu();

document
.getElementById("itemName")
.value="";

document
.getElementById("itemPrice")
.value="";

}
window.addEventListener("DOMContentLoaded", () => {

    document.getElementById("newUsername").value =
        localStorage.getItem("adminUser") || "admin";

});

function saveAdminSettings() {

    const username = document.getElementById("newUsername").value.trim();

    const currentPassword = document.getElementById("currentPassword").value;

    const newPassword = document.getElementById("newPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const savedPassword = localStorage.getItem("adminPass") || "1234";

    if (currentPassword !== savedPassword) {
        alert("Current password is incorrect.");
        return;
    }

    if (newPassword !== confirmPassword) {
        alert("New passwords do not match.");
        return;
    }

    if (username === "") {
        alert("Username cannot be empty.");
        return;
    }

    if (newPassword.length < 4) {
        alert("Password must be at least 4 characters.");
        return;
    }

    localStorage.setItem("adminUser", username);
    localStorage.setItem("adminPass", newPassword);

    alert("Settings updated successfully!");

    document.getElementById("currentPassword").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmPassword").value = "";

}
function deleteItem(id){

if(!confirm("Delete?"))
return;

menu=
menu.filter(
i=>i.id!=id
);

localStorage.setItem(
"menu",
JSON.stringify(menu)
);

renderAdminMenu();

}


function editItem(id){

const item=
menu.find(
i=>i.id==id
);

const newPrice=
prompt(
"New Price",
item.price
);

if(newPrice==null)
return;

item.price=
Number(newPrice);

localStorage.setItem(
"menu",
JSON.stringify(menu)
);

renderAdminMenu();

}


function logout(){

sessionStorage.clear();

location.href="login.html";

}