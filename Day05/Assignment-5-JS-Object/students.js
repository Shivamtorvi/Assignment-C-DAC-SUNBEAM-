// Student Management System using JavaScript Objects, Arrays and Array Methods

const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
  },
  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
  },
];

// 1. Display all student records
console.log("1. All student records:");
console.table(students);

// 2. Display only name, email and course using map()
const basicInfo = students.map(({ name, email, course }) => ({
  name,
  email,
  course,
}));
console.log("\n2. Name, email and course:");
console.table(basicInfo);

// 3. Students enrolled in the MERN Stack course using filter()
const mernStudents = students.filter((s) => s.course === "MERN Stack");
console.log("\n3. MERN Stack students:");
console.table(mernStudents);

// 4. Students who scored more than 75 marks using filter()
const topScorers = students.filter((s) => s.marks > 75);
console.log("\n4. Students with marks greater than 75:");
console.table(topScorers);

// 5. Find the student whose ID is 3 using find()
const student3 = students.find((s) => s.id === 3);
console.log("\n5. Student with ID 3:");
console.log(student3);

// 6. Sort students by marks in descending order using sort()
// (spread copies the array so the original order is not changed)
const sortedByMarks = [...students].sort((a, b) => b.marks - a.marks);
console.log("\n6. Students sorted by marks (descending):");
console.table(sortedByMarks);

// 7. Names of all students in uppercase using map()
const upperNames = students.map((s) => s.name.toUpperCase());
console.log("\n7. Names in uppercase:");
console.log(upperNames);
