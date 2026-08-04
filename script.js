const operator = [

{
nama:"BOSS",
wo:65,
foto:"assets/avatar/img/BOSS.jpg"
},

{
nama:"COOL",
wo:45,
foto:"assets/avatar/img/COOL.jpg"
},

{
nama:"CRIME",
wo:90,
foto:"assets/avatar/img/CRIME.jpg"
},

{
nama:"MONKEY",
wo:80,
foto:"assets/avatar/img/MONKEY.jpg"
},

{
nama:"RIGHT",
wo:30,
foto:"assets/avatar/img/RIGHT.jpg"
}

];

const area=document.getElementById("trackArea");

operator.forEach(op=>{

area.innerHTML+=`

<div class="track">

<div class="line"></div>

<div
class="avatarBox"
style="left:${op.wo*8}px">

    <img
    class="avatar"
    src="${op.foto}">

    <div class="bubble">
        ${op.wo}
    </div>

</div>

<div class="nama">

${op.nama}

(${op.wo})

</div>

</div>

`;

});

const ranking=[...operator].sort((a,b)=>b.wo-a.wo);

const rank=document.getElementById("ranking");

ranking.forEach((r,i)=>{

let medal="";

if(i==0) medal="🥇";
else if(i==1) medal="🥈";
else if(i==2) medal="🥉";

rank.innerHTML+=`

<div class="rank">

<span>${medal} ${r.nama}</span>

<b>${r.wo}</b>

</div>

`;

});

setInterval(()=>{

document.getElementById("jam").innerHTML=
new Date().toLocaleString("id-ID");

},1000);