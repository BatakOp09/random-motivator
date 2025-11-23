var main = document.querySelector(".main")
var button = document.querySelector('button')

let arr=['Never give up hope.',
'Believe you can succeed',
'Today is your chance.',
'Go confidently in direction.',
'Keep moving forward always.',
'Do it now, not later.',
'Be brave, take risks.',
'Dream big, work hard.',
'Effort pays off greatly.',
    'Start where you are.']



button.addEventListener('click', function () {
    let val = arr[Math.floor(Math.random() * 10)]
    let x = Math.random()*80
    let y = Math.random() * 80
    let r = Math.random() * 360
    let c1 = Math.floor(Math.random() * 256)
    let c2 = Math.floor(Math.random() * 256)
    let c3 = Math.floor(Math.random() * 256)

    let h1 = document.createElement('h1')
    h1.textContent = val;
    h1.style.position = "absolute"
    h1.style.left = x + "%"
    h1.style.top = y + "%"
    h1.style.rotate = r+"deg"
    h1.style.color = `rgb(${c1},${c2},${c3})`
    main.appendChild(h1)
})