document.addEventListener("DOMContentLoaded", function () {
    loadUserPage();
    displayEvents();
    displayFunctionHalls();
    displayBookedEvents();
    displayBookedFunctionHalls();
    bookEvent();
    bookFunctionHall();
});

// 🚀 User Signup
function registerUser(event) {
    event.preventDefault();
    let name = document.getElementById("signupName").value.trim();
    let email = document.getElementById("signupEmail").value.trim();
    let password = document.getElementById("signupPassword").value.trim();

    if (!name || !email || !password) {
        alert("All fields are required!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some(user => user.email === email)) {
        alert("Email already registered.");
        return;
    }

    let role = ["admin@example.com", "admin@event.com"].includes(email) ? "admin" : "user";
    users.push({ name, email, password, role });
    localStorage.setItem("users", JSON.stringify(users));

    alert(`Signup successful as ${role}! Redirecting to login...`);
    window.location.href = "login.html";
}

// 🚀 User Login
function loginUser(event) {
    event.preventDefault();
    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find(user => user.email === email && user.password === password);

    if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        alert(`Login successful as ${user.role}`);
        window.location.href = user.role === "admin" ? "admin_dashboard.html" : "user_dashboard.html";
    } else {
        alert("Invalid email or password!");
    }
}

// 🚀 Add Event (Admin Only)
function addEvent(event) {
    event.preventDefault();
    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser || loggedInUser.role !== "admin") {
        alert("Only admins can add events!");
        return;
    }

    let eventName = document.getElementById("eventName").value.trim();
    let eventDate = document.getElementById("eventDate").value.trim();
    let entryFee = document.getElementById("entryFee").value.trim();
    if (!eventName || !eventDate || !entryFee) {
        alert("All fields are required!");
        return;
    }

    let events = JSON.parse(localStorage.getItem("events")) || [];
    events.push({ name: eventName, date: eventDate, fee: entryFee });
    localStorage.setItem("events", JSON.stringify(events));

    alert("Event added successfully!");
    displayEvents();
}


// 🚀 Remove Event (Admin Only)
function removeEvent(index) {
    let events = JSON.parse(localStorage.getItem("events")) || [];
    events.splice(index, 1);
    localStorage.setItem("events", JSON.stringify(events));
    displayEvents();
}

// 🚀 Add Function Hall (Admin Only)
function addFunctionHall(event) {
    event.preventDefault();
    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser || loggedInUser.role !== "admin") {
        alert("Only admins can add function halls!");
        return;
    }

    let hallName = document.getElementById("hallName").value.trim();
    let location = document.getElementById("hallLocation").value.trim();
    let occupancy = document.getElementById("hallOccupancy").value.trim();
    let cost = document.getElementById("hallCost").value.trim();
    if (!hallName || !location || !occupancy || !cost) {
        alert("All fields are required!");
        return;
    }

    let halls = JSON.parse(localStorage.getItem("functionHalls")) || [];
    halls.push({ name: hallName, location, occupancy, cost });
    localStorage.setItem("functionHalls", JSON.stringify(halls));

    alert("Function hall added successfully!");
    displayFunctionHalls();
}

/* // 🚀 Display Function Halls (For Users & Admin)
function displayFunctionHalls() {
    let userHallList = document.getElementById("userHallList");
    let hallList = document.getElementById("hallList");
    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (userHallList) userHallList.innerHTML = "";
    if (hallList) hallList.innerHTML = "";

    let halls = JSON.parse(localStorage.getItem("halls")) || [];

    if (halls.length === 0) {
        if (userHallList) userHallList.innerHTML = "<p>No function halls available.</p>";
        if (hallList) hallList.innerHTML = "<p>No function halls available.</p>";
        return;
    }

    halls.forEach((hall, index) => {
        let hallHTML = `
            <h3>${hall.name}</h3>
            <p>📍 Location: ${hall.location}</p>
            <p>👥 Capacity: ${hall.capacity}</p>
            <p>💰 Cost: ₹${hall.cost}</p>
            <p>📞 Contact: ${hall.phone}</p>
        `;

        if (hallList && loggedInUser?.role === "admin") {
            let li = document.createElement("li");
            li.innerHTML = hallHTML + `<button class="remove-btn" onclick="removeFunctionHall(${index})">Remove</button>`;
            hallList.appendChild(li);
        }

        if (userHallList && loggedInUser?.role !== "admin") {
            let div = document.createElement("div");
            div.classList.add("hall-box");
            div.innerHTML = hallHTML + `<button class="book-btn" onclick="bookHall('${hall.id}')">Book Function Hall</button>`;
            userHallList.appendChild(div);
        }
    });
} */

