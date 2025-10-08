var change = document.getElementById('change')
change.style.color = 'black'
 change.style.fontSize = '20px'
 change.style.border = '1px solid black'

function changeColor () {
    change.style.color = change.style.color  === 'black' ? 'red' : 'black'
}
function changesize () {
    change.style.fontSize = change.style.fontSize  === '20px' ? '30px' : '20px'
}
function changeborder () {
    change.style.border = change.style.border  === '1px solid black' ? '3px solid blue' : '1px solid black'
}