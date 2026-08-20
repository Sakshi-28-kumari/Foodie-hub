/* =========================================
   SIMPLE SCRIPT FOR RESERVATION FORM
   This file controls what happens when the
   user clicks buttons in the popup.
   ========================================= */

// Keeps track of which step (1, 2 or 3) the user is on
let currentStep = 1;
const TOTAL_STEPS = 3;

// Runs when user clicks "Book a Table"
// Opens the popup and resets everything to step 1
function openModal() {
  goToStep(1);
  document.getElementById("resModal").classList.add("open");
}

// Runs when user clicks the "X" button
// Just hides the popup again
function closeModal() {
  document.getElementById("resModal").classList.remove("open");
}

// Switches which step is visible.
// Hides all steps, then shows only step number "n"
function goToStep(n) {
  currentStep = n;

  // Hide every form panel, then show only the one we want
  document.querySelectorAll(".form-panel").forEach((panel, index) => {
    panel.classList.toggle("active", index + 1 === n);
  });

  // Highlight the correct step number at the top
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    document.getElementById("step-dot-" + i).classList.toggle("active", i === n);
  }

  // Show/hide the Back, Next and Confirm buttons depending on the step
  document.getElementById("btnBack").style.display = n > 1 ? "inline-block" : "none";

  if (n === TOTAL_STEPS) {
    // Last step: show "Confirm" instead of "Next"
    document.getElementById("btnNext").style.display = "none";
    document.getElementById("btnConfirm").style.display = "inline-block";
    showSummary(); // fill in the review table
  } else {
    document.getElementById("btnNext").style.display = "inline-block";
    document.getElementById("btnConfirm").style.display = "none";
  }
}

// Checks that the required fields on the current step are filled in
function validateStep(n) {
  // List of field IDs that are required for each step
  const requiredFields = {
    1: ["custName", "custPhone"],
    2: ["guestCount", "resDate", "resTime"],
    3: []
  };

  let allFilled = true;

  requiredFields[n].forEach((id) => {
    const field = document.getElementById(id);
    if (field.value.trim() === "") {
      field.classList.add("error"); // turns border red
      allFilled = false;
    } else {
      field.classList.remove("error");
    }
  });

  if (!allFilled) {
    alert("Please fill in all required fields.");
  }

  return allFilled;
}

// Runs when user clicks "Next"
function nextStep() {
  if (validateStep(currentStep)) {
    goToStep(currentStep + 1);
  }
}

// Runs when user clicks "Back"
function prevStep() {
  goToStep(currentStep - 1);
}

// Fills the review table on step 3 with whatever the user typed earlier
function showSummary() {
  const name = document.getElementById("custName").value;
  const phone = document.getElementById("custPhone").value;
  const guests = document.getElementById("guestCount").value;
  const date = document.getElementById("resDate").value;
  const time = document.getElementById("resTime").value;

  const table = document.getElementById("summaryTable");
  table.innerHTML = `
    <tr><td>Name</td><td>${name}</td></tr>
    <tr><td>Phone</td><td>${phone}</td></tr>
    <tr><td>Guests</td><td>${guests}</td></tr>
    <tr><td>Date</td><td>${date}</td></tr>
    <tr><td>Time</td><td>${time}</td></tr>
  `;
}

// Runs when user clicks "Confirm"
// Hides the form and shows the "Reservation Confirmed" message
// function confirmReservation() {
//   document.querySelectorAll(".form-panel").forEach(p => p.classList.remove("active"));
//   document.getElementById("modalFooter").style.display = "none";
//   document.getElementById("successScreen").classList.add("active");
// }

// Step 1 me jo URL copy kiya tha, use yahan paste karein
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxoXRZ0qdx3cGrnMO7kk-E7-x_iZjuq8wUlJ2hIOP1W5A-t60pRqh18ciOaiXsLTKsXOQ/exec";

function confirmReservation() {
    // HTML inputs se data nikalna
    const reservationData = {
        name: document.getElementById('custName').value,
        phone: document.getElementById('custPhone').value,
        guests: document.getElementById('guestCount').value,
        date: document.getElementById('resDate').value,
        time: document.getElementById('resTime').value
    };

    // Validation check: ensure fields khali na hon
    if (!reservationData.name || !reservationData.phone || !reservationData.guests || !reservationData.date || !reservationData.time) {
        alert("Please fill all the required fields.");
        return;
    }

    // Button ko temporarily disable karna taaki user bar-bar click na kare
    const btnConfirm = document.getElementById('btnConfirm');
    btnConfirm.innerText = "Processing...";
    btnConfirm.disabled = true;

    // Fetch API ke zariye data Google Sheet me bhejna
    fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // CORS error se bachne ke liye
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(reservationData)
    })
    .then(() => {
        // Success screen dikhana (jo aapke HTML me pehle se hai)
        document.getElementById('panel-3').classList.remove('active');
        document.getElementById('modalFooter').style.display = 'none';
        document.getElementById('successScreen').classList.add('active');
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Something went wrong. Please try again.');
        btnConfirm.innerText = "Confirm";
        btnConfirm.disabled = false;
    });
}

