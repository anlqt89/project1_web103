const renderGifts = async () => {
  const response = await fetch("http://localhost:3001/gifts");
  const data = await response.json();
  const mainContent = document.getElementById("main-content");
  if (data) {
    data.map((gift) => {
      card = document.createElement("div");
      card.className = "card";
      topContainer = document.createElement("div");
      topContainer.className = "top-container";

      giftImage = document.createElement("img");
      giftImage.src = gift.image;
      giftImage.alt = gift.name;

      topContainer.appendChild(giftImage);

      bottomContainer = document.createElement("div");
      bottomContainer.className = "bottom-container";

      giftPrice = document.createElement("p");
      giftPrice.textContent = "$" + gift.pricePoint;

      giftName = document.createElement("h3");
      giftName.textContent = gift.name;

      bottomContainer.appendChild(giftPrice);
      bottomContainer.appendChild(giftName);

      readMore = document.createElement("a");
      readMore.textContent = "Read More >";
      readMore.href = "http://localhost:3001/gifts/" + gift.id;

      bottomContainer.appendChild(readMore);

      card.appendChild(topContainer);
      card.appendChild(bottomContainer);

      mainContent.appendChild(card);
    });
  } else {
  }
};
renderGifts();

const renderGift = async () => {
  const requestedID = parseInt(window.location.href.split("/").pop());
  const giftContent = document.getElementById("gift-content");
  const response = await fetch("http://localhost:3001/gifts");
  const data = await response.json();
  let gift;
  gift = data.find((gift) => gift.id === requestedID);
  if (gift) {
    document.getElementById("gift-image").src = gift.image;
    document.getElementById("gift-image").alt = gift.name;
    document.getElementById("name").textContent = gift.name;
    document.getElementById("submittedOn").textContent = gift.submittedOn;
    document.getElementById("pricePoint").textContent = gift.pricePoint;
    document.getElementById("audience").textContent = gift.audience;
    document.getElementById("description").textContent = gift.description;
    document.title = gift.name;
  } else {
    window.location.href = "http://localhost:3001/404";
  }
};

if (document.getElementById("gift-content")) {
  const requestedURL = window.location.href.split("/").pop();
  if (requestedURL) {
    renderGift();
  } else {
    window.location.href = "../404.html";
  }
}
