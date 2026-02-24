function getCardValue(card) {

    let value = card.slice(0, -1);

    if (value === "A") return 1;
    if (["J","Q","K"].includes(value)) return 10;

    return parseInt(value);
}

function getCardRank(card) {

    let value = card.slice(0, -1);

    if (value === "A") return 1;
    if (value === "J") return 11;
    if (value === "Q") return 12;
    if (value === "K") return 13;

    return parseInt(value);
}

function calculateScore(cards) {

    let total = 0;

    cards.forEach(card => {
        total += getCardValue(card);
    });

    return total % 10;
}
const socket=io();
let roomCode="";

function join(){

const name=document.getElementById("name").value;
roomCode=document.getElementById("room").value;
const password=document.getElementById("pass").value;
const avatar=document.getElementById("avatar").value;

socket.emit("joinRoom",{name,roomCode,password,avatar});
}

socket.on("updatePlayers",(players)=>{

let html="";

players.forEach(p=>{

html+=`
<div style="border:1px solid gold;margin:10px;padding:10px;">
${p.avatar} ${p.name}
<br>
${p.cards.map(c=>c.name).join(" ")}
<br>
Điểm: ${p.score}
${p.winner?" 🏆":""}
</div>
`;

});

document.getElementById("players").innerHTML=html;

});

function deal(){
socket.emit("deal",roomCode);
}
