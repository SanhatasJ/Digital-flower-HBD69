document.addEventListener("DOMContentLoaded", () => {
  const titleElement = document.getElementById("title");

  // Wait before starting the flower animation
  setTimeout(() => {
    // Start flower animations
    document.body.classList.remove("not-loaded");

    // Text animation
    const message = "This is the FLOWER for u!";
    let index = 0;

    function appendTitle() {
      if (index < message.length) {
        titleElement.textContent += message[index];
        index++;

        setTimeout(appendTitle, 120);
      }
    }

    appendTitle();
  }, 1000);
});
