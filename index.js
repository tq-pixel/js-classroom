const students = [`Mark`, `Brody`, `Alice`, `Wade`, `Brenner`, `Bob`, `Bryson`];

students.forEach((student, index) => {
    console.log(`${index + 1}.`, student.toUpperCase());
    console.log(`Hello ${student}! Welcome back to Class!`);
    console.log(`~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~`);
});