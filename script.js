
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

const spinButton = document.getElementById("spinButton");
const modal = document.getElementById("resultModal");

const resultEmoji = document.getElementById("resultEmoji");
const resultName = document.getElementById("resultName");
const resultDescription = document.getElementById("resultDescription");
const response = document.getElementById("response");

const itemList = document.getElementById("itemList");
const shoppingItems = document.getElementById("shoppingItems");
const shoppingCount = document.getElementById("shoppingCount");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const spinAgain = document.getElementById("spinAgain");

const allItems = [
  { name: "Christmas Cake", emoji: "🎂", type: "food", description: "A delicious cake for the Christmas celebrations" },
  { name: "Pilau", emoji: "🍛", type: "food", description: "A tasty plate of spiced pilau" },
  { name: "Chicken", emoji: "🍗", type: "food", description: "A special Christmas chicken feast" },
  { name: "Chapati", emoji: "🫓", type: "food", description: "Soft chapatis for the family" },
  { name: "Nyama Choma", emoji: "🥩", type: "food", description: "A proper nyama choma treat" },
  { name: "Sausages", emoji: "🌭", type: "food", description: "A tasty addition to the Christmas table" },
  { name: "Chips", emoji: "🍟", type: "food", description: "Crispy golden chips" },
  { name: "Soda", emoji: "🥤", type: "food", description: "A refreshing Christmas drink" },
  { name: "Fruit Salad", emoji: "🍓", type: "food", description: "A colourful bowl of fresh fruits" },
  { name: "Ice Cream", emoji: "🍨", type: "food", description: "A sweet and cold Christmas dessert" },
  { name: "Mandazi", emoji: "🍩", type: "food", description: "Freshly made mandazi for everyone" },
  { name: "Beef Stew", emoji: "🍲", type: "food", description: "A warm and delicious beef stew" },
  { name: "Fish", emoji: "🐟", type: "food", description: "A special fish meal" },
  { name: "Rice", emoji: "🍚", type: "food", description: "A lovely Christmas rice dish" },
  { name: "Chocolate", emoji: "🍫", type: "food", description: "A little chocolate happiness" },
  { name: "Mangoes", emoji: "🥭", type: "food", description: "Sweet juicy mangoes" },

  { name: "New Clothes", emoji: "👕", type: "gift", description: "A fresh outfit for the festive season" },
  { name: "New Shoes", emoji: "👟", type: "gift", description: "A new pair of stylish shoes" },
  { name: "Smartphone", emoji: "📱", type: "gift", description: "A shiny new phone" },
  { name: "Headphones", emoji: "🎧", type: "gift", description: "Enjoy your favourite music" },
  { name: "Wristwatch", emoji: "⌚", type: "gift", description: "A stylish watch" },
  { name: "Perfume", emoji: "🌹", type: "gift", description: "A lovely Christmas fragrance" },
  { name: "Handbag", emoji: "👜", type: "gift", description: "A beautiful handbag" },
  { name: "Football", emoji: "⚽", type: "gift", description: "A new football for some fun" },
  { name: "Laptop", emoji: "💻", type: "gift", description: "A powerful new laptop" },
  { name: "Teddy Bear", emoji: "🧸", type: "gift", description: "A cute cuddly surprise" },
  { name: "Christmas Basket", emoji: "🧺", type: "gift", description: "A basket full of lovely treats" },
  { name: "Gift Hamper", emoji: "🎁", type: "gift", description: "A special festive gift hamper" },
  { name: "Sunglasses", emoji: "🕶️", type: "gift", description: "A cool pair of sunglasses" },
  { name: "Power Bank", emoji: "🔋", type: "gift", description: "Keep your devices charged" },
  { name: "Books", emoji: "📚", type: "gift", description: "Something inspiring to read" },
  { name: "Christmas Decoration", emoji: "🎄", type: "gift", description: "Decorations to brighten your home" }
];

let currentItems = [...allItems];
let selectedItem = null;
let shoppingList = [];
let currentRotation = 0;
let spinning = false;
let audioContext = null;

const colors = [
  "#b72e3b",
  "#17633c",
  "#d49c36",
  "#853044",
  "#24734b",
  "#a96825"
];

// ==================================
// DRAW THE WHEEL
// ==================================

function drawWheel() {
  const size = canvas.width;
  const center = size / 2;
  const radius = center - 7;

  ctx.clearRect(0, 0, size, size);

  const slice = (Math.PI * 2) / currentItems.length;

  currentItems.forEach((item, index) => {
    const start = -Math.PI / 2 + index * slice;
    const end = start + slice;

    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, start, end);
    ctx.closePath();

    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();

    ctx.strokeStyle = "#f8d98c";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Emoji and label
    const middle = start + slice / 2;
    const textRadius = radius * 0.70;

    const x = center + Math.cos(middle) * textRadius;
    const y = center + Math.sin(middle) * textRadius;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(middle + Math.PI / 2);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const fontSize = currentItems.length > 20 ? 23 : 27;
    ctx.font = `${fontSize}px Arial`;

    ctx.fillText(item.emoji, 0, -13);

    ctx.font = `bold ${currentItems.length > 20 ? 12 : 15}px Arial`;
    ctx.fillStyle = "#fff9e8";

    let label = item.name;
    if (label.length > 15) {
      label = label.slice(0, 14) + "…";
    }

    ctx.fillText(label, 0, 18);

    ctx.restore();
  });

  // Outer decorative ring

  ctx.beginPath();
  ctx.arc(center, center, radius - 2, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffe7a6";
  ctx.lineWidth = 8;
  ctx.stroke();
}

// ==================================
// DISPLAY ITEM LIST
// ==================================

function displayItems() {
  itemList.innerHTML = "";

  currentItems.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";

    const emoji = document.createElement("span");
    emoji.textContent = item.emoji;

    const name = document.createElement("span");
    name.textContent = item.name;

    div.append(emoji, name);
    itemList.appendChild(div);
  });
}

// ==================================
// FILTER FOOD AND GIFTS
// ==================================

document.querySelectorAll(".category").forEach(button => {

  button.addEventListener("click", () => {

    if (spinning) return;

    document.querySelectorAll(".category").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const category = button.dataset.category;

    if (category === "all") {
      currentItems = [...allItems];
    } else {
      currentItems = allItems.filter(item => item.type === category);
    }

    currentRotation = 0;

    canvas.style.transition = "none";
    canvas.style.transform = "rotate(0deg)";

    drawWheel();
    displayItems();

  });

});

// ==================================
// SOUND EFFECT
// ==================================

function playSound(frequency = 500, duration = 0.08) {
  try {
    audioContext ||= new (
      window.AudioContext || window.webkitAudioContext
    )();

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);

  } catch (error) {
    console.log("Sound unavailable", error);
  }
}

// ==================================
// SPIN THE WHEEL
// ==================================

function spinWheel() {

  if (spinning || currentItems.length === 0) return;

  spinning = true;
  spinButton.disabled = true;
  spinButton.textContent = "🎄 SPINNING...";

  response.textContent = "";

  // Select a random item

  const winningIndex = Math.floor(
    Math.random() * currentItems.length
  );

  selectedItem = currentItems[winningIndex];

  // Calculate where the selected segment should land

  const slice = 360 / currentItems.length;

  const centerAngle = (winningIndex + 0.5) * slice;

  const targetAngle = (360 - centerAngle) % 360;

  const currentAngle = ((currentRotation % 360) + 360) % 360;

  const adjustment =
    (targetAngle - currentAngle + 360) % 360;

  currentRotation += 360 * 7 + adjustment;

  canvas.style.transition =
    "transform 6s cubic-bezier(0.12, 0.75, 0.12, 1)";

  canvas.style.transform =
    `rotate(${currentRotation}deg)`;

  // Play little spinning ticks

  let ticks = 0;

  const tickTimer = setInterval(() => {
    playSound(350 + ticks * 25, 0.04);
    ticks++;

    if (ticks >= 12) clearInterval(tickTimer);
  }, 450);

  setTimeout(() => {

    spinning = false;

    spinButton.disabled = false;
    spinButton.textContent = "🎁 SPIN AGAIN";

    showResult(selectedItem);

    playSound(700, 0.25);

  }, 6200);

}

// ==================================
// SHOW RESULT POPUP
// ==================================

function showResult(item) {

  resultEmoji.textContent = item.emoji;
  resultName.textContent = item.name;
  resultDescription.textContent = item.description;

  response.textContent = "";

  yesButton.disabled = false;
  noButton.disabled = false;

  yesButton.style.opacity = "1";
  noButton.style.opacity = "1";

  spinAgain.disabled = false;

  modal.classList.remove("hidden");

}

// ==================================
// ADD ITEM TO SHOPPING LIST
// ==================================

function updateShoppingList() {

  shoppingCount.textContent =
    `${shoppingList.length} item${shoppingList.length === 1 ? "" : "s"}`;

  shoppingItems.innerHTML = "";

  if (shoppingList.length === 0) {
    shoppingItems.textContent = "Nothing selected yet";
    return;
  }

  shoppingList.forEach(item => {

    const div = document.createElement("div");

    div.textContent = `${item.emoji} ${item.name}`;

    shoppingItems.appendChild(div);

  });

}

// ==================================
// YES BUTTON
// ==================================

yesButton.addEventListener("click", () => {

  if (!selectedItem) return;

  const alreadyAdded = shoppingList.some(
    item => item.name === selectedItem.name
  );

  if (!alreadyAdded) {
    shoppingList.push(selectedItem);
    updateShoppingList();
  }

  response.textContent = alreadyAdded
    ? "You already added this to your Christmas list!"
    : "Wonderful! Added to your Christmas shopping list! 🎁";

  yesButton.disabled = true;
  yesButton.style.opacity = ".5";

  playSound(850, 0.2);

});

// ==================================
// NO BUTTON
// ==================================

noButton.addEventListener("click", () => {

  response.textContent =
    "No problem! Let's discover another Christmas surprise!";

  noButton.disabled = true;
  noButton.style.opacity = ".5";

  playSound(300, 0.15);

});

// ==================================
// CLOSE AND SPIN AGAIN
// ==================================

document.getElementById("closeModal").addEventListener(
  "click",
  () => modal.classList.add("hidden")
);

spinAgain.addEventListener("click", () => {

  modal.classList.add("hidden");

  spinWheel();

});

spinButton.addEventListener("click", spinWheel);

// ==================================
// CLEAR SHOPPING LIST
// ==================================

document.getElementById("resetButton").addEventListener(
  "click",
  () => {

    shoppingList = [];
    updateShoppingList();

  }
);

// ==================================
// FALLING CHRISTMAS SNOW
// ==================================

const snowContainer = document.getElementById("snow");

for (let i = 0; i < 45; i++) {

  const snowflake = document.createElement("span");

  snowflake.className = "snowflake";
  snowflake.textContent = "❄";

  snowflake.style.left = Math.random() * 100 + "%";
  snowflake.style.fontSize = 8 + Math.random() * 12 + "px";
  snowflake.style.animationDuration = 5 + Math.random() * 9 + "s";
  snowflake.style.animationDelay = Math.random() * 10 + "s";

  snowContainer.appendChild(snowflake);

}

// ==================================
// INITIALIZE
// ==================================

drawWheel();
displayItems();
updateShoppingList();
