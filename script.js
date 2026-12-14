// Get HTML elements

// Get HTML elements
const checkTokenBtn = document.getElementById("checkTokenBtn");
const tokenModal = document.getElementById("tokenModal");
const closeModal = document.getElementById("closeModal");
const tokenForm = document.getElementById("tokenForm");
const tokenResult = document.getElementById("tokenResult");
// Open the Check Token popup
if (checkTokenBtn && tokenModal && tokenResult) {
    checkTokenBtn.addEventListener("click", function () {
        tokenModal.style.display = "flex";
        tokenResult.textContent = "";
    });
}
// Close the popup
if (closeModal && tokenModal) {
    closeModal.addEventListener("click", function () {
        tokenModal.style.display = "none";
    });
}
// Close the popup when clicking outside it
// Close the popup when clicking outside it
if (tokenModal) {
    tokenModal.addEventListener("click", function (event) {
        if (event.target === tokenModal) {
            tokenModal.style.display = "none";
        }
    });
}


// Handle the mobile number form

if (tokenForm) {

    tokenForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const mobile = document.getElementById("mobile").value;

        if (!/^[0-9]{10}$/.test(mobile)) {

            tokenResult.textContent =
                "Please enter a valid 10-digit mobile number.";

            return;

        }

        tokenResult.textContent =
            "Backend connection is required to retrieve your token.";

    });

}

    // Backend integration will be added here.

    if (tokenResult) {
    tokenResult.textContent =
        "Frontend is working! Token lookup will be available after connecting the backend.";
}
function openDepartment(departmentName) {

    window.location.href =
        "departments.html?department=" +
        encodeURIComponent(departmentName);

}

// ------------------------------------
// DEPARTMENT PAGE
// ------------------------------------

const departmentNamesHindi = {
    "General Medicine": "सामान्य चिकित्सा विभाग",
    "Cardiology": "हृदय रोग विभाग",
    "Orthopedics": "हड्डी रोग विभाग",
    "Dermatology": "त्वचा रोग विभाग"
};


// Example doctors for frontend testing

const doctors = [
    {
        id: "doctor1",
        name: "Dr. Rahul Sharma",
        degree: "MBBS, MD",
        timing: "9:00 AM - 1:00 PM",
        days: "Monday to Saturday",
        department: "General Medicine"
    },

    {
        id: "doctor2",
        name: "Dr. Priya Verma",
        degree: "MBBS, MD",
        timing: "2:00 PM - 6:00 PM",
        days: "Monday to Friday",
        department: "General Medicine"
    },

    {
        id: "doctor3",
        name: "Dr. Amit Kumar",
        degree: "MBBS, DM",
        timing: "10:00 AM - 2:00 PM",
        days: "Monday to Saturday",
        department: "Cardiology"
    },

    {
        id: "doctor4",
        name: "Dr. Neha Singh",
        degree: "MBBS, MS",
        timing: "9:00 AM - 12:00 PM",
        days: "Monday to Friday",
        department: "Orthopedics"
    },

    {
        id: "doctor5",
        name: "Dr. Anjali Gupta",
        degree: "MBBS, MD",
        timing: "11:00 AM - 3:00 PM",
        days: "Monday to Saturday",
        department: "Dermatology"
    }
];


// Display department information

const departmentNameElement =
    document.getElementById("departmentName");

if (departmentNameElement) {

    const params = new URLSearchParams(window.location.search);

    const department =
        params.get("department") || "General Medicine";

    departmentNameElement.textContent = department;

    document.getElementById("departmentHindi").textContent =
        departmentNamesHindi[department] || "";

    document.title = department + " - Hospital";


    // Display doctors for the selected department

    const doctorList = document.getElementById("doctorList");
    if (!doctorList)
    {
        console.error("doctorList element not found in HTML!");
    }

    const departmentDoctors = doctors.filter(function (doctor) {

        return doctor.department === department;

    });


    if (departmentDoctors.length === 0) {

        doctorList.textContent =
            "No doctors are available in this department yet.";

    } else {

        departmentDoctors.forEach(function (doctor) {

            const card = document.createElement("article");

            card.className = "doctor-card";


            const details = document.createElement("div");

            details.className = "doctor-details";


            const name = document.createElement("h3");

            name.textContent = doctor.name;


            const degree = document.createElement("p");

            degree.textContent = "Qualification: " + doctor.degree;


            const timing = document.createElement("p");

            timing.textContent = "Timing: " + doctor.timing;


            const days = document.createElement("p");

            days.textContent = "Available: " + doctor.days;


            details.append(name, degree, timing, days);


            const button = document.createElement("button");

            button.className = "submit-btn";

            button.textContent = "Book Appointment";

            button.addEventListener("click", function () {

                const url =
                    "booking.html?department=" +
                    encodeURIComponent(doctor.department) +
                    "&doctor=" +
                    encodeURIComponent(doctor.id);

                window.location.href = url;

            });


            card.append(details, button);

            doctorList.appendChild(card);

        });

    }


    // Placeholder for the real running token.
    // The backend will supply this value later.

    document.getElementById("liveToken").textContent = "--";

    document.getElementById("liveStatus").textContent =
        "Waiting for live token data from the server.";

}


// ------------------------------------
// BOOKING APPOINTMENT PAGE
// ------------------------------------

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    const params = new URLSearchParams(window.location.search);

    const department = params.get("department") || "";

    const doctorId = params.get("doctor") || "";

    const selectedDoctor = doctors.find(function (doctor) {

        return doctor.id === doctorId;

    });


    document.getElementById("bookingDepartment").textContent =
        department || "Not selected";

    document.getElementById("bookingDoctor").textContent =
        selectedDoctor ? selectedDoctor.name : "Not selected";


    const confirmationModal =
        document.getElementById("confirmationModal");


    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const patientName =
            document.getElementById("patientName").value.trim();

        const age =
            Number(document.getElementById("age").value);

        const gender =
            document.getElementById("gender").value;

        const mobile =
            document.getElementById("mobile").value;


        if (
            !patientName ||
            !Number.isInteger(age) ||
            age < 1 ||
            age > 120 ||
            !gender ||
            !/^[0-9]{10}$/.test(mobile)
        ) {

            alert("Please enter valid patient details.");

            return;

        }


        // DEMONSTRATION ONLY:
        // This is not a real or reserved hospital token.
        // The backend must generate the actual token.

        document.getElementById("assignedToken").textContent =
            "DEMO";

        document.getElementById("confirmationMessage").textContent =
            "This is a frontend demonstration only. " +
            "Your real token will be assigned after backend integration.";


        confirmationModal.style.display = "flex";

    });


    document.getElementById("closeConfirmation")
        .addEventListener("click", function () {

            confirmationModal.style.display = "none";

        });

}
// Open selected department

function openDepartment(department) {
    window.location.href =
        "departments.html?department=" +
        encodeURIComponent(department);
}