
function predictDay() {

    const input = document.getElementById("dateInput").value;
    const result = document.getElementById("result");

    if (!input) {
        result.innerHTML = "⚠ Please select a date";
        return;
    }

    const date = new Date(input);

    const days = [
        "Sunday 🌞",
        "Monday 💼",
        "Tuesday 📘",
        "Wednesday 🚀",
        "Thursday 📚",
        "Friday 🎉",
        "Saturday 🛌"
    ];

    const dayName = days[date.getDay()];

    result.innerHTML = "That day is <br><span style='font-size:26px'>" + dayName + "</span>";
}
