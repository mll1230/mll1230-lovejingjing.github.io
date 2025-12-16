const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "src", "0efcddffdd7240834d75f8599a77ed5d.jpg") {
    myImage.setAttribute("src", "Web-image/微信图片_20251208132431_65870_2.jpg");
  } else {
    myImage.setAttribute("src", "Web-image/0efcddffdd7240834d75f8599a77ed5d.jpg");
  }
};
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");
function setUserName() {
  const myName = prompt("Please enter your name.");
  localStorage.setItem("name", myName);
  myHeading.textContent = `亮亮爱你, ${myName}`;
}
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `亮亮爱你, ${storedName}`;
}
myButton.onclick = function () {
  setUserName();
};