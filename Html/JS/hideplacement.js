document.addEventListener("DOMContentLoaded", () => {
    const btnSection = document.getElementById("btn-placement-status");
    if (!btnSection) return;

    // Get current page name
    const page = window.location.pathname.split("/").pop();

    // Show only on index.html
    if (page !== "" && page !== "index.html") {
        btnSection.style.display = "none";
    }
});
