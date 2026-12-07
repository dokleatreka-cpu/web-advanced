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



setInterval(changeBgcolor(),1000)
setInterval(changeNames(),1000)



