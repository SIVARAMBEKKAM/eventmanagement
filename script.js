// Predefined Admin Credentials
const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASSWORD = "admin123";

// Register User (Only for normal users, not Admin)
function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let password = document.getElementById('password').value;
    let role = "user"; // Only users can register

    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if email already exists
    if (users.some(user => user.email === email)) {
        alert('Email already registered!');
        return;
    }

    users.push({ name, email, password, role });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Signup successful! Please login.');
    window.location.href = 'login.html';
}

// Login User (Including Admin)
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById('loginEmail').value;
    let password = document.getElementById('loginPassword').value;

    // Check if logging in as Admin
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        localStorage.setItem('loggedInUser', JSON.stringify({ email, role: "admin" }));
        alert("Admin Login Successful!");
        window.location.href = 'admin-dashboard.html';
        return;
    }

    // Check for regular users
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let user = users.find(user => user.email === email && user.password === password);

    if (user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        alert(`Welcome ${user.name}!`);
        window.location.href = 'index.html';
    } else {
        alert('Invalid credentials!');
    }
}

// Logout User
function logoutUser() {
    localStorage.removeItem('loggedInUser');
    alert('Logged out successfully!');
    window.location.href = 'index.html';
}
// Admin Login Function
function adminLogin(event) {
    event.preventDefault();

    let email = document.getElementById('adminEmail').value;
    let password = document.getElementById('adminPassword').value;

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        localStorage.setItem('loggedInUser', JSON.stringify({ email, role: "admin" }));
        alert("Admin Login Successful!");
        window.location.href = 'admin-dashboard.html';
    } else {
        alert('Invalid Admin Credentials!');
    }
}
// Add Event (Only for Admin)
function addEvent(event) {
    event.preventDefault();
    
    let title = document.getElementById('eventTitle').value;
    let date = document.getElementById('eventDate').value;

    let events = JSON.parse(localStorage.getItem('events')) || [];
    events.push({ title, date });
    localStorage.setItem('events', JSON.stringify(events));

    alert('Event added successfully!');
    document.getElementById('eventTitle').value = '';
    document.getElementById('eventDate').value = '';
    displayEvents(); // Refresh event list
}

// Add Function Hall (Only for Admin)
function addFunctionHall(event) {
    event.preventDefault();
    
    let name = document.getElementById('hallName').value;

    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];
    halls.push({ name });
    localStorage.setItem('functionHalls', JSON.stringify(halls));

    alert('Function Hall added successfully!');
    document.getElementById('hallName').value = '';
    displayFunctionHalls(); // Refresh hall list
}

// Display Events
function displayEvents() {
    let eventList = document.getElementById('eventList');
    if (!eventList) return; // Ensure element exists

    let events = JSON.parse(localStorage.getItem('events')) || [];
    eventList.innerHTML = events.map(event => `<li>${event.title} - ${event.date}</li>`).join('');
}

// Display Function Halls
function displayFunctionHalls() {
    let hallList = document.getElementById('hallList');
    if (!hallList) return; // Ensure element exists

    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];
    hallList.innerHTML = halls.map(hall => `<li>${hall.name}</li>`).join('');
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
    displayEvents();
    displayFunctionHalls();
});
// Book Ticket
function bookTicket(eventIndex) {
    let loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

    if (!loggedInUser) {
        alert("Please log in to book a ticket.");
        window.location.href = 'login.html';
        return;
    }

    let events = JSON.parse(localStorage.getItem('events')) || [];
    let event = events[eventIndex];

    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push({ user: loggedInUser.email, event: event.title, date: event.date });
    localStorage.setItem('bookings', JSON.stringify(bookings));

    sendEmail(loggedInUser.email, event);
    alert(`Ticket booked for ${event.title} on ${event.date}!`);
}

// Send Email (Simulation)
function sendEmail(userEmail, event) {
    let emailBody = `
        Subject: Event Ticket Confirmation\n
        Dear User,\n
        Your ticket for "${event.title}" on ${event.date} has been booked successfully!\n
        Thank you for choosing our service.
    `;

    console.log("Email sent to:", userEmail);
    console.log(emailBody);
    alert("A confirmation email has been sent (simulated).");
}// Add Event
function addEvent(event) {
    event.preventDefault();

    let title = document.getElementById('eventTitle').value;
    let date = document.getElementById('eventDate').value;
    let location = document.getElementById('eventLocation').value;

    let events = JSON.parse(localStorage.getItem('events')) || [];
    events.push({ title, date, location });
    localStorage.setItem('events', JSON.stringify(events));

    document.getElementById('eventTitle').value = "";
    document.getElementById('eventDate').value = "";
    document.getElementById('eventLocation').value = "";

    displayEvents();
}

