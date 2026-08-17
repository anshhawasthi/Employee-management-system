localStorage.clear()
  
const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "e@e.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription: "Create a responsive login page for the employee portal.",
        taskDate: "2026-08-16",
        category: "Development"
      },
      {
        taskNo: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Employee Profile",
        taskDescription: "Add employee profile information and update functionality.",
        taskDate: "2026-08-14",
        category: "Profile"
      },
      {
        taskNo: 3,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Fix Dashboard UI",
        taskDescription: "Fix alignment and spacing issues on the dashboard.",
        taskDate: "2026-08-17",
        category: "UI/UX"
      },
      {
        taskNo: 4,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Integrate the employee data API with the dashboard.",
        taskDate: "2026-08-12",
        category: "Development"
      }
    ]
  },

  {
    id: 2,
    firstName: "Aman",
    email: "employee2@gmail.com",
    password: "123",
    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Database Schema",
        taskDescription: "Design the database structure for employee management.",
        taskDate: "2026-08-16",
        category: "Database"
      },
      {
        taskNo: 2,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Write SQL Queries",
        taskDescription: "Create SQL queries for employee records.",
        taskDate: "2026-08-18",
        category: "Database"
      },
      {
        taskNo: 3,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Database Testing",
        taskDescription: "Test database queries and check for errors.",
        taskDate: "2026-08-13",
        category: "Testing"
      }
    ]
  },

  {
    id: 3,
    firstName: "Rohit",
    email: "employee3@gmail.com",
    password: "123",

    taskCount: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Landing Page",
        taskDescription: "Create a modern landing page for the company website.",
        taskDate: "2026-08-16",
        category: "Frontend"
      },
      {
        taskNo: 2,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Add Navbar",
        taskDescription: "Create a responsive navigation bar.",
        taskDate: "2026-08-17",
        category: "Frontend"
      },
      {
        taskNo: 3,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Research UI Design",
        taskDescription: "Research modern dashboard UI designs.",
        taskDate: "2026-08-11",
        category: "UI/UX"
      },
      {
        taskNo: 4,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Mobile Optimization",
        taskDescription: "Optimize the website for mobile devices.",
        taskDate: "2026-08-10",
        category: "Frontend"
      }
    ]
  },

  {
    id: 4,
    firstName: "Vikas",
    email: "employee4@gmail.com",
    password: "123",

    taskCount: {
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Write Documentation",
        taskDescription: "Prepare technical documentation for the project.",
        taskDate: "2026-08-16",
        category: "Documentation"
      },
      {
        taskNo: 2,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Review Code",
        taskDescription: "Review the latest code changes and suggest improvements.",
        taskDate: "2026-08-17",
        category: "Development"
      },
      {
        taskNo: 3,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Team Meeting",
        taskDescription: "Attend the weekly development team meeting.",
        taskDate: "2026-08-15",
        category: "Meeting"
      },
      {
        taskNo: 4,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Project Planning",
        taskDescription: "Plan tasks for the upcoming development sprint.",
        taskDate: "2026-08-12",
        category: "Planning"
      },
      {
        taskNo: 5,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deploy Application",
        taskDescription: "Deploy the latest version of the application.",
        taskDate: "2026-08-09",
        category: "Deployment"
      }
    ]
  },

  {
    id: 5,
    firstName: "Arjun",
    email: "employee5@gmail.com",
    password: "123",
    taskCount: {
      active: 3,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Implement Authentication",
        taskDescription: "Implement login and logout functionality.",
        taskDate: "2026-08-16",
        category: "Backend"
      },
      {
        taskNo: 2,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create API Endpoints",
        taskDescription: "Create REST API endpoints for employee data.",
        taskDate: "2026-08-18",
        category: "Backend"
      },
      {
        taskNo: 3,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Test Login System",
        taskDescription: "Test authentication with different user accounts.",
        taskDate: "2026-08-14",
        category: "Testing"
      },
      {
        taskNo: 4,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Password Validation",
        taskDescription: "Fix validation issues in the login form.",
        taskDate: "2026-08-13",
        category: "Bug Fix"
      },
      {
        taskNo: 5,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Server Configuration",
        taskDescription: "Configure the development server for deployment.",
        taskDate: "2026-08-08",
        category: "DevOps"
      },
      {
        taskNo: 6,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Performance Optimization",
        taskDescription: "Improve application loading and API response time.",
        taskDate: "2026-08-19",
        category: "Performance"
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}
export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return{employees,admin}
}