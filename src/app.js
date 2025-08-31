"use strict";
let pronouns = ["the", "our"];
let adjs = ["great", "big"];
let nouns = ["jogger", "racoon"];
let tlds = ["com", "org", "net"];
let domainNames = [];

for (let pronoun of pronouns) {
  for (let adj of adjs) {
    for (let noun of nouns) {
      for (let tld of tlds) {
        let domainName = `${pronoun}${adj}${noun}.${tld}`;
        console.log(domainName);
        domainNames.push(domainName);
      }
    }
  }
}
console.log(domainNames);

// Utility function to randomize the output of an array
function randomizer(arr) {
  let random = Math.floor(Math.random() * arr.length);
  return arr[random];
}

// function to add a single random domain to the Dom
function addToDom() {
  const paragraph = document.querySelector("p");
  paragraph.textContent = randomizer(domainNames);
}
addToDom();

// Grab the button and add the function to shuffle the domains
const generateBtn = document.getElementById("generateBtn");
generateBtn.addEventListener("click", addToDom);

const ul = document.querySelector("ul");
domainNames.forEach((domain) => {
  let li = document.createElement("li");
  li.textContent = domain;
  ul.appendChild(li);
});

const showAllBtn = document.getElementById("showAll");
showAllBtn.addEventListener("click", () => {
  ul.classList.toggle("hidden");
});
