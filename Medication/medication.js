document.addEventListener("DOMContentLoaded", () => {
  // Handle "Take Now" buttons
  document.querySelectorAll(".take-btn").forEach(button => {
    button.addEventListener("click", (e) => {
      const card = e.target.closest(".medication-card");

      // Change footer to "Completed"
      const footer = card.querySelector(".medication-footer");
      footer.innerHTML = `<span class="completed-label">Completed</span>`;

      // Reduce the pill count
      const pillCountEl = card.querySelector(".pill-count");
      let count = parseInt(pillCountEl.textContent, 10);
      if (!isNaN(count) && count > 0) {
        count--;
        pillCountEl.textContent = count;
      }

      // Change colors if low inventory happens
      if (count <= 5) {
        pillCountEl.classList.add("red");
      }

      // Quick user feedback
      card.style.boxShadow = "0 0 10px rgba(18,183,106,0.6)";
      setTimeout(() => {
        card.style.boxShadow = "";
      }, 600);
    });
  });

  // Handle "Add Refill" button
  document.querySelectorAll(".inventory-alert .take-btn").forEach(button => {
    button.addEventListener("click", () => {
      const medName = "Metformin"; // Could be dynamic in a real app
      const card = Array.from(document.querySelectorAll(".medication-card")).find(c => 
        c.querySelector(".medication-name").textContent.includes(medName)
      );
      if (card) {
        const pillCountEl = card.querySelector(".pill-count");
        let count = parseInt(pillCountEl.textContent, 10);
        count += 30; // Add 30 pills
        pillCountEl.textContent = count;

        pillCountEl.classList.remove("red");
        pillCountEl.classList.add("green");

        alert(`Refilled ${medName}. New count: ${count} pills.`);
      }
    });
  });
});
