const workoutForm = document.getElementById("workoutForm");
const workoutList = document.getElementById("workoutList");
const caloriesField = document.getElementById("calories");
const clearAllBtn = document.getElementById("clearAllBtn");

let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

// Calories burned per minute
const calorieRates = {
    Running: 10,
    Cycling: 8,
    Pushups: 7,
    Skipping: 12,
    Swimming: 9
};

// Auto calorie calculation
document.getElementById("duration").addEventListener("input", calculateCalories);
document.getElementById("exercise").addEventListener("change", calculateCalories);

function calculateCalories() {
    const exercise = document.getElementById("exercise").value;
    const duration = document.getElementById("duration").value;

    if (exercise && duration) {
        const calories = duration * calorieRates[exercise];
        caloriesField.value = calories;
    } else {
        caloriesField.value = "";
    }
}

// Add workout
workoutForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const exercise = document.getElementById("exercise").value;
    const duration = document.getElementById("duration").value;
    const calories = caloriesField.value;

    const workout = {
        exercise,
        duration,
        calories
    };

    workouts.push(workout);
    localStorage.setItem("workouts", JSON.stringify(workouts));

    displayWorkouts();
    updateChart();
    workoutForm.reset();
    caloriesField.value = "";
});

// Display workouts
function displayWorkouts() {
    workoutList.innerHTML = "";

    workouts.forEach((workout) => {
        const li = document.createElement("li");
        li.textContent = `${workout.exercise} - ${workout.duration} mins - ${workout.calories} cal`;
        workoutList.appendChild(li);
    });
}

// Chart Setup
const ctx = document.getElementById("progressChart").getContext("2d");

let chart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: [],
        datasets: [{
            label: "Calories Burned",
            data: [],
            backgroundColor: "#1f4037"
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// Update Chart
function updateChart() {
    chart.data.labels = workouts.map((w, index) => `Workout ${index + 1}`);
    chart.data.datasets[0].data = workouts.map(w => w.calories);
    chart.update();
}

// Remove All Records
clearAllBtn.addEventListener("click", function () {
    const confirmDelete = confirm("Are you sure you want to delete all records?");
    
    if (confirmDelete) {
        workouts = [];
        localStorage.removeItem("workouts");

        displayWorkouts();

        chart.data.labels = [];
        chart.data.datasets[0].data = [];
        chart.update();

        alert("All records removed successfully!");
    }
});

// Load saved data on page load
displayWorkouts();
updateChart();