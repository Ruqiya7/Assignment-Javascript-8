
let playerName = prompt("Welcome apprentice! What is your name?");
let playerAge = parseInt(prompt("How old are you?")); // Convert input to number
let favElement = prompt("What is your favorite element? (fire, water, earth, air)");

// Custom greeting using template literals
alert(`Welcome ${playerName}! At ${playerAge}, you're just the right age to master the powers of ${favElement}!`);

// Track player gold
let gold = 0;

// ------------------------------
// 2. Stock Setup
// ------------------------------

// List of potion names
let potions = ['Healing Potion', 'Mana Elixir', 'Invisibility Draft', 'Fire Resistance'];

// Object holding potion details: quantity and price
let potionStock = {
  'Healing Potion': { quantity: 5, price: 10 },
  'Mana Elixir': { quantity: 3, price: 15 },
  'Invisibility Draft': { quantity: 2, price: 25 },
  'Fire Resistance': { quantity: 4, price: 20 }
};

// ------------------------------
// 3. Customer Orders
// ------------------------------

// Loop for up to 3 customers
for (let i = 0; i < 3; i++) {
  let hasCustomer = prompt("A customer is here! Take their order? (yes/no)").toLowerCase();

  if (hasCustomer === "yes") {
    // Show potion menu
    let menu = "Potion Menu:\n";
    potions.forEach(p => {
      menu += `${p} - ${potionStock[p].quantity} in stock - ${potionStock[p].price} gold\n`;
    });

    // Get customer's choice
    let choice = prompt(menu + "\nWhich potion would you like to sell?");
    let potionName = potions.find(p => p.toLowerCase() === choice.toLowerCase());

    // If valid potion
    if (potionName) {
      // Check stock
      if (potionStock[potionName].quantity > 0) {
        potionStock[potionName].quantity--; // Reduce stock
        gold += potionStock[potionName].price; // Add gold
        alert(`You sold one ${potionName}! You now have ${gold} gold.`);
      } else {
        alert(`Sorry, ${potionName} is out of stock!`);
      }
    } else {
      alert("Invalid choice. The customer leaves disappointed.");
    }
  } else {
    alert("You took a break. No sale made.");
  }
}

// ------------------------------
// 4. Brewing Potions
// ------------------------------

// Function to increase potion stock
function brewPotion(potionName, amount) {
  potionStock[potionName].quantity += amount;
  alert(`You brewed ${amount} of ${potionName}. Stock is now ${potionStock[potionName].quantity}.`);
}

// Allow brewing up to 3 times
let brewTimes = 0;
while (brewTimes < 3) {
  let brewChoice = prompt("Which potion would you like to brew?").toLowerCase();
  let brewPotionName = potions.find(p => p.toLowerCase() === brewChoice);

  if (brewPotionName) {
    let brewAmount = parseInt(prompt(`How many ${brewPotionName} would you like to brew?`));
    brewPotion(brewPotionName, brewAmount);
  } else {
    alert("That potion doesn't exist in the shop!");
  }
  brewTimes++;
}

// ------------------------------
// 5. End of Day Report
// ------------------------------

// Build stock report string
let stockReport = "End of Day Stock Report:\n";
for (let [potion, details] of Object.entries(potionStock)) {
  stockReport += `${potion}: ${details.quantity} left\n`;
}

// Final summary
alert(`${stockReport}\nYou earned ${gold} gold today!\nGreat job, ${playerName}!`);