// Remove Event
function removeEvent(index) {
    let events = JSON.parse(localStorage.getItem('events')) || [];
    events.splice(index, 1);
    localStorage.setItem('events', JSON.stringify(events));
    displayEvents();
}

// Display Events
function displayEvents() {
    let eventList = document.getElementById('eventList');
    let events = JSON.parse(localStorage.getItem('events')) || [];

    eventList.innerHTML = events.map((event, index) => `
        <li>${event.title} - ${event.date} (${event.location})
            <button onclick="removeEvent(${index})">Remove</button>
        </li>
    `).join('');
}

// Add Function Hall
function addFunctionHall(event) {
    event.preventDefault();

    let name = document.getElementById('hallName').value;
    let location = document.getElementById('hallLocation').value;

    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];
    halls.push({ name, location });
    localStorage.setItem('functionHalls', JSON.stringify(halls));

    document.getElementById('hallName').value = "";
    document.getElementById('hallLocation').value = "";

    displayFunctionHalls();
}

// Remove Function Hall
function removeFunctionHall(index) {
    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];
    halls.splice(index, 1);
    localStorage.setItem('functionHalls', JSON.stringify(halls));
    displayFunctionHalls();
}

// Display Function Halls
function displayFunctionHalls() {
    let hallList = document.getElementById('hallList');
    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];

    hallList.innerHTML = halls.map((hall, index) => `
        <li>${hall.name} (${hall.location})
            <button onclick="removeFunctionHall(${index})">Remove</button>
        </li>
    `).join('');
}

// Load Data on Page Load
document.addEventListener("DOMContentLoaded", () => {
    displayEvents();
    displayFunctionHalls();
});

document.addEventListener("DOMContentLoaded", displayEvents);

function displayEvents() {
    let eventList = document.getElementById('eventList');
    let events = JSON.parse(localStorage.getItem('events')) || [];

    eventList.innerHTML = events.map((event, index) => `
        <li>${event.title} - ${event.date}
            <button onclick="bookTicket(${index})">Book Ticket</button>
        </li>
    `).join('');}// Book Ticket (Checks Login First)
    function bookTicket(eventIndex) {
        let loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    
        if (!loggedInUser) {
            alert("Please log in to book a ticket.");
            window.location.href = 'login.html';
            return;
        }
    
        let events = JSON.parse(localStorage.getItem('events')) || [];
        let event = events[eventIndex];
    
        let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookings.push({ user: loggedInUser.email, event: event.title, date: event.date });
        localStorage.setItem('bookings', JSON.stringify(bookings));
    
        sendEmail(loggedInUser.email, event);
        alert(`Ticket booked for ${event.title} on ${event.date}!`);
    }
    
    // Send Confirmation Email (Using EmailJS)
    function sendEmail(userEmail, event) {
        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
            to_email: userEmail,
            event_title: event.title,
            event_date: event.date
        }).then(response => {
            console.log("Email sent:", response);
            alert("A confirmation email has been sent to your email.");
        }).catch(error => {
            console.error("Error sending email:", error);
            alert("Failed to send confirmation email.");
        });
    }
// Book Ticket (Check Login First)
function bookTicket(eventIndex) {
    let loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

    if (!loggedInUser) {
        alert("Please log in to book a ticket.");
        window.location.href = 'login.html';
        return;
    }

    let events = JSON.parse(localStorage.getItem('events')) || [];
    let event = events[eventIndex];

    if (!event) {
        alert("Invalid event selection.");
        return;
    }

    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push({ user: loggedInUser.email, event: event.title, date: event.date });
    localStorage.setItem('bookings', JSON.stringify(bookings));

    sendEmail(loggedInUser.email, event);
    alert(`Ticket booked for ${event.title} on ${event.date}!`);
}

// Send Confirmation Email (Using EmailJS)
function sendEmail(userEmail, event) {
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        to_email: userEmail,
        event_title: event.title,
        event_date: event.date
    }).then(response => {
        console.log("Email sent:", response);
        alert("A confirmation email has been sent to your email.");
    }).catch(error => {
        console.error("Error sending email:", error);
        alert("Failed to send confirmation email.");
    });
}

// Ensure Events Load
document.addEventListener("DOMContentLoaded", displayEvents);
// Remove Event
function removeEvent(index) {
    let events = JSON.parse(localStorage.getItem('events')) || [];
    events.splice(index, 1); // Remove event by index
    localStorage.setItem('events', JSON.stringify(events));
    displayEvents();
}

// Remove Function Hall
function removeFunctionHall(index) {
    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];
    halls.splice(index, 1); // Remove hall by index
    localStorage.setItem('functionHalls', JSON.stringify(halls));
    displayFunctionHalls();
}

