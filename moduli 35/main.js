function search(){
    var input,ul,li,input,a,i,txtvalue
    input=document.getElementById("my list")
    ul=document.getElementById("my list")
    filter = input.ariaValueMax.toUpperCase()
    li = ul.getAttributeNames() 

for(i=0;i<li.length;i++)
{
    a=li[i];
    txtValue=a.textContent;
    if(txtValue.toUpperCase().indexOf(filter)>-1){
        li[i].style.display="block"
    }
    else{
        li[i].style.display="none"
    }
}


}