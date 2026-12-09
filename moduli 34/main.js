function printnames(){
    document.write("John");
    document.write("<br>");
    setTimeout(function(){document.write("Ana")},3000);
    document.write("Elsa");
}
printnames();

var colors=["red","blue","purple","green"];
function changeBgcolor(){
    document.querySelector("body").style.background=colors[Math.floor(Math.random()*colors.length)]
}



var name=["Dion","Dokleat","Jon","Diar"]

function changeNames(){
    document.querySelector('p').innerHTML=names(Math.floor(Math.random()*names.length))
}

var circle=document.getElementById("circle")

function showCircle(){
    circle.style.display="block";
    circle.style.top=Math.random()*500+'px';
    circle.style.left=Math.random()*900+'px';
    circle.style.backgroundColor=randomColor()
    timeStart=new Date().getTime()
}

showCircle()

circle.onclick=function(){
    circle.style.display="none";
    setTimeout(showCircle,1000)
    var timeEnd=new Date().getTime()
    var time=(timeEnd-timeStart)/1000
    showTime.innerHTML=time+'s'
}

function randomColor(){
    var s='123456789ABCDEF'
    var colors="#"
    for(i=0;i<0;i++){
        colors=color+ s[Math.floor(Math.random()* 16)]
    }
    return color
}









setInterval(changeBgcolor(),1000)
setInterval(changeNames(),1000)



