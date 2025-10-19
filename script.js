const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTasak(){
  if (inputBox.value === ""){
    alert("write some thing! ");
  }else{
      let lil = document.createElement("li");
      li.innerHTML =inputBox.value;
      listContainer.appendChild(li);
      let span =document.createElement("span");
      span.innerHtml="\u00d7";
      li.appendChild(span);
  }
  inputBox.value ="";
}