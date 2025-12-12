//function 
function openTab(evt,tabName){

//hide elements 
var tabContent=document.querySelectorAll('.tab-content');
tabContent.forEach(content=> content.style.display='none');
//remove the active class
var tab=document.querySelectorAll('.tab');
tab.forEach(link=>link.classList.remove('active'));

//show the clicked tab 
document.getElementById(tabName).style.display='block';
EventTarget.current.classList.add('active');

}




document.addEventListener('DOMContentLoaded',function(){
    document.querySelector('.tab-content').style.display='block'});