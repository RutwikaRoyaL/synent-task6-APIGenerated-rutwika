const quote = document.getElementById("quote");
const author = document.getElementById("author");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const button = document.getElementById("btn");

async function getQuote() {
    loading.textContent = "Loading...";
    error.textContent = "";

    quote.textContent = "";
    author.textContent = "";

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Failed to fetch quote.");
        }

        const data = await response.json();

        quote.textContent = `"${data.quote}"`;
        author.textContent = `— ${data.author}`;
    } catch (err) {
        error.textContent = "Unable to load quote. Please try again.";
    } finally {
        loading.textContent = "";
    }
}

button.addEventListener("click", getQuote);


getQuote();