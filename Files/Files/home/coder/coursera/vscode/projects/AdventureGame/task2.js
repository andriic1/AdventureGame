let choice = "burger";
switch (choice) {
  case "burger":
    console.log("Burger - $10");
    console.log("Preparation time: 15 minutes");
    console.log("Ingredients: beef patty, lettuce, tomato, cheese");
    break;
  case "pizza":
    console.log("Pizza - $12");
    console.log("Preparation time: 20 minutes");
    console.log("Ingredients: dough, tomato sauce, cheese, toppings");
    break;
  case "salad":
    console.log("Salad - $8");
    console.log("Preparation time: 10 minutes");
    console.log("Ingredients: mixed greens, tomatoes, cucumber, dressing");
    break;
  default:
    console.log("Sorry, that item is not on our menu.");
}
