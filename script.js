var choice = prompt("Welcome to Area calculator . \n Please enter your choice. \n1.Area of rectangle. \n2.Area of Triangle. \n3.Area of circle. \n4.Area of paralellogram.");

if (choice == '1') {
    var1 = prompt('Enetr the Length')
    var b = prompt('Enter The breadth')
    var result = Number(1) * Number(b)
    alert('The Area is '+ result)
}
if (choice == '2') {
    var h = prompt('Enetr the height')
    var b = prompt('Enter The base')
    var result = Number(h) * Number(b) /2
    alert('The Area is '+ result)
}
if (choice == '3') {
    var r = prompt('Enetr the radius')
    
    var result = 3.14*Number(r)*Number(r)
    alert('The Area is '+ result)
}
if (choice == '4') {
    var h = prompt('Enetr the height')
    var cb = prompt('Enter The corresponding base')
    var result = Number(b) * Number(cb)
    alert('The Area is '+ result)
}
