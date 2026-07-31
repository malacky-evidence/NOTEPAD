const notesContainer = document.querySelector (".notes-container");
const createBtn= document.querySelector (".btn");
console.log(createBtn, "Btn")
let notes = document.querySelector (".input-box"); 

// Load notes when page loads
function showNotes(){
  const savedNotes = localStorage.getItem("notes");
  if (savedNotes) {
    notesContainer.innerHTML = savedNotes;
  }
}
showNotes();

//Save notes function
function updatesstorge(){
  localStorage.setItem("notes", notesContainer.innerHTML);
}

//Create a note properly
createBtn.addEventListener("click", ()=>{
let inputBox = document.createElement("p");
let img = document.createElement("img")
img.className = "delete-img"

inputBox.className = "input-box";
inputBox.setAttribute("contenteditable", "true");
img.src = "images/delete.png";


notesContainer.appendChild(inputBox).appendChild(img);
updatesstorge();

});  


//Handle clicks using UPPERCASE tags
notesContainer.addEventListener("click", function(e){
  if(e.target.tagName === "IMG"){
  e.target.parentElement.remove();
  updatesstorge();
  }

  else if(e.target.tagName === "P"){
    notes =document.querySelectorAll(".input-box");
    notes.forEach(nt =>{
      nt.onkeyup = function(){
      updatesstorge();
      }
    })
  }
});


 document.addEventListener("keydown", event =>{
  if(event.key === "Enter"){
    document.execCommand("insertLineBreak");
   event.preventDefault();
   }
})


