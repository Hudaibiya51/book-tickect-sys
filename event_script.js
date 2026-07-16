// Event Selection Page - Handles Movie and Seat Selection with Firebase

// Firebase configuration
var firebaseConfig = {
  apiKey: "AIzaSyD0dniUvOwEw3X43VMSZdc1K7ddKqcpkd8",
  authDomain: "project-2-61b90.firebaseapp.com",
  databaseURL: "https://project-2-61b90-default-rtdb.firebaseio.com",
  projectId: "project-2-61b90",
  storageBucket: "project-2-61b90.firebasestorage.app",
  messagingSenderId: "648653408165",
  appId: "1:648653408165:web:53a464df6766a2d8554a4c"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Initialize EmailJS
emailjs.init("ynDcURplyjXbz6iny");

const seatContainer = document.getElementById("seat-container");
const totalSeats = 20;
let selectedSeats = [];
const pricePerSeat = 20;

const movieSelect = document.getElementById("movie");
const timeSelect = document.getElementById("time");
const dateSelect = document.getElementById("date");

// Create Seats
function createSeats() {
  seatContainer.innerHTML = "";
  selectedSeats = [];

  for (let i = 1; i <= totalSeats; i++) {
    const seat = document.createElement("button");
    seat.id = `seat-${i}`;
    seat.innerText = i;
    seat.classList.add("seat");
    seat.addEventListener("click", handleSeatClick);
    seatContainer.appendChild(seat);
  }
}

// Load Booked Seats
function loadBookedSeats() {
  const path = `bookings/${movieSelect.value}/${timeSelect.value}/${dateSelect.value}`;

  db.ref(path).once("value", (snapshot) => {
    const booked = snapshot.val();

    if (booked) {
      Object.keys(booked).forEach((seatId) => {
        const seat = document.getElementById(seatId);

        if (seat) {
          seat.classList.add("booked");
          seat.disabled = true;
          seat.removeEventListener("click", handleSeatClick);
        }
      });
    }
  });
}

// Seat Click
function handleSeatClick(e) {
  const seat = e.target;
  const seatId = seat.id;

  if (seat.classList.contains("booked")) return;

  if (seat.classList.contains("selected")) {
    seat.classList.remove("selected");
    selectedSeats = selectedSeats.filter((id) => id !== seatId);
  } else {
    seat.classList.add("selected");
    selectedSeats.push(seatId);
  }
}

// Show Bill
function showBill() {
  if (selectedSeats.length === 0) {
    alert("Please select at least one seat.");
    return;
  }

  const total = selectedSeats.length * pricePerSeat;

  document.getElementById("bill-details").innerHTML = `
      <strong>Movie:</strong> ${movieSelect.value}<br>
      <strong>Show Time:</strong> ${timeSelect.value}<br>
      <strong>Show Date:</strong> ${dateSelect.value}<br>
      <strong>Seats:</strong> ${selectedSeats.join(", ")}<br>
      <strong>Price per Seat:</strong> USD ${pricePerSeat}<br>
      <strong>Total:</strong> USD ${total}
  `;

  document.getElementById("overlay").style.display = "block";
  document.getElementById("bill-popup").style.display = "block";
}

// Close Popup
function closePopup() {
  document.getElementById("overlay").style.display = "none";
  document.getElementById("bill-popup").style.display = "none";
}

// Payment
function makePayment() {

  closePopup();

  setTimeout(() => {

    alert("✅ Payment successful!");

    const userEmail = localStorage.getItem("email");
    const userName = localStorage.getItem("name"); // Change if your key is different

    const total = selectedSeats.length * pricePerSeat;

    const emailParams = {
      user_name: userName,
      email: userEmail,
      movie_name: movieSelect.value,
      show_date: dateSelect.value,
      show_time: timeSelect.value,
      seat_list: selectedSeats.join(", "),
      amount: total
    };

    console.log("Sending Email:", emailParams);

    emailjs.send(
      "service_6996jbi",
      "template_9cd67sj",
      emailParams
    )
    .then(function(response) {

      console.log("SUCCESS!", response);

      alert("✅ Booking email sent successfully!");

      const bookingId = Date.now();

      db.ref("bookings/" + bookingId).set({
        ...emailParams,
        status: "confirmed"
      });

      const movie = movieSelect.value;
      const time = timeSelect.value;
      const date = dateSelect.value;
      const path = `bookings/${movie}/${time}/${date}`;

      selectedSeats.forEach((seatId) => {

        db.ref(`${path}/${seatId}`).set(true);

        const seat = document.getElementById(seatId);

        seat.classList.remove("selected");
        seat.classList.add("booked");
        seat.disabled = true;
        seat.removeEventListener("click", handleSeatClick);

      });

      selectedSeats = [];

      window.location.href = "thankyou.html";

    })
    .catch(function(error) {

      console.error("EmailJS Error:", error);

      alert("❌ Failed to send email:\n" + JSON.stringify(error));

    });

  }, 1000);

}

// Reload seats when Movie changes
movieSelect.addEventListener("change", function () {
  createSeats();
  loadBookedSeats();
});

// Reload seats when Time changes
timeSelect.addEventListener("change", function () {
  createSeats();
  loadBookedSeats();
});

// Initial Load
createSeats();
loadBookedSeats();