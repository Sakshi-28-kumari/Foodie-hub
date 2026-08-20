
const profileName = document.getElementById("profileName");
const profileNameInput = document.getElementById("profileNameInput");
const editProfileBtn = document.getElementById("editProfileBtn");
const editBtnText = document.getElementById("editBtnText");

const darkModeToggle = document.getElementById("darkModeToggle");
const notificationToggle = document.getElementById("notificationToggle");
const logoutBtn = document.getElementById("logoutBtn");

const favoritesGrid = document.getElementById("favoritesGrid");
const emptyFavMessage = document.getElementById("emptyFavMessage");

const toast = document.getElementById("toast");


function loadSavedSettings() {
  // --- Load saved user name (if the user edited it before) ---
  const savedName = localStorage.getItem("foodiehub_username");
  if (savedName) {
    profileName.textContent = savedName;
  }

  // --- Load saved dark mode preference ---
  const savedDarkMode = localStorage.getItem("foodiehub_darkmode");
  if (savedDarkMode === "on") {
    document.body.classList.add("dark-mode");
    darkModeToggle.checked = true;
  }

  // --- Load saved notification preference ---
  const savedNotifications = localStorage.getItem("foodiehub_notifications");
  if (savedNotifications === "off") {
    notificationToggle.checked = false;
  }
}

let isEditing = false; // keeps track of which mode we're in

editProfileBtn.addEventListener("click", () => {
  if (!isEditing) {
    // Switch INTO edit mode: show the input box, pre-fill it with
    // the current name, and hide the plain text heading.
    profileNameInput.value = profileName.textContent;
    profileName.classList.add("hidden");
    profileNameInput.classList.remove("hidden");
    profileNameInput.focus();

    editBtnText.textContent = "Save Name";
    isEditing = true;
  } else {
    // Switch OUT of edit mode: read whatever the user typed,
    // fall back to the old name if they cleared the box.
    const newName = profileNameInput.value.trim();

    if (newName.length > 0) {
      profileName.textContent = newName;
      // Save the new name so it's still there next time they visit
      localStorage.setItem("foodiehub_username", newName);
      showToast(`Saved! Your name is now "${newName}" 🎉`);
    }

    profileName.classList.remove("hidden");
    profileNameInput.classList.add("hidden");

    editBtnText.textContent = "Edit Profile";
    isEditing = false;
  }
});

// Bonus: let the user press "Enter" to save instead of clicking again
profileNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    editProfileBtn.click();
  }
});

darkModeToggle.addEventListener("change", () => {
  if (darkModeToggle.checked) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("foodiehub_darkmode", "on");
  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("foodiehub_darkmode", "off");
  }
});

notificationToggle.addEventListener("change", () => {
  const isOn = notificationToggle.checked;
  localStorage.setItem("foodiehub_notifications", isOn ? "on" : "off");
  showToast(isOn ? "Notifications turned on 🔔" : "Notifications turned off 🔕");
});

favoritesGrid.addEventListener("click", (event) => {
  // .closest() looks for the nearest button with this class,
  // even if the user clicked the icon inside the button.
  const clickedButton = event.target.closest(".remove-fav-btn");
  if (!clickedButton) return; // user clicked somewhere else, ignore it

  const favoriteCard = clickedButton.closest(".favorite-card");
  const foodName = favoriteCard.dataset.food;

  // Remove the card from the page
  favoriteCard.remove();
  showToast(`Removed "${foodName}" from favorites`);

  checkIfFavoritesEmpty();
});

// Show a friendly message if the user has removed all their favorites
function checkIfFavoritesEmpty() {
  const remainingCards = favoritesGrid.querySelectorAll(".favorite-card");
  emptyFavMessage.classList.toggle("hidden", remainingCards.length > 0);
}

logoutBtn.addEventListener("click", () => {
  showToast("You have been logged out. See you soon! 👋");
});

let toastTimer; // keeps track of the current "hide" timer

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  // If a toast is already showing, cancel its hide-timer so
  // messages don't cut each other off unexpectedly.
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000); // hide after 3 seconds
}

window.addEventListener("DOMContentLoaded", () => {
  loadSavedSettings();

  showToast(`Welcome back, ${profileName.textContent}! 🍽️`);
});

