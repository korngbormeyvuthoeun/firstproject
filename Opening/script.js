document.addEventListener("DOMContentLoaded", () => {
    const splash = document.getElementById("splash");
    const loginContainer = document.getElementById("loginContainer");
    const progressBar = document.getElementById("progressBar");
    const loadingText = document.getElementById("loadingText");

    let progress = 0;
    const loadingMessages = ["Loading...", "Almost there...", "Here we go!"];

    // Splash screen loading animation
    const interval = setInterval(() => {
        progress += 2;
        progressBar.style.width = `${progress}%`;

        if (progress >= 30 && progress < 60) {
            loadingText.textContent = loadingMessages[1];
        } else if (progress >= 60 && progress < 100) {
            loadingText.textContent = loadingMessages[2];
        }

        if (progress >= 100) {
            clearInterval(interval);
            splash.classList.add("hide");
            setTimeout(() => {
                splash.style.display = "none";
                loginContainer.classList.remove("hidden");
            }, 700); // Transition matches CSS
        }
    }, 100);

    // Fade and redirect to dashboard
    function fadeAndRedirect() {
        loginContainer.classList.add("hidden");
        setTimeout(() => {
            window.location.href = "../../dashboard/dashboard/dashboard.html"; // Adjust path as needed
        }, 700); // Synchronize with fade
    }

    // LOG IN (form submit)
    const loginForm = document.getElementById("loginForm");
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        fadeAndRedirect();
    });

    // SIGN UP (button click)
    const signUpBtn = document.querySelector(".btn.signup");
    signUpBtn.addEventListener("click", () => {
        fadeAndRedirect();
    });
});
