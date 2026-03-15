document.addEventListener("mousemove",function(e){

var s=document.createElement("span");

s.className="sparkle";

s.innerHTML="✨";

s.style.left=e.clientX+"px";
s.style.top=e.clientY+"px";

document.body.appendChild(s);

setTimeout(function(){

s.remove();

},1000);

});