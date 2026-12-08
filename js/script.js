console.log ("Hello! Wolrd!");

const battle = document.getElementById("battle");
const selection = document.getElementById("selection");
const start = document.getElementById("start");
const end = document.getElementById("end");
const antag = document.getElementById("antag");
const protag = document.getElementById("protag")

battle.style.display = "none"
end.style.display = "none"

async function loadPoke() {
  const response = await fetch("data/pokemon.json");
  const pokemon = await response.json();

  pokemon.forEach(display)

}

loadPoke();

function display(itm) {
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
        let state = 0
        if (state = 1){
            console.log (itm.name + " selected!");
            start.style.display = "none";
            selection.style.display = "none";
            battle.style.display = "block"
            end.style.display = "block"
        }

        if (battle.style.display = "block"){
            console.log ("Working!");
            
            const ele1 = document.createElement("div");
            const ele2 = document.createElement("div");
            const ele3 = document.createElement("div");
            const hp = document.createElement("h4");
            const pokeName = document.createElement("h2");
            const sprite = document.createElement("img");
            const moves = document.createElement("button");

            ele1.id = 'proInfo';
            ele3.id = 'move';

            sprite.id = 'sprite';
            sprite.src += itm.sprite;

            hp.id = 'hp';
            hp.innerHTML += "Hp: " + itm.hp;

            pokeName.id = 'pokeName';
            pokeName.innerHTML += itm.name;

            moves.innerHTML = "placeholder";

            ele2.appendChild(sprite);
            ele1.appendChild(pokeName);
            ele1.appendChild(hp);
            ele1.appendChild(ele3);
            ele3.appendChild(moves);
            protag.appendChild(ele2);
            protag.appendChild(ele1);



            ele3.addEventListener("click", ()=>{
                console.log("move works!")
            })
        }
    })

    end.addEventListener("click",()=>{
        console.log("working end")
        location.reload()

    })
}


