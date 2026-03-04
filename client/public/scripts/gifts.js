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

      bottomContainer = document.createElement("div");
      bottomContainer.className = "bottom-container";

      giftPrice = document.createElement("p");
      giftPrice.textContent = gift.pricePoint;

      bottomContainer.appendChild(giftPrice);

      readMore = document.createElement("a");
      readMore.textContent = "Read More >";
      readMore.href = "/gifts/" + gift.id;

      bottomContainer.appendChild(readMore);

      card.appendChild(topContainer);
      card.appendChild(bottomContainer);

      mainContent.appendChild(card);
    });
  } else {
  }
};
renderGifts();
