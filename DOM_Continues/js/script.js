// let elem = document.getElementById("header-title");
// console.log(elem);

// elem.style.backgroundColor = ""
// elem.innerHTML = "Salom"
// elem.innerText = "Hello"
// let items = document.getElementsByClassName("list-group-item");
// console.log(items[1]);
// items[1].style.fontWeight = "bold"

// for(let i = 0; i < items.length; i++) {
//     items[i].style.backgroundColor = "red"
//     items[i].style.color = "white"
// }

// getelementBytagName!

// let li = document.getElementsByTagName("li");
// console.log(li);

// QuerySelector
// let header = document.querySelector("#main-header");
// header.style.border = "solid 4px red"

// let input = document.querySelector("input");
// input.placeholder = "Write everything"

// let submit = document.querySelector("input[type = 'submit']");
// submit.value = "Send Me"

// let listItem = document.querySelector(".list-group-item:nth-child(2)");
// listItem.style.backgroundColor = "blue";

// let odd = document.querySelectorAll("li:nth-child(odd");
// let even= document.querySelectorAll("li:nth-child(even");

// for(let i = 0; i<odd.length; i++) {
//     odd[i].style.backgroundColor = "#cece"
// }

// travel the dom!

// let itemList = document.querySelector('#items')

// ParentNode
//children

let itemList = document.querySelector("#items");
// // itemList.parentNode.parentNode.parentNode.style.backgroundColor = "red"
// itemList.children.style.backgroundColor = "red"

itemList.firstElementChild.style.border = "solid 4px red";
itemList.lastElementChild.style.border = "solid 2px blue"