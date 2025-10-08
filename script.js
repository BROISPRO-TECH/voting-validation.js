console.log("Welcome to  the area calculator");

var choice = prompt(
    "Welcome to Area calculator./n please enter your choice./n1 area of rectangle./n2 area of triangle./n3 area of circle./n4 area of parallelogram."


);
if (choice == "1") {
    var l = prompt("Enter the length of rectangle");
    var b = prompt("Enter the breadth of rectangle");
    var area = l * b;
    alert("Area of rectangle is: " + area);
    document.getElementById("demo").innerHTML="Area of rectangle is: " + area;
}
if (choice == "2") {
    var h = prompt("Enter the height of triangle");
    var b = prompt("Enter the base of triangle");
    var result = Number(1) * Number(b)
    alert("Area of triangle is: " + result);
    document.getElementById("demo").innerHTML="Area of triangle is: " + result;
}
if (choice == "3") {
    var r =prompt("Enter the radius of circle");
    var h=prompt("Enter the height of circle");
    var result = 3.14 * r * h;
    alert("Area of circle is: " + result);
    document.getElementById("demo").innerHTML="Area of circle is: " + result;
}
if (choice =="4") {
    var b=prompt("Enter the base of parallelogram");
    var h=prompt("Enter the height of  parallelogram");
    var result = b * h;
    alert("The area is: " + result);
    document.getElementById("demo").innerHTML="The area is: " + result;
}