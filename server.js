const express=require("express");
const http=require("http");
const {Server}=require("socket.io");

const app=express();
const server=http.createServer(app);
const io=new Server(server);

app.use(express.static("public"));

let rooms={};

const suits=["♠","♥","♦","♣"];
const ranks=[
{name:"A",value:1},
{name:"2",value:2},
{name:"3",value:3},
{name:"4",value:4},
{name:"5",value:5},
{name:"6",value:6},
{name:"7",value:7},
{name:"8",value:8},
{name:"9",value:9},
{name:"10",value:0},
{name:"J",value:0},
{name:"Q",value:0},
{name:"K",value:0}
];

function createDeck(){
let deck=[];
for(let s of suits){
for(let r of ranks){
deck.push({name:r.name+s,value:r.value});
}}
return deck;
}

function shuffle(deck){
for(let i=deck.length-1;i>0;i--){
let j=Math.floor(Math.random()*(i+1));
[deck[i],deck[j]]=[deck[j],deck[i]];
}
}

function score(cards){
return cards.reduce((a,c)=>a+c.value,0)%10;
}

io.on("connection",(socket)=>{

socket.on("joinRoom",(data)=>{

const {roomCode,password,name,avatar}=data;

if(!rooms[roomCode]){
rooms[roomCode]={password,players:[]};
}

if(rooms[roomCode].password!==password){
socket.emit("error","Sai mật khẩu");
return;
}

socket.join(roomCode);

rooms[roomCode].players.push({
id:socket.id,
name,
avatar,
cards:[],
score:0
});

io.to(roomCode).emit("updatePlayers",rooms[roomCode].players);

});

socket.on("deal",(roomCode)=>{

let room=rooms[roomCode];
if(!room)return;

let deck=createDeck();
shuffle(deck);

room.players.forEach(p=>{
p.cards=[deck.pop(),deck.pop(),deck.pop()];
p.score=score(p.cards);
});

let max=Math.max(...room.players.map(p=>p.score));

room.players.forEach(p=>{
p.winner=p.score===max;
});

io.to(roomCode).emit("updatePlayers",room.players);

});

});

server.listen(3000,()=>{
console.log("Server chạy port 3000");
});
