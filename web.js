var array = [" junk ", " crew ", " tools ", " error ", " fuel ", " noise ", 
 " food ", " broken panel ", " water ", " trash ", " supplies ", 
 " oxygen ", " spare parts ", " debris ", " lab equipment "]
var fixedStation = array.slice(1,10)
array.shift()
array.splice(2,1)
array.splice(3,1)
array.splice(4,1)
array.splice(5,1)
array.splice(5,2)
array.splice(6,1)
array.push(" supplies "," oxygen ")
console.log(fixedStation)
console.log(array);
alert(array)
alert(fixedStation)
