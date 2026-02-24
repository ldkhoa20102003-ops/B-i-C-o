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
