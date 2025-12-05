const wrapper = document.querySelector(".wrapper");
const reset = document.querySelector(".reset");
const undo = document.querySelector(".undo");
const redo = document.querySelector(".redo");

const circle = [];
const circleredo = [];

let count = 0;

wrapper.addEventListener("click", ObjectCreation);

function ObjectCreation(e) {
  if (e.target.tagName === "BUTTON") return;
  const obj = {
    id: ++count,
    x: e.clientX,
    y: e.clientY,
    bgcolor: RandomColor(),
    element: null,
  };
  circle.push(obj);

  CreateCircles(obj);
  enablebuttons();
}

function CreateCircles(obj) {
  const lastObj = circle[circle.length - 1];

  const span = document.createElement("span");
  span.classList.add("circle");

  span.style.backgroundColor = lastObj.bgcolor;
  span.style.top = lastObj.y - 15 + "px";
  span.style.left = lastObj.x - 15 + "px";

  wrapper.append(span);

  obj.element = span;
}

function RandomColor() {
  let color = "0123456789ABCDEF";
  let hash = "#";
  for (let i = 0; i < 6; i++) {
    hash += color[Math.floor(Math.random() * color.length)];
  }
  return hash;
}

function enablebuttons() {
  reset.disabled = circle.length === 0;
  undo.disabled = circle.length === 0;
  redo.disabled = circleredo.length === 0;
}

reset.addEventListener("click", () => {
  circle.forEach((obj) => obj.element.remove());
  circle.length = 0;
  circleredo.length = 0;
  count = 0;
  enablebuttons();
});

redo.addEventListener("click",()=>{
    if(circleredo.length>0){
        const dot=circleredo.pop();
        circle.push(dot);
        wrapper.append(dot.element)
        enablebuttons();
    }
})

undo.addEventListener("click", () => {
  if (circle.length > 0) {
    const last = circle.pop();
    last.element.remove();
    circleredo.push(last);
    enablebuttons();
  }
});
