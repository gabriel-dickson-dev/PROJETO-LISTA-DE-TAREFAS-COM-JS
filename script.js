const inputbox = document.getElementById("input-box");
const listacontainer = document.getElementById("lista-container");
function addtask(){
   if(inputbox.value === ''){
    alert("escreva uma tarefa! ");
   }
     else{
        let li = document.createElement("li");
        li.innerHTML = inputbox.value;
        listacontainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
     }
     inputbox.value = '';   
     saveData();                              
}
listacontainer.addEventListener("click", function(e){
if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked"); 
        saveData();       
    }
    else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
     saveData();       

    }
}, false);
function saveData(){
       localStorage.setItem("data", listacontainer.innerHTML);
}
function showList(){
    listacontainer.innerHTML = localStorage.getItem("data");
}
showList();