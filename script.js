const packCards = document.querySelectorAll(".pack-card");
const selectedPack = document.getElementById("selectedPack");
const orderSection = document.getElementById("order");
const orderForm = document.getElementById("orderForm");
const formMessage = document.getElementById("formMessage");
const playerIdInput = document.getElementById("playerId");

packCards.forEach((card) => {
  card.addEventListener("click", () => {
    packCards.forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");
    selectedPack.textContent = card.dataset.pack;
    formMessage.textContent = "";
    orderSection.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => playerIdInput.focus({ preventScroll: true }), 450);
  });
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const pack = selectedPack.textContent;
  const playerId = playerIdInput.value.trim();
  const country = new FormData(orderForm).get("country");
  const contact = document.getElementById("contact").value.trim();

  if (pack === "Сначала выбери пакет UC") {
    formMessage.textContent = "Сначала выбери пакет UC выше.";
    document.getElementById("packs").scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (!/^\d{5,15}$/.test(playerId)) {
    formMessage.textContent = "Проверь Player ID: введи от 5 до 15 цифр.";
    playerIdInput.focus();
    return;
  }

  formMessage.textContent = "Демо-заказ подготовлен: " + pack + " · Player ID " + playerId + " · " + country + ". Реальная оплата ещё не подключена.";
  const buttonText = orderForm.querySelector(".submit-button span");
  buttonText.textContent = "ДЕМО-ЗАКАЗ ПОДГОТОВЛЕН";
  orderForm.querySelector(".submit-button").disabled = true;
  console.info("SKAR UC demo order", { pack, playerId, country, contact: contact || null });
});

const menuButton = document.querySelector(".mobile-menu");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));