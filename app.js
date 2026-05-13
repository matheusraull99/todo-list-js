let todos=JSON.parse(localStorage.getItem("todos")||"[]"),cur="all";
const list=document.getElementById("list");
function save(){localStorage.setItem("todos",JSON.stringify(todos));}
function render(){
  const shown=todos.filter(t=>cur==="all"||(cur==="active"&&!t.done)||(cur==="done"&&t.done));
  list.innerHTML=shown.map((t,i)=>`<li class="${t.done?'done':''}">
    <input type="checkbox" ${t.done?"checked":""} onchange="toggle(${todos.indexOf(t)})">
    <span>${t.text}</span>
    <button class="del" onclick="del(${todos.indexOf(t)})">✕</button></li>`).join("");
  document.getElementById("left").textContent=todos.filter(t=>!t.done).length+" pendente(s)";
}
function add(){const v=document.getElementById("inp").value.trim();if(!v)return;todos.push({text:v,done:false});document.getElementById("inp").value="";save();render();}
function toggle(i){todos[i].done=!todos[i].done;save();render();}
function del(i){todos.splice(i,1);save();render();}
function clearDone(){todos=todos.filter(t=>!t.done);save();render();}
function filter(f){cur=f;["all","active","done"].forEach(x=>{document.getElementById("f-"+x).classList.toggle("active",x===f)});render();}
document.getElementById("inp").addEventListener("keydown",e=>e.key==="Enter"&&add());
render();
