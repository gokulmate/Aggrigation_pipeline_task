
//Q1. Basic Filtering: Find employees from "Mumbai" with experience > 4 years
db.employees.aggregate([
  {
    $match: {
      location: "Mumbai",
      experience: { $gt: 4 }
    }
  }
]);
//Q2. Count by Department: Group employees by department & count total employees
db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      total_emp: { $sum: 1 }
    }
  }
]);
//Q3. Average Salary per Company: Show each company’s average salary & total employees
db.employees.aggregate([
  {
    $group: {
      _id: "$company",
      avgSalary: { $avg: "$salary" },
      totalEmployees: { $sum: 1 }
    }
  }
])
//Q4. Unique Locations per Department: Show unique locations for each department
db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      unique_location: { $addToSet: "$location" }
    }
  }
]);
//Q5. Highest Salary per Department: Find max salary per department
db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      max_salary: { $max: "$salary" }
    }
  }
]);
//Q6. Developer Role Analysis: Count total developers by role (sorted)
db.employees.aggregate([
  {
    $match: {
      department: "Developer"
    }
  },
  {
    $group: {
      _id: "$role",
      total_developers: { $sum: 1 }
    }
  },
  {
    $sort: {
      total_developers: -1
    }
  }
]);