console.log("Welcome to the validation robot AI for votes");
var choice = prompt("Welcome to validation robot AI for votes./n please enter YOUR age by saying /n1 for age between 0 and 10./n2 between 11 and 18./n3 age between 20 and above")
if (choice == "1") {
    alert("You cannot even think of voting ")
    document.getElementById("demo").innerHTML = "You cannot even think of voting "
}
else if (choice == "2") {
    alert("You can think of voting but not vote")
    document.getElementById("demo").innerHTML = "You can think of voting but you cannot vote"
}
else if (choice == "3") {
    alert("You can vote")
    document.getElementById("demo").innerHTML = "You can vote"
}