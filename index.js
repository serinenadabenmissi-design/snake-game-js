const  game=document.querySelector("#game");
const ctx=game.getContext("2d");
const scoretxt=document.querySelector("#scoretxt");
const reset=document.querySelector("#reset");
const heightgame=game.height;
const widthgame=game.width;
const boardbackgroun="rgba(163, 255, 163, 0.568)";
const snakecolor="green";
const snakeborder="black";
const foodcolor="rgba(255, 0, 255, 0.541)";
const unitsize=20;
let run=false;
let xmove=unitsize;
let ymove=0;
let foodx;
let foody;
let score=0;
let snake=[
    {x:unitsize*3,y:0},
    {x:unitsize*2,y:0},
    {x:unitsize,y:0},
    {x:0,y:0}
];
window.addEventListener("keydown",changedirection);
reset.addEventListener("click",resetgame);
gamestart();

function gamestart(){
    run=true;
    scoretxt.textContent=score;
    createfood();
    drawfood();
    nexttick();
}
function nexttick() {
    if (!run) {
      gameover();
      return;
    }
  
    cleargame();
    drawfood();
    movesnake();
    drawsnake();
    checkgame();
  
    setTimeout(nexttick, 100); 
  }
  
function cleargame(){
   ctx.fillStyle=boardbackgroun;
   ctx.fillRect(0,0,widthgame,heightgame);
}
function drawsnake(){
    ctx.fillStyle=snakecolor;
    ctx.strokeStyle=snakeborder;
    snake.forEach(snakepart => {
        ctx.fillRect(snakepart.x,snakepart.y,unitsize,unitsize);
        ctx.strokeRect(snakepart.x,snakepart.y,unitsize,unitsize);
    });
}
function movesnake(){
    const head={x:snake[0].x+xmove,
                y:snake[0].y+ymove };
               
    snake.unshift(head);
    if(snake[0].x==foodx && snake[0].y==foody){
        score++;
        scoretxt.textContent=score;
        createfood();
    }else{
        snake.pop();
    }
}
function createfood(){
    function randomnum(max,min){
        const num= Math.round((Math.random()*(max-min)+min)/unitsize)*unitsize;
        return num;
        
    }
    foodx=randomnum(0,widthgame-unitsize);
    foody=randomnum(0,heightgame-unitsize);
}
function drawfood(){
    ctx.fillStyle=foodcolor;
    ctx.fillRect(foodx,foody,unitsize,unitsize);
}
function changedirection(event){
    const key=event.keyCode;
   const up=38;
   const down=40;
   const left=37;
   const right=39;
    console.log(key)
   const goingup=(ymove==-unitsize);
   const goingdown=(ymove==unitsize);
   const goingleft=(xmove==-unitsize);
   const goingright=(xmove==unitsize);
   switch(true){
    case(key==left && !goingright):
    xmove=-unitsize;
    ymove=0;
    break;
    case(key==right && !goingleft):
    xmove=unitsize;
    ymove=0;
    break;
    case(key==up && !goingdown):
    xmove=0;
    ymove=-unitsize;
    break;
    case(key==down && !goingup):
    xmove=0;
    ymove=unitsize;
    break;
   }

}
function checkgame(){
    switch(true){
        case(snake[0].x<0):
        run=false;
        break;
        case(snake[0].x>=widthgame):
        run=false;
        break;
        case(snake[0].y<0):
        run=false;
        break;
        case(snake[0].y>=heightgame):
        run=false;
        break;
    }
    for(let i=1;i<snake.length;i++){
        if(snake[i].x==snake[0].x && snake[i].y==snake[0].y){
            run=false;
            gameover();
        }
    }
}
function gameover(){
    ctx.font="50px MV Boli";
    ctx.fillStyle="black";
    ctx.textAlign="center";
    ctx.fillText("GAME OVER!",widthgame/2,heightgame/2);
    run=false;
}
function resetgame(){
 score=0;
 xmove=unitsize;
 ymove=0;
 snake=[{x:unitsize*3,y:0},
 {x:unitsize*2,y:0},
 {x:unitsize,y:0},
 {x:0,y:0}];
 gamestart()
}
