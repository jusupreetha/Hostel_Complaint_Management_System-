document.addEventListener("DOMContentLoaded", function () {

/* ===== GET ELEMENTS ===== */

const hostelType = document.getElementById("hostelType");
const block = document.getElementById("block");
const floor = document.getElementById("floor");
const room = document.getElementById("room");

const complaintLevel = document.getElementById("complaintLevel");

const roomSection = document.getElementById("roomSection");
const categorySection = document.getElementById("categorySection");
const complaintCategory =document.getElementById("complaintCategory");

const otherIssueSection =document.getElementById("otherIssueSection");

const summarySection =
    document.getElementById("summarySection");

const summaryText =
    document.getElementById("summaryText");

/* ===== HOSTEL → BLOCK ===== */

hostelType.addEventListener("change", function () {

    // Reset all below fields
    block.innerHTML = '<option value="">Select Block</option>';
    floor.innerHTML = '<option value="">Select Floor</option>';
    room.innerHTML = '<option value="">Select Room</option>';

    block.disabled = true;
    floor.disabled = true;
    room.disabled = true;

    categorySection.style.display = "none";

    if (!hostelType.value) return;

    // Load blocks
    Object.keys(hostelData[hostelType.value]).forEach(b => {

        let option = document.createElement("option");
        option.value = b;
        option.textContent = "Block " + b;

        block.appendChild(option);
    });

    block.disabled = false;
    
});

/* ===== BLOCK → FLOOR ===== */

block.addEventListener("change", function () {

    floor.innerHTML = '<option value="">Select Floor</option>';
    room.innerHTML = '<option value="">Select Room</option>';

    floor.disabled = true;
    room.disabled = true;

    categorySection.style.display = "none";

    if (!block.value) return;

    Object.keys(hostelData[hostelType.value][block.value])
        .forEach(f => {

            let option = document.createElement("option");
            option.value = f;
            option.textContent = f;

            floor.appendChild(option);
        });

    floor.disabled = false;
    
});


/* ===== FLOOR → ROOM ===== */

floor.addEventListener("change", function () {

    room.innerHTML = '<option value="">Select Room</option>';
    room.disabled = true;

    categorySection.style.display = "none";
    otherIssueSection.style.display = "none";

    const selectedHostel = hostelType.value;
    const selectedBlock = block.value;
    const selectedFloor = floor.value;

    if (!selectedFloor) return;

    const rooms =
        hostelData[selectedHostel][selectedBlock][selectedFloor];

    rooms.forEach(function (r) {
        let option = document.createElement("option");
        option.value = r;
        option.textContent = r;
        room.appendChild(option);
    });

    room.disabled = false;
    
});



/* ===== COMPLAINT LEVEL LOGIC ===== */

complaintLevel.addEventListener("change", function () {

    // Floor level complaint
    if (complaintLevel.value === "Floor Level") {

        roomSection.style.display = "none";
        categorySection.style.display = "none";
    }
    else {
        // Room level complaint
        roomSection.style.display = "block";

        // show category only if room already selected
        if (room.value !== "") {
            categorySection.style.display = "block";
        }
    }
});


/* ===== ROOM → CATEGORY ===== */

room.addEventListener("change", function () {

    if (
        complaintLevel.value === "Room Level" &&
        room.value !== ""
    ) {
        categorySection.style.display = "block";
    }
    else {
        categorySection.style.display = "none";
    }
   
});

complaintCategory.addEventListener("change", function () {

    if (complaintCategory.value === "Others") {
        otherIssueSection.style.display = "block";
    } else {
        otherIssueSection.style.display = "none";
    }

});
function updateSummary() {

    if (!hostelType.value ||
        !block.value ||
        !floor.value) {
        summarySection.style.display = "none";
        return;
    }

    let summary =
        "Hostel : " + hostelType.value +
        " | Block : " + block.value +
        " | Floor : " + floor.value;

    if (complaintLevel.value === "Room Level" &&
        room.value !== "") {

        summary += " | Room : " + room.value;
    }

    if (complaintCategory.value !== "") {
        summary += " | Category : " + complaintCategory.value;
    }

    summaryText.innerText = summary;
    summarySection.style.display = "block";
}

[
    hostelType,
    block,
    floor,
    room,
    complaintLevel,
    complaintCategory
].forEach(element => {
    element.addEventListener("change", updateSummary);
});

const form = document.querySelector("form");
const successMessage =
    document.getElementById("successMessage");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const complaintID = "CMP" + Date.now();

    const complaintData = {
        id: complaintID,
        hostel: hostelType.value,
        block: block.value,
        floor: floor.value,
        room: room.value,
        category: complaintCategory.value || General,
        date: new Date().toLocaleDateString(),
        status: "Pending"
    };

    // Get existing complaints
    let complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    complaints.push(complaintData);

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    successMessage.innerHTML =
        "Complaint submitted successfully.<br>" +
        "Your Complaint ID: <strong>" +
        complaintID + "</strong>";

    successMessage.style.display = "block";

    form.reset();
});


});
