let selectedSeats = [];
let totalAmount = 0;

function toggleSeat(seatElement) {
  let price = parseInt(seatElement.innerText.replace("₹", ""));

  if (seatElement.classList.contains("selected")) {
    // Remove seat
    seatElement.classList.remove("selected");
    totalAmount -= price;
    selectedSeats = selectedSeats.filter(item => item !== seatElement.innerText);
  } else {
    // Add seat
    seatElement.classList.add("selected");
    totalAmount += price;
    selectedSeats.push(seatElement.innerText);
  }

  updateResult();
}

function updateResult() {
  document.getElementById("result").innerHTML =
    `Selected Seats: ${selectedSeats.length} | Total Amount: ₹${totalAmount}`;
}

function confirmBooking() {
  if (selectedSeats.length === 0) {
    alert("Please select at least one seat");
    return;
  }

  // Save data to next page
  localStorage.setItem("seats", selectedSeats.length);
  localStorage.setItem("amount", totalAmount);

  // Redirect to confirmation page
  window.location.href = "confirm.html";
}