// 🚀 Remove Function Hall (Admin Only)
function removeFunctionHall(index) {
    let halls = JSON.parse(localStorage.getItem("functionHalls")) || [];
    halls.splice(index, 1);
    localStorage.setItem("functionHalls", JSON.stringify(halls));
    displayFunctionHalls();
}
function checkUserLogin() {
    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedInUser) {
        alert("You need to log in first!");
        window.location.href = "login.html";
        return;
    }

    // Redirect Admins to their dashboard
    if (loggedInUser.role === "admin") {
        alert("Admins cannot access the user dashboard.");
        window.location.href = "admin_dashboard.html";
        return;
    }

    document.getElementById("username").textContent = loggedInUser.name;
}
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    alert("You have been logged out.");
    setTimeout(() => window.location.href = "index.html", 1000); // Redirect after 1 sec
}

/* function displayFunctionHalls() {
    let halls = JSON.parse(localStorage.getItem("halls")) || [];
    let hallList = document.getElementById("hallList");
    hallList.innerHTML = "";

    if (halls.length === 0) {
        hallList.innerHTML = "<p>No function halls available.</p>";
    }

    halls.forEach(hall => {
        let li = document.createElement("li");
        li.innerHTML = `<strong>${hall.name}</strong> - ${hall.location} (Capacity: ${hall.capacity}, Cost: ₹${hall.cost})<br><button onclick="Bookfunctionhall(${event.id})">Book</button>`;
        hallList.appendChild(li);
    });
} */
// Add Event Function
function addEvent() {
    let name = document.getElementById("eventName").value.trim();
    let location = document.getElementById("eventLocation").value.trim();
    let date = document.getElementById("eventDate").value.trim();
    let fee = document.getElementById("entryFee").value.trim();
    let phone = document.getElementById("eventPhone").value.trim();

    if (!name || !location || !date || !fee || !phone) {
        alert("All fields are required!");
        return;
    }

    let events = JSON.parse(localStorage.getItem("events")) || [];
    let newEvent = { id: Date.now(), name, location, date, fee, phone };

    events.push(newEvent);
    localStorage.setItem("events", JSON.stringify(events));

    document.getElementById("eventName").value = "";
    document.getElementById("eventLocation").value = "";
    document.getElementById("eventDate").value = "";
    document.getElementById("entryFee").value = "";
    document.getElementById("eventPhone").value = "";

    loadEvents();
}

// Display Events Function
/* function loadEvents() {
    let events = JSON.parse(localStorage.getItem("events")) || [];
    let eventList = document.getElementById("eventList");
    eventList.innerHTML = "";

    if (events.length === 0) {
        eventList.innerHTML = "<p>No events available.</p>";
    }

    events.forEach(event => {
        let li = document.createElement("li");
        li.innerHTML = `<strong>${event.name}</strong> - ${event.location} (Date: ${event.date}, Fee: ₹${event.fee}) 
                        <br> 📞 Contact: ${event.phone} 
                        <br><button onclick="removeEvent(${event.id})">Remove</button>`;
        eventList.appendChild(li);
    });
}
 */
