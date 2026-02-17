const URL = "https://catfact.ninja/fact";
const fact = document.querySelector("#fact");
const btn = document.querySelector("#btn");

function getFacts() {
    fetch(URL)
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            console.log(data);
            fact.innerText = data.fact;
        });
}

btn.addEventListener("click", getFacts);
