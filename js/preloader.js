// Wait for page to load
    window.addEventListener("load", () => {
      const preloader = document.getElementById("preloader");
      const mainContent = document.getElementById("mainContent");

      // Add fade out effect
      preloader.style.animation = "fadeOut 5s forwards";

      // Show content after preloader hides
      setTimeout(() => {
        preloader.style.display = "none";
        mainContent.classList.remove("hidden");
      }, 2000);
    });