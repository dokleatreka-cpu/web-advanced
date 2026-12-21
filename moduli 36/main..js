$(window).ready(function(){

alert('It is working')



})

$('li').click(function(){
    alert('clicked')
})

$('#btn').click(function(){
console.log($('#h1').text())
$("#h1").text('Testing area')
$("#h1").append('Extra text')
})

$('#btn').on('click',function(){
    console.log('clicked')
})


$('#header')
$('li')
$('ul li')
$('.student')
$('a.test:first')
$('div:visible')