// Display Events with Remove Option
function displayEvents() {
    let eventList = document.getElementById('eventList');
    if (!eventList) return;

    let events = JSON.parse(localStorage.getItem('events')) || [];
    eventList.innerHTML = events.map((event, index) => `
        <li>${event.title} - ${event.date} 
            <button onclick="removeEvent(${index})">Remove</button>
        </li>
    `).join('');
}

// Display Function Halls with Remove Option
function displayFunctionHalls() {
    let hallList = document.getElementById('hallList');
    if (!hallList) return;

    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];
    hallList.innerHTML = halls.map((hall, index) => `
        <li>${hall.name} 
            <button onclick="removeFunctionHall(${index})">Remove</button>
        </li>
    `).join('');
}

// Ensure Events & Halls Load on Page Load
document.addEventListener("DOMContentLoaded", () => {
    displayEvents();
    displayFunctionHalls();
});
// Display Events for Both Admin and Users
function displayEvents() {
    let eventList = document.getElementById('eventList');
    if (!eventList) return; // Prevent errors if element not found

    let events = JSON.parse(localStorage.getItem('events')) || [];
    eventList.innerHTML = events.map(event => `
        <li>${event.title} - ${event.date} (${event.location})
            <button onclick="bookTicket('${event.title}', '${event.date}')">Book Now</button>
        </li>
    `).join('');
}

// Display Function Halls for Both Admin and Users
function displayFunctionHalls() {
    let hallList = document.getElementById('hallList');
    if (!hallList) return; // Prevent errors if element not found

    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];
    hallList.innerHTML = halls.map(hall => `
        <li>${hall.name} (${hall.location})</li>
    `).join('');
}

// Ensure Data Loads on User Pages
document.addEventListener("DOMContentLoaded", () => {
    displayEvents();
    displayFunctionHalls();
});

    // Function to Add Event
function addEvent(event) {
    event.preventDefault();

    let title = document.getElementById('eventTitle').value;
    let date = document.getElementById('eventDate').value;
    let location = document.getElementById('eventLocation').value;

    if (!title || !date || !location) {
        alert("All fields are required!");
        return;
    }

    let events = JSON.parse(localStorage.getItem('events')) || [];
    events.push({ title, date, location });
    localStorage.setItem('events', JSON.stringify(events));

    // Clear the input fields
    document.getElementById('eventTitle').value = "";
    document.getElementById('eventDate').value = "";
    document.getElementById('eventLocation').value = "";

    displayEvents(); // Refresh event list
}

// Function to Add Function Hall
function addFunctionHall(event) {
    event.preventDefault();

    let name = document.getElementById('hallName').value;
    let location = document.getElementById('hallLocation').value;

    if (!name || !location) {
        alert("All fields are required!");
        return;
    }

    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];
    halls.push({ name, location });
    localStorage.setItem('functionHalls', JSON.stringify(halls));

    // Clear the input fields
    document.getElementById('hallName').value = "";
    document.getElementById('hallLocation').value = "";

    displayFunctionHalls(); // Refresh hall list
}

// Function to Remove Event
function removeEvent(index) {
    let events = JSON.parse(localStorage.getItem('events')) || [];
    events.splice(index, 1);
    localStorage.setItem('events', JSON.stringify(events));
    displayEvents();
}

// Function to Remove Function Hall
function removeFunctionHall(index) {
    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];
    halls.splice(index, 1);
    localStorage.setItem('functionHalls', JSON.stringify(halls));
    displayFunctionHalls();
}

// Display Events for Both Admin & Users
function displayEvents() {
    let eventList = document.getElementById('eventList');
    if (!eventList) return;

    let events = JSON.parse(localStorage.getItem('events')) || [];
    eventList.innerHTML = events.map((event, index) => `
        <li>${event.title} - ${event.date} (${event.location})
            <button onclick="removeEvent(${index})">Remove</button>
        </li>
    `).join('');
}

// Display Function Halls for Both Admin & Users
function displayFunctionHalls() {
    let hallList = document.getElementById('hallList');
    if (!hallList) return;

    let halls = JSON.parse(localStorage.getItem('functionHalls')) || [];
    hallList.innerHTML = halls.map((hall, index) => `
        <li>${hall.name} (${hall.location})
            <button onclick="removeFunctionHall(${index})">Remove</button>
        </li>
    `).join('');
}

// Ensure Events & Function Halls Load on Page Load
document.addEventListener("DOMContentLoaded", () => {
    displayEvents();
    displayFunctionHalls();
});
document.addEventListener("DOMContentLoaded", function () {
    checkUserType();
    displayFunctionHalls();
    displayEvents();
});

function checkUserType() {
    let currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
        let user = JSON.parse(currentUser);
        if (user.role === "admin") {
            document.getElementById("adminOptions").style.display = "block"; // Show admin controls
        }
    }
}

