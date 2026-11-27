 // Mobile navigation
function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}

// Anime trailer button
function showTrailer(animeName) {
    alert(
        "Welcome to AnimeVerse Studios!\n\n" +
        "You selected: " + animeName +
        "\n\nThe official trailer will be available soon!"
    );
}

// Upcoming anime notification
function notifyRelease() {
    alert(
        "Thank you for your interest!\n\n" +
        "You will be notified when The Rise of the Last Hero is released."
    );
}

// Newsletter subscription
function subscribe() {
    const email = document.getElementById("email").value;
    const message = document.getElementById("message");

    if (email.trim() === "") {
        message.textContent = "Please enter your email address.";
        message.style.color = "orange";
    }
    else if (!email.includes("@") || !email.includes(".")) {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "orange";
    }
    else {
        message.textContent =
            "Thank you for joining AnimeVerse! Welcome aboard.";

        message.style.color = "#e36aff";

        document.getElementById("email").value = "";
    }
}

// Console welcome
console.log("Welcome to AnimeVerse Studios!");