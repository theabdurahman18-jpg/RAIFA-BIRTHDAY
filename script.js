function checkPassword(){

var pass=document.getElementById("password").value;

if(pass=="raifa"){

document.getElementById("passwordPage").style.display="none";
document.getElementById("mainSite").style.display="block";

/* PLAY MUSIC */

var music=document.getElementById("birthdaySong");

music.volume=1;

music.play().catch(function(){
console.log("Audio blocked until interaction");
});

}

else{

alert("Wrong password");

}

}



function wish(){

document.getElementById("wishText").innerHTML="✨ Make a wish Raifa! ✨";

}



function openGift(){

document.getElementById("giftPhoto").style.display="block";

}



function celebrate(){

document.getElementById("fireworks").style.display="block";

}



/* AGE COUNTER */

var age=0;

var x=setInterval(function(){

age++;

document.getElementById("ageCounter").innerHTML="Raifa Turns "+age;

if(age==4){

clearInterval(x);

document.getElementById("ageCounter").innerHTML="🎉 Raifa is 4 Years Old 🎉";

}

},800);