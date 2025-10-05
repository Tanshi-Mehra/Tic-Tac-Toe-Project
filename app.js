let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0=true;
const winPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[6,7,8],[2,4,6],[0,4,8]];
boxes.forEach((box)=>
{
    box.addEventListener("click",()=>
    {
      if(turn0)
      {
        box.innerText="0";
        turn0=false;
      }
      else{
        box.innerText="X";
        turn0=true;
      }
      box.disabled=turn0;
      checkWinner();
    });
});

const resetGame=()=>
{
    turn0=true; 
    enableBoxes();
    msgContainer.classList.add("hide");
}

const disableBoxes=()=>
{
    //after getting one winner disabling other boxes
    for (let box of boxes)
    {
        box.disabled=true;
    }
};
const enableBoxes=()=>
{
    // enbling boxes when new game is encountered
    for (let box of boxes)
    {
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner=(winner)=>
{
  msg.innerText=`Congratulation,winner is${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
}
const checkWinner=()=>
{
    for(let pattern of winPatterns)
    {
      let pos1=boxes[pattern[0]].innerText;
      let pos2=boxes[pattern[1]].innerText;
     let pos3= boxes[pattern[2]].innerText;
     if(pos1!=""&&pos2!=""&&pos3!="")
     {
        if(pos1===pos2&&pos2===pos3)
        {
            console.log("winner",pos1);
            showWinner(pos1);
        }
     }
    }
};
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);