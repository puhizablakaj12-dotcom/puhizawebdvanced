var butoni1=document.getElementById('btn6')
var butoni2=document.getElementById('btn7')

var teksti=document.getElementById('text1')

butoni1.onclick=function()
{
    teksti.style.color="pink";
    teksti.style.backgroundColor="lightpink"
    teksti.style.fontSize="100px";
    teksti.style.padding="20px";
    teksti.style.textAlign="center";  
}

butoni2.onlick=function(){
    teksti.setAttribute("class","test")
}
