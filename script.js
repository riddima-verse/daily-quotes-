
const quotes = [
    {
        text: "Bloom slowly. Even the prettiest flowers take their time.",
        author: "A gentle reminder",
        category: "Self Love"
    },
    {
        text: "You deserve the same kindness you give to everyone else.",
        author: "A note to yourself",
        category: "Self Love"
    },
    {
        text: "One day, your little efforts will become your biggest achievements.",
        author: "Keep going",
        category: "Dreams"
    },
    {
        text: "A quiet mind and a grateful heart make a beautiful life.",
        author: "Slow living",
        category: "Life"
    },
    {
        text: "Some of the best things in life take time.",
        author: "Little reminder",
        category: "Life"
    },
    {
        text: "Be proud of how far you have come.",
        author: "Believe in yourself",
        category: "Motivation"
    },
    {
        text: "Let your dreams be bigger than your fears.",
        author: "Dream big",
        category: "Dreams"
    },
    {
        text: "The right people make ordinary moments feel special.",
        author: "A little thought",
        category: "Friendship"
    },
    {
        text: "You are allowed to grow at your own pace.",
        author: "A gentle reminder",
        category: "Self Love"
    },
    {
        text: "Happiness lives in the little things we often overlook.",
        author: "Everyday magic",
        category: "Life"
    }
];

// HTML elements
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote");
const copyBtn = document.getElementById("copy-quote");
const favoriteBtn = document.getElementById("favorite-quote");

let currentQuote = null;
let favorites = [];

// Display a random quote
function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    currentQuote = quotes[randomIndex];

    quoteText.textContent = `"${currentQuote.text}"`;
    quoteAuthor.textContent = `— ${currentQuote.author}`;

    favoriteBtn.textContent = "♡ Add to favourites";
}

// Generate new quote
newQuoteBtn.addEventListener("click", generateQuote);

// Copy quote
copyBtn.addEventListener("click", function () {
    if (currentQuote) {
        const text = `"${currentQuote.text}" — ${currentQuote.author}`;

        navigator.clipboard.writeText(text)
            .then(() => {
                copyBtn.textContent = "Copied! ✓";

                setTimeout(() => {
                    copyBtn.textContent = "Copy Quote";
                }, 1500);
            });
    }
});

// Add to favourites
favoriteBtn.addEventListener("click", function () {
    if (currentQuote && !favorites.includes(currentQuote)) {
        favorites.push(currentQuote);
        favoriteBtn.textContent = "♥ Added to favourites";
    } else if (currentQuote) {
        favoriteBtn.textContent = "♥ Already saved";
    }
});

// Show first quote when website opens
generateQuote();
