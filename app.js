// butona tıklanıcak
// soldan sağa full screen bar açılacak

const buttonElement = document.querySelector(".buttons")
const barElement = document.querySelector(".bar")

function openBar() {
    barElement.classList.remove("hidden")
    buttonElement.classList.add("hidden")
}

function closeBar() {
    barElement.classList.add("hidden")
    buttonElement.classList.remove("hidden")
}