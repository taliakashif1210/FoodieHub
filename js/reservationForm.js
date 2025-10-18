const form = document.getElementById("reservationForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const guests = document.getElementById("guests").value;

  if (!name || !email || !date || !time || !guests) {
    alert("⚠️ Please fill in all fields!");
    return;
  }

  const newReservation = { name, email, date, time, guests };

  const reservations = JSON.parse(localStorage.getItem("reservations") || "[]");

  const isConflict = reservations.some(
    (r) => r.date === date && r.time === time
  );

  if (isConflict) {
    alert("Sorry, this time slot is already reserved. Please choose another.");
    return;
  }

  reservations.push(newReservation);
  localStorage.setItem("reservations", JSON.stringify(reservations));

  alert(`Thank you, ${name}! Your table for ${guests} guests on ${date} at ${time} has been reserved.`);
  form.reset();
});
