let btn = document.querySelector("button");
let inp = document.querySelector("input");
let ol = document.querySelector("ol");
let inp2=document.querySelectorAll("#as")
let span2=document.querySelectorAll("#gh");
for(let i=0;i<inp2.length;i++){
inp2[i].addEventListener("change",function(){
      span2[i].classList.toggle("finish");
  
})
}
btn.addEventListener("click", function () 
{

    if (inp.value.trim() == "")
       {
        alert("enter something!!")
        return;
       }
    let l = document.createElement("li");
    l.classList.add("list");
    let checkbox=document.createElement("input");
    checkbox.type="checkbox";
    let span=document.createElement("span");
    checkbox.addEventListener("change",function(){
         span.classList.toggle("finish");
    })
    let btd = document.createElement("button");
    btd.classList.add("delete");
     l.append(checkbox);
   span.innerText=inp.value;
   l.append(span);
    btd.innerText = "Delete";
    l.append(btd);
    ol.append(l)
    inp.value = "";
      });
ol.addEventListener("click",function(event){
  if(event.target.nodeName=="BUTTON"){
    let a=event.target.parentElement;
    a.remove();
  }
})
