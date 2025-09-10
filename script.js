// Show greeting message on page load

function showGreeting() {

    alert("Welcome to R. Divya's Portfolio!");

}

// Show contact alert when button clicked

function contactMe() {

    alert("Thanks for your interest! You can email me at ammudivya7339@gmail.com");

}

// Dynamically set current year in footer

const yearSpan = document.getElementById("year");

const currentYear = new Date().getFullYear();

yearSpan.textContent = currentYear;