// Add Function Hall Function
function addFunctionHall() {
    let name = document.getElementById("hallName").value.trim();
    let location = document.getElementById("hallLocation").value.trim();
    let capacity = document.getElementById("hallCapacity").value.trim();
    let cost = document.getElementById("hallCost").value.trim();
    let phone = document.getElementById("hallPhone").value.trim();

    if (!name || !location || !capacity || !cost || !phone) {
        alert("All fields are required!");
        return;
    }

    let halls = JSON.parse(localStorage.getItem("halls")) || [];
    let newHall = { id: Date.now(), name, location, capacity, cost, phone };

    halls.push(newHall);
    localStorage.setItem("halls", JSON.stringify(halls));

    document.getElementById("hallName").value = "";
    document.getElementById("hallLocation").value = "";
    document.getElementById("hallCapacity").value = "";
    document.getElementById("hallCost").value = "";
    document.getElementById("hallPhone").value = "";

    loadFunctionHalls();
}
/* 
// Display Function Halls
function loadFunctionHalls() {
    let halls = JSON.parse(localStorage.getItem("halls")) || [];
    let hallList = document.getElementById("hallList");
    hallList.innerHTML = "";

    if (halls.length === 0) {
        hallList.innerHTML = "<p>No function halls available.</p>";
    }

    halls.forEach(hall => {
        let li = document.createElement("li");
        li.innerHTML = `<strong>${hall.name}</strong> - ${hall.location} 
                        <br> Capacity: ${hall.capacity}, Cost: ₹${hall.cost}
                        <br> 📞 Contact: ${hall.phone}
                        <br><button onclick="bokFunctionHall(${hall.id})">book</button>`;
        hallList.appendChild(li);
    });
} *//* 
function displayEvents() {
    let eventList = document.getElementById("eventList");
    eventList.innerHTML = "";

    let events = JSON.parse(localStorage.getItem("events")) || [];
    console.log("Loaded events:", events); // Debugging

    if (events.length === 0) {
        eventList.innerHTML = "<p>No events available.</p>";
        return;
    }

    events.forEach(event => {
        let li = document.createElement("li");
        li.innerHTML = `<strong>${event.name}</strong> - ${event.location} 
                        (Date: ${event.date}, Fee: ₹${event.fee}) 
                        <br> 📞 Contact: ${event.phone} 
                        <br><button onclick="bookevent(${event.id})">book</button>`;
        eventList.appendChild(li);
    });
}document.addEventListener("DOMContentLoaded", function () {
    loadUserPage();
    displayEvents();
    displayFunctionHalls();
});

document.addEventListener("DOMContentLoaded", function () {
    loadUserPage();
    displayEvents();
    displayFunctionHalls();
});
function removeFunctionHall(index) {
    let halls = JSON.parse(localStorage.getItem("halls")) || [];
    halls.splice(index, 1);
    localStorage.setItem("halls", JSON.stringify(halls));
    displayFunctionHalls();
}
// 🚀 Book Event Function
function bookEvent(eventId) {
    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
        alert("You need to log in first!");
        window.location.href = "login.html";
        return;
    }

    let events = JSON.parse(localStorage.getItem("events")) || [];
    let event = events.find(e => e.id === eventId);

    if (!event) {
        alert("Event not found!");
        return;
    }

    let bookings = JSON.parse(localStorage.getItem("eventBookings")) || [];
    bookings.push({
        userEmail: loggedInUser.email,
        eventId: event.id,
        eventName: event.name,
        eventDate: event.date,
        entryFee: event.fee
    });

    localStorage.setItem("eventBookings", JSON.stringify(bookings));
    alert(`Event "${event.name}" booked successfully!`);
}

// 🚀 Book Function Hall Function
function bookFunctionHall(hallId) {
    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
        alert("You need to log in first!");
        window.location.href = "login.html";
        return;
    }

    let halls = JSON.parse(localStorage.getItem("halls")) || [];
    let hall = halls.find(h => h.id === hallId);

    if (!hall) {
        alert("Function hall not found!");
        return;
    }

    let bookings = JSON.parse(localStorage.getItem("hallBookings")) || [];
    bookings.push({
        userEmail: loggedInUser.email,
        hallId: hall.id,
        hallName: hall.name,
        location: hall.location,
        cost: hall.cost
    });

    localStorage.setItem("hallBookings", JSON.stringify(bookings));
    alert(`Function Hall "${hall.name}" booked successfully!`);
}
 */


function displayFunctionHalls() {
    let hallList = document.getElementById("hallList");
    hallList.innerHTML = "";

    let halls = JSON.parse(localStorage.getItem("halls")) || [];

    if (halls.length === 0) {
        hallList.innerHTML = "<p>No function halls available.</p>";
        return;
    }

    halls.forEach(hall => {
        let li = document.createElement("li");
        li.innerHTML = `<strong>${hall.name}</strong> - ${hall.location} 
                        <br> Capacity: ${hall.capacity}, Cost: ₹${hall.cost}
                        <br> 📞 Contact: ${hall.phone}
                        <br><button onclick="bookFunctionHall(${hall.id})">Book</button>`;
        hallList.appendChild(li);
    });
}
function displayEvents() {
    let eventList = document.getElementById("eventList");
    eventList.innerHTML = "";

    let events = JSON.parse(localStorage.getItem("events")) || [];

    if (events.length === 0) {
        eventList.innerHTML = "<p>No events available.</p>";
        return;
    }

    events.forEach(event => {
        let li = document.createElement("li");
        li.innerHTML = `<strong>${event.name}</strong> - ${event.location} 
                        (Date: ${event.date}, Fee: ₹${event.fee}) 
                        <br> 📞 Contact: ${event.phone} 
                        <br><button onclick="bookEvent(${event.id})">Book</button>`;
        eventList.appendChild(li);
    });
}

