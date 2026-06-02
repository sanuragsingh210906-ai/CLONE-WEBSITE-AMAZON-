// SEARCH BUTTON

const searchBtn =
document.getElementById("searchBtn");

searchBtn.addEventListener(
"click",
function(){

alert(
"Search feature coming soon!"
);

}
);


// ADD TO CART BUTTONS

const cartButtons =
document.querySelectorAll(
".card button"
);

cartButtons.forEach(
function(button){

button.addEventListener(
"click",
function(){

alert(
"Product Added To Cart 🛒"
);

});

});