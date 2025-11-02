

// an array of 5 intern objects
const interns = [
  { name: "Victor", 
    scores: [99, 96, 100, 98, 92] },
  { name: "Ada", 
    scores: [67, 73, 80, 75, 79] },
  { name: "Chika", 
    scores: [90, 95, 94, 96, 98] },
  { name: "Emeka", 
    scores: [55, 60, 58, 62, 59] },
  { name: "Ngozi", 
    scores: [82, 84, 88, 90, 86] }
];

// Function to calculate average scores
function calculateAverage(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return (total / scores.length).toFixed(2); // keep 2 decimal places
}

// Loop through the interns and log results
interns.forEach(intern => {
  const average = calculateAverage(intern.scores);
  console.log(`Intern: ${intern.name} | Average Score: ${average}`);
});

// Optional: Log overall info
console.log(" Gradebook calculation complete!");
