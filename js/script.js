console.log ("Hello! Wolrd!");

const wrapper = document.getElementById("wrapper");
const battle = document.getElementById("battle");
const selection = document.getElementById("selection");

battle.style.display = "none"

async function loadPoke() {
  const response = await fetch("data/pokemon.json");
  const pokemon = await response.json();

  displaySelect(pokemon[0]);
  displaySelect(pokemon[1]);
  displaySelect(pokemon[2]);
  displaySelect(pokemon[3]);

}

loadPoke();

function displaySelect(itm) {

    let state = 0

    const ele = document.createElement("div");

    const sprite = document.createElement("img");
    sprite.id = 'sprite';
    sprite.src += itm.sprite;

    const name = document.createElement("button");
    name.id = itm.name;
    name.innerHTML += itm.name;

    ele.appendChild(sprite);
    ele.appendChild(name);
    selection.appendChild(ele)

    name.addEventListener("click", ()=>{
        if (state = 1){
            console.log ("workd!");
            start.style.display = "none";
            selection.style.display = "none";
            battle.style.display = "block"
        }
    })

}


// function loadBattle(){
//     if (battle.style.display === "none") {
//         battle.style.display = "block";
//         start.style.display = "none";
//         selection.style.display = "none"
//     } else {
//         battle.style.display = "none";
//     }
