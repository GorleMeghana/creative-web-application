const quotes = [
    "Believe in yourself and all that you are.",
    "Every day is a second chance.",
    "Dream it. Wish it. Do it.",
    "Stay positive, work hard, make it happen.",
    "Don't watch the clock; do what it does. Keep going."
];

document.getElementById("newQuoteBtn").addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").textContent = quotes[randomIndex];
});
