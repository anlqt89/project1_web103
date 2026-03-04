const header = document.querySelector("header");

const headerContainer = document.createElement("div");
headerContainer.className = "header-container";

headerLeft = document.createElement("div");
headerLeft.className = "header-left";

img = document.createElement("img");
img.src = "/assets/coffeeLogo.png";

title = document.createElement("h1");
title.textContent = "Chon Coffee Shop";

headerRight = document.createElement("div");
headerRight.className = "header-right";

headerButton = document.createElement("button");
headerButton.textContent = "Home";
headerButton.addEventListener("click", function handleClick(event) {
  window.location = "http://localhost:5175/";
});

headerLeft.appendChild(img);
headerLeft.appendChild(title);

headerRight.appendChild(headerButton);

headerContainer.appendChild(headerLeft);
headerContainer.appendChild(headerRight);
header.appendChild(headerContainer);
