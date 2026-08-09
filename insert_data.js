// Switch to zen_class database
use zen_class;

// 1. users
db.users.insertMany([
  { user_id: 1, name: "Sakthi", email: "sakthi@example.com", mentor_id: 1 },
  { user_id: 2, name: "John", email: "john@example.com", mentor_id: 2 },
  { user_id: 3, name: "Doe", email: "doe@example.com", mentor_id: 1 },
  { user_id: 4, name: "Alice", email: "alice@example.com", mentor_id: 3 },
  { user_id: 5, name: "Bob", email: "bob@example.com", mentor_id: 2 }
]);

// 2. codekata
db.codekata.insertMany([
  { user_id: 1, problems_solved: 50 },
  { user_id: 2, problems_solved: 120 },
  { user_id: 3, problems_solved: 30 },
  { user_id: 4, problems_solved: 80 },
  { user_id: 5, problems_solved: 10 }
]);

// 3. attendance
db.attendance.insertMany([
  { user_id: 1, date: new ISODate("2020-10-16"), status: "Present" },
  { user_id: 2, date: new ISODate("2020-10-16"), status: "Absent" },
  { user_id: 3, date: new ISODate("2020-10-18"), status: "Present" },
  { user_id: 4, date: new ISODate("2020-10-25"), status: "Absent" },
  { user_id: 5, date: new ISODate("2020-10-25"), status: "Absent" }
]);

// 4. topics
db.topics.insertMany([
  { topic_id: 1, topic_name: "HTML Basics", date: new ISODate("2020-10-05") },
  { topic_id: 2, topic_name: "CSS Flexbox", date: new ISODate("2020-10-12") },
  { topic_id: 3, topic_name: "JS Functions", date: new ISODate("2020-10-20") },
  { topic_id: 4, topic_name: "React Hooks", date: new ISODate("2020-11-05") }
]);

// 5. tasks
db.tasks.insertMany([
  { task_id: 1, task_name: "Build a landing page", date: new ISODate("2020-10-10"), user_id: 1, submitted: true },
  { task_id: 2, task_name: "CSS Grid layout", date: new ISODate("2020-10-15"), user_id: 2, submitted: false },
  { task_id: 3, task_name: "JS Calculator", date: new ISODate("2020-10-22"), user_id: 4, submitted: false },
  { task_id: 4, task_name: "React Todo App", date: new ISODate("2020-11-10"), user_id: 5, submitted: true }
]);

// 6. company_drives
db.company_drives.insertMany([
  { drive_id: 1, company_name: "Google", date: new ISODate("2020-10-10"), students_appeared: [1, 2] },
  { drive_id: 2, company_name: "Amazon", date: new ISODate("2020-10-18"), students_appeared: [1, 3, 4] },
  { drive_id: 3, company_name: "Microsoft", date: new ISODate("2020-10-26"), students_appeared: [2, 5] },
  { drive_id: 4, company_name: "Meta", date: new ISODate("2020-11-02"), students_appeared: [1, 5] }
]);

// 7. mentors
db.mentors.insertMany([
  { mentor_id: 1, mentor_name: "Raghav", mentee_count: 20 },
  { mentor_id: 2, mentor_name: "Sanjay", mentee_count: 12 },
  { mentor_id: 3, mentor_name: "Priya", mentee_count: 18 }
]);