// Function to display function halls
function displayFunctionHalls() {
    let hallList = document.getElementById("hallList");
    let halls = JSON.parse(localStorage.getItem("functionHalls")) || [];
    let currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};

    hallList.innerHTML = halls.map((hall, index) => `
        <li>
            ${hall.name} - Capacity: ${hall.capacity} - Cost: ${hall.cost}
            ${currentUser.role === "admin" ? `<button onclick="removeHall(${index})">Remove</button>` : ""}
        </li>
    `).join('');
}

// Function to add function hall (Only for Admin)
function addFunctionHall() {
    let currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    if (currentUser.role !== "admin") {
        alert("Only admin can add function halls.");
        return;
    }

    let name = prompt("Enter function hall name:");
    let location = prompt("Enter location:");
    let capacity = prompt("Enter number of occupancies:");
    let cost = prompt("Enter cost:");

    if (!name || !location || !capacity || !cost) {
        alert("All fields are required.");
        return;
    }

    let halls = JSON.parse(localStorage.getItem("functionHalls")) || [];
    halls.push({ name, location, capacity, cost });
    localStorage.setItem("functionHalls", JSON.stringify(halls));
    displayFunctionHalls();
}

// Function to remove function hall (Admin only)
function removeHall(index) {
    let currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    if (currentUser.role !== "admin") {
        alert("Only admin can remove function halls.");
        return;
    }

    let halls = JSON.parse(localStorage.getItem("functionHalls")) || [];
    halls.splice(index, 1);
    localStorage.setItem("functionHalls", JSON.stringify(halls));
    displayFunctionHalls();
}

// Function to display events
function displayEvents() {
    let eventList = document.getElementById("eventList");
    let events = JSON.parse(localStorage.getItem("events")) || [];
    let currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};

    eventList.innerHTML = events.map((event, index) => `
        <li>
            ${event.title} - ${event.date} - Entry Fee: ${event.fee}
            ${currentUser.role === "admin" ? `<button onclick="removeEvent(${index})">Remove</button>` : ""}
        </li>
    `).join('');
}

// Function to add event (Only for Admin)
function addEvent() {
    let currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    if (currentUser.role !== "admin") {
        alert("Only admin can add events.");
        return;
    }

    let title = prompt("Enter event title:");
    let date = prompt("Enter event date:");
    let fee = prompt("Enter entry fee:");

    if (!title || !date || !fee) {
        alert("All fields are required.");
        return;
    }

    let events = JSON.parse(localStorage.getItem("events")) || [];
    events.push({ title, date, fee });
    localStorage.setItem("events", JSON.stringify(events));
    displayEvents();
}

// Function to remove event (Admin only)
function removeEvent(index) {
    let currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    if (currentUser.role !== "admin") {
        alert("Only admin can remove events.");
        return;
    }

    let events = JSON.parse(localStorage.getItem("events")) || [];
    events.splice(index, 1);
    localStorage.setItem("events", JSON.stringify(events));
    displayEvents();
}
function registerUser(event) {
    event.preventDefault(); // Prevent page reload

    let name = document.getElementById("signupName").value.trim();
    let email = document.getElementById("signupEmail").value.trim();
    let password = document.getElementById("signupPassword").value.trim();

    if (!name || !email || !password) {
        alert("All fields are required!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    let existingUser = users.find(user => user.email === email);
    if (existingUser) {
        alert("Email already registered. Please use a different email.");
        return;
    }

    // Save user data
    let newUser = { name, email, password, role: "user" }; // Default role is "user"
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! Redirecting to login...");
    window.location.href = "login.html"; // Redirect to login page
}

function registerUser(event) {
    event.preventDefault(); // Prevent page reload

    let name = document.getElementById("signupName").value.trim();
    let email = document.getElementById("signupEmail").value.trim();
    let password = document.getElementById("signupPassword").value.trim();

    if (!name || !email || !password) {
        alert("All fields are required!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    let existingUser = users.find(user => user.email === email);
    if (existingUser) {
        alert("Email already registered. Please use a different email.");
        return;
    }

    // Define predefined admin emails
    const adminEmails = ["admin@example.com", "admin@event.com"];

    // Determine role: If email is in admin list, assign "admin", otherwise "user"
    let role = adminEmails.includes(email) ? "admin" : "user";

    // Save user data
    let newUser = { name, email, password, role };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert(`Signup successful as ${role}! Redirecting to login...`);
    window.location.href = "login.html"; // Redirect to login page
}
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(user => user.email === email && user.password === password);

    if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user)); // Save full user data
        alert(`Login successful as ${user.role}`);
        window.location.href = user.role === "admin" ? "admin_dashboard.html" : "user_dashboard.html";
    } else {
        alert("Invalid email or password!");
    }
}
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
    events.push({ eventName, eventDate, entryFee });
    localStorage.setItem("events", JSON.stringify(events));

    alert("Event added successfully!");
}

loadEvents();
loadFunctionHalls();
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



