let cozyIdeas = [
  "Wine night",
  "Rewatch a movie we both love",
  "Jimmy picks movie",
  "Maddy picks movie",
  "Game night",
  "Craft night",
  "Cook or bake something new together",
  "Watch a new movie",
  "Takeout & chill",
  "Scary movie!",
  "Cook off",
  "Buy nerf guns & battle",
  "Try to draw each other",
  "Lego night",
  "Paint & sip"
];

let outingIdeas = [
  "Try a new restaurant",
  "Go to one of our favorite restaurants",
  "Go to the movies!",
  "Climbing date",
  "Bowling",
  "Get dressed up and go somewhere nice",
  "Thrifting",
  "Go out and pick outfits for each other",
  "Aquarium",
  "Mini golf",
  "Arcade",
  "Find a bar with a pool table",
  "Food crawl - go to different restaurants for each course and take turns picking",
  "Pottery painting studio",
  "Bring a deck of cards to a beer garden/dive bar",
  "Ice or roller skating",
  "Hike",
  "Pickleball"
];

let cozyIdeasCopy = [...cozyIdeas];
let outingIdeasCopy = [...outingIdeas];

function showCozyDate() {
  if cozyIdeasCopy.length == 0 {
    cozyIdeasCopy = cozyIdeas;
  }
  
  let randomIndex = Math.floor(Math.random() * cozyIdeasCopy.length);
  let chosenDate = cozyIdeasCopy[randomIndex];
  cozyIdeasCopy.splice(randomIndex, 1);

  document.getElementById("dateResult").textContent = chosenDate;
}

function showOutingDate() {
  if outingIdeasCopy.length == 0 {
    outingIdeasCopy = outingIdeas;
  }
  
  let randomIndex = Math.floor(Math.random() * outingIdeasCopy.length);
  let chosenDate = outingIdeasCopy[randomIndex];
  outingIdeasCopy.splice(randomIndex, 1);
  
  document.getElementById("dateResult").textContent = chosenDate;
}
