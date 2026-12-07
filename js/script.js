console.log ("Hello! Wolrd!");

const wrapper = document.getElementById("wrapper");
const battle = document.getElementById("battle");
const start = document.getElementById("start");
const selection = document.getElementById("selection");

function loadBattle(){
    if (battle.style.display === "none") {
        battle.style.display = "block";
        start.style.display = "none";
        selection.style.display = "none"
    } else {
        battle.style.display = "none";
    }
}

loadBattle()

function startBattle(){
    
}

// function fetchJSONData(){
//     fetch('data/pokemon.json')
//     .then(response => response.json())
//     .then(data => console.log(data))
//     .catch(error => console.error(error));

// }

// fetchJSONData()

async function loadProducts() {
  const response = await fetch("data/pokemon.json");
  const pokemon = await response.json();

  displaySelect(pokemon[0]);
  displaySelect(pokemon[1]);
  displaySelect(pokemon[2]);
  displaySelect(pokemon[3]);

}

loadProducts();

function displaySelect(itm) {
   const ele = document.createElement("div");

   const sprite = document.createElement("img");
   sprite.id = 'sprite';
   sprite.src += itm.sprite;

   const name = document.createElement("button");
   name.id = 'name';
   name.innerHTML += itm.name;



   ele.appendChild(sprite);
   ele.appendChild(name);
   selection.appendChild(ele)
   
}