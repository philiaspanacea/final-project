console.log ("Hello! Wolrd!");

const battle = document.getElementById("battle");
const selection = document.getElementById("selection");
const start = document.getElementById("start");
const end = document.getElementById("end");
const antag = document.getElementById("antag");
const protag = document.getElementById("protag");

battle.style.display = "none";
end.style.display = "none";

let wins = Number(localStorage.getItem("wins")) || 0;
let allPokemon = [];
console.log("Wins: " + wins);

function addWin() {
    wins += 1;
    localStorage.setItem("wins", wins);
    console.log("Win recorded! Total wins: " + wins);
}

function pickEnemy(selectedPoke) {
    if (allPokemon.length <= 1) {
        return selectedPoke;
    }
    const choices = allPokemon.filter((p) => p.name !== selectedPoke.name);
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

async function loadPoke() {
    const response = await fetch("data/pokemon.json");
    const pokemon = await response.json();
    allPokemon = pokemon;

    pokemon.forEach(display);
}

loadPoke();

function display(itm) {
    const ele = document.createElement("div");

    const sprite = document.createElement("img");
    sprite.id = "sprite";
    sprite.src += itm.sprite;

    const name = document.createElement("button");
    name.id = itm.name;
    name.innerHTML += itm.name;

    ele.appendChild(sprite);
    ele.appendChild(name);
    selection.appendChild(ele);

    name.addEventListener("click", ()=>{
        console.log (itm.name + " selected!");
        start.style.display = "none";
        selection.style.display = "none";
        battle.style.display = "block";
        end.style.display = "block";

        if (battle.style.display === "block"){
            console.log ("Working!");

            const enemyPoke = pickEnemy(itm);
            console.log ("Enemy is " + enemyPoke.name + "!");

            let proHp = Number(itm.hp) || 100;
            let antagHp = Number(enemyPoke.hp) || 100;
            const attackDmg = 20;
            const enemyDmg = 15;

            const ele1 = document.createElement("div");
            const ele2 = document.createElement("div");
            const ele3 = document.createElement("div");
            const hp = document.createElement("h4");
            const pokeName = document.createElement("h2");
            const sprite = document.createElement("img");
            const moves = document.createElement("button");

            const antagHpEl = document.createElement("h4");
            const antagNameEl = document.createElement("h2");
            const antagBox = document.createElement("div");
            const antagSpriteBox = document.createElement("div");
            const antagSprite = document.createElement("img");

            ele1.id = "proInfo";
            ele3.id = "move";

            sprite.id = "sprite";
            sprite.src += itm.sprite;

            hp.id = "hp";
            hp.innerHTML = "Hp: " + proHp;

            pokeName.id = "pokeName";
            pokeName.innerHTML += itm.name;

            moves.innerHTML = "placeholder";

            antagHpEl.id = "antagHp";
            antagHpEl.innerHTML = "Hp: " + antagHp;

            antagNameEl.id = "antagName";
            antagNameEl.innerHTML += enemyPoke.name;

            antagBox.id = "antInfo";
            antagSprite.id = "sprite";
            antagSprite.src += enemyPoke.sprite;

            
            antagSpriteBox.appendChild(antagSprite);
            antag.appendChild(antagSpriteBox);
            antag.appendChild(antagBox);
            antagBox.appendChild(antagNameEl);
            antagBox.appendChild(antagHpEl);

            ele2.appendChild(sprite);
            ele1.appendChild(pokeName);
            ele1.appendChild(hp);
            ele1.appendChild(ele3);
            ele3.appendChild(moves);
            protag.appendChild(ele2);
            protag.appendChild(ele1);

            moves.addEventListener("click", ()=>{
                console.log("move works!");

                if (antagHp <= 0 || proHp <= 0) {
                    console.log("Battle is already over!");
                    return;
                }

                antagHp -= attackDmg;
                if (antagHp < 0) {
                    antagHp = 0;
                }
                antagHpEl.innerHTML = "Hp: " + antagHp;
                console.log("Dealt " + attackDmg + " damage to " + enemyPoke.name + "! Enemy HP: " + antagHp);

                if (antagHp === 0) {
                    addWin();
                    moves.disabled = true;
                    moves.innerHTML = "Victory!";
                    return;
                }

                proHp -= enemyDmg;
                if (proHp < 0) {
                    proHp = 0;
                }
                hp.innerHTML = "Hp: " + proHp;
                console.log(enemyPoke.name + " dealt " + enemyDmg + " damage! Your HP: " + proHp);

                if (proHp === 0) {
                    moves.disabled = true;
                    moves.innerHTML = "Defeated!";
                    console.log("You lost the battle!");
                }
            });
        }
    });

    end.addEventListener("click",()=>{
        console.log("working end");
        location.reload();
    });
}