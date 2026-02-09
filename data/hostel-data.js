const hostelData = {
    Girls: {
        A: {
            "Floor 1": ["101", "102", "103"],
            "Floor 2": ["201", "202"]
        },
        B: {
            "Floor 1": ["111", "112"],
            "Floor 2": ["211", "212"]
        }
    },

    Boys: {
        A: {
            "Floor 1": ["001", "002"],
            "Floor 2": ["101", "102"]
        },
        B: {
            "Floor 1": ["011", "012"]
        }
    }
};
const categorySection = document.getElementById("categorySection");

room.addEventListener("change", function () {

    if (room.value !== "" &&
        complaintLevel.value === "Room Level") {

        categorySection.style.display = "block";
    } else {
        categorySection.style.display = "none";
    }

});

complaintLevel.addEventListener("change", function () {

    if (complaintLevel.value === "Floor Level (Common Area)") {
        roomSection.style.display = "none";
        categorySection.style.display = "none";
    } else {
        roomSection.style.display = "block";
    }

});