function displayBookedFunctionHalls() {
    let bookedHallList = document.getElementById("bookedHallList");
    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    let bookings = JSON.parse(localStorage.getItem("hallBookings")) || [];

    bookedHallList.innerHTML = "";

    let userBookings = bookings.filter(b => b.userEmail === loggedInUser.email);
    if (userBookings.length === 0) {
        bookedHallList.innerHTML = "<p>No function halls booked yet.</p>";
        return;
    }

    userBookings.forEach(booking => {
        let li = document.createElement("li");
        li.innerHTML = `<strong>${booking.hallName}</strong> - ${booking.location} (Cost: ₹${booking.cost})`;
        bookedHallList.appendChild(li);
    });
}
function bookEvent(eventId) {
    let user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user) {
        alert("Please log in to book an event.");
        return;
    }

    let bookings = JSON.parse(localStorage.getItem("eventBookings")) || [];
    bookings.push({ user: user.email, eventId: eventId });
    localStorage.setItem("eventBookings", JSON.stringify(bookings));

    alert("Event booked successfully!");
}
function bookFunctionHall(hallId) {
    let user = JSON.parse(localStorage.getItem("loggedInUser"));
    
    if (!user) {
        alert("Please log in to book a function hall.");
        return;
    }

    let bookings = JSON.parse(localStorage.getItem("hallBookings")) || [];
    bookings.push({ user: user.email, hallId: hallId });
    localStorage.setItem("hallBookings", JSON.stringify(bookings));

    alert("Function Hall booked successfully!");
}

function checkBookings() {
    console.log(JSON.parse(localStorage.getItem("eventBookings")));
}
checkFunctionHallBookings();
function displayBookedEvents() {
    let bookings = JSON.parse(localStorage.getItem("eventBookings")) || [];
    let events = JSON.parse(localStorage.getItem("events")) || [];
    let bookedEventsList = document.getElementById("bookedEventsList");

    bookedEventsList.innerHTML = "";

    if (bookings.length === 0) {
        bookedEventsList.innerHTML = "<p>No event bookings available.</p>";
        return;
    }

    bookings.forEach(booking => {
        let event = events.find(e => e.id === booking.eventId);
        if (event) {
            let li = document.createElement("li");
            li.innerHTML = `<strong>${event.name}</strong> - ${event.location} 
                            <br> 📅 Date: ${event.date}, Fee: ₹${event.fee}
                            <br> 📧 Booked By: ${booking.user}`;
            bookedEventsList.appendChild(li);
        }
    });
}
function displayBookedFunctionHalls() {
    let bookings = JSON.parse(localStorage.getItem("hallBookings")) || [];
    let halls = JSON.parse(localStorage.getItem("halls")) || [];
    let bookedHallsList = document.getElementById("bookedHallsList");

    bookedHallsList.innerHTML = "";

    if (bookings.length === 0) {
        bookedHallsList.innerHTML = "<p>No function hall bookings available.</p>";
        return;
    }

    bookings.forEach(booking => {
        let hall = halls.find(h => h.id === booking.hallId);
        if (hall) {
            let li = document.createElement("li");
            li.innerHTML = `<strong>${hall.name}</strong> - ${hall.location} 
                            <br> 👥 Capacity: ${hall.capacity}, Cost: ₹${hall.cost}
                            <br> 📧 Booked By: ${booking.user}`;
            bookedHallsList.appendChild(li);
        }
    });
}
loadBookedDetails();


function loadBookedDetails() {
    // Load events and bookings
    let events = JSON.parse(localStorage.getItem("events")) || [];
    let eventBookings = JSON.parse(localStorage.getItem("eventBookings")) || [];

    // Count bookings per event
    let eventBookingCount = {};
    eventBookings.forEach(b => {
        eventBookingCount[b.eventId] = (eventBookingCount[b.eventId] || 0) + 1;
    });

    let bookedEventList = document.getElementById("bookedEventList");
    bookedEventList.innerHTML = "";

    for (let eventId in eventBookingCount) {
        let event = events.find(e => e.id == eventId);
        if (event) {
            let li = document.createElement("li");
            li.textContent = `Event: ${event.name} on ${event.date} | People Booked: ${eventBookingCount[eventId]}`;
            bookedEventList.appendChild(li);
        }
    }

    if (bookedEventList.innerHTML === "") {
        bookedEventList.innerHTML = "<li>No events booked yet.</li>";
    }

    // Load function halls and bookings
    let halls = JSON.parse(localStorage.getItem("functionHalls")) || [];
    let hallBookings = JSON.parse(localStorage.getItem("hallBookings")) || [];

    let bookedHallList = document.getElementById("bookedHallList");
    bookedHallList.innerHTML = "";

    hallBookings.forEach(booking => {
        let hall = halls.find(h => h.id == booking.hallId);
        if (hall) {
            let li = document.createElement("li");
            li.textContent = `Hall: ${hall.name} | Booked By: ${booking.user} | Booking Date: ${booking.date || 'N/A'}`;
            bookedHallList.appendChild(li);
        }
    });

    if (bookedHallList.innerHTML === "") {
        bookedHallList.innerHTML = "<li>No halls booked yet.</li>";
    }
}




