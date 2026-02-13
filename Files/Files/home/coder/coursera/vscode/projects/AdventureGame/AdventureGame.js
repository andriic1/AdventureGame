// Include readline for player input
const readline = require("readline-sync");

// Game state variables
let playerName = "";
let playerHealth = 100;
let playerGold = 40; // Starting gold
let currentLocation = "village";
let gameRunning = true;
let inventory = [];
let playerDamage = 0; // Damage dealt by player, 0 until sword is bought

//Monster defence
let monsterDefense = 5;

// Sword object representing the magical sword
const magicalSword = {
  name: "Magical Sword",
  damage: 50,
  price: 15,
};

// Potion object representing health potion
const healthPotion = {
  name: "Health Potion",
  price: 10,
  healAmount: 30,
};

console.log("=================================");
console.log("       The Dragon's Quest        ");
console.log("=================================");
console.log("\nYour quest: Defeat the dragon in the mountains!");

// Get player's name
playerName = readline.question("\nWhat is your name, brave adventurer? ");
console.log("\nWelcome, " + playerName + "!");
console.log("You start with " + playerGold + " gold.");

// Function to visit blacksmith and buy sword
function visitBlacksmith() {
  console.log("\nYou arrive at the village blacksmith.");
  console.log(
    `The blacksmith offers you a ${magicalSword.name} for ${magicalSword.price} gold.`,
  );
  console.log("This sword will help you defeat monsters and face the dragon.");

  if (inventory.includes(magicalSword.name)) {
    console.log("You already own the magical sword.");
    return;
  }

  let buy = readline
    .question("Do you want to buy the magical sword? (yes/no): ")
    .toLowerCase();
  if (buy === "yes" || buy === "y") {
    if (playerGold >= magicalSword.price) {
      playerGold -= magicalSword.price;
      inventory.push(magicalSword.name);
      playerDamage = magicalSword.damage;
      console.log(
        `\nYou bought the ${magicalSword.name}! Your damage is now ${playerDamage}.`,
      );
      console.log(`Gold remaining: ${playerGold}`);
    } else {
      console.log("\nYou don't have enough gold to buy the sword.");
    }
  } else {
    console.log("\nYou decide not to buy the sword right now.");
  }
}

// Function to visit merchant and buy health potion
function visitMerchant() {
  console.log("\nYou meet the village merchant.");
  console.log(
    `Merchant: "Need any potions? I sell health potions for ${healthPotion.price} gold each."`,
  );

  let buy = readline
    .question("Do you want to buy a health potion? (yes/no): ")
    .toLowerCase();
  if (buy === "yes" || buy === "y") {
    if (playerGold >= healthPotion.price) {
      playerGold -= healthPotion.price;
      inventory.push(healthPotion.name);
      console.log("\nYou bought a health potion!");
      console.log(`Gold remaining: ${playerGold}`);
    } else {
      console.log("\nYou don't have enough gold to buy a health potion.");
    }
  } else {
    console.log("\nYou decide not to buy a health potion right now.");
  }
}

// Function to drink a health potion
function drinkPotion() {
  if (inventory.includes(healthPotion.name)) {
    console.log("\nYou drink the health potion. It restore 30");
    playerHealth += healthPotion.healAmount;
    if (playerHealth > 50) playerHealth = 80;
    // Remove one potion from inventory
    const index = inventory.indexOf(healthPotion.name);
    if (index > -1) inventory.splice(index, 1);
    console.log(`Health restored to: ${playerHealth}`);
  } else {
    console.log("\nYou don't have any health potions to drink.");
  }
}

// Example game loop snippet to demonstrate visiting blacksmith, merchant, drinking potion, and attacking monsters
while (gameRunning) {
  console.log("\nWhere do you want to go?");
  console.log("1. Visit the blacksmith");
  console.log("2. Visit the merchant");
  console.log("3. Explore the forest (fight monsters)");
  console.log("4. Drink a health potion");
  console.log("5. Check inventory");
  console.log("6. Quit game");

  let choice = readline.question("Enter your choice (1-6): ");

  switch (choice) {
    case "1":
      visitBlacksmith();
      break;
    case "2":
      visitMerchant();
      break;
    case "3":
      if (playerDamage === 0) {
        console.log(
          "\nYou are defenseless against monsters! Buy a weapon first.",
        );
      } else {
        console.log(`\nYou fight a monster and deal ${playerDamage} damage!`);
        // Add monster fight logic here...
      }
      break;
    case "4":
      drinkPotion();
      break;
    case "5":
      console.log(
        "\nInventory: " +
          (inventory.length > 0 ? inventory.join(", ") : "Empty"),
      );

      // Monster defense (affects combat outcomes)

      break;
    case "6":
      console.log("\nThank you for playing! Goodbye.");
      gameRunning = false;
      break;
    default:
      console.log("\nInvalid choice. Please enter a number from 1 to 6.");
  }
}
