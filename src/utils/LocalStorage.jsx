const employees = [
  {
    "id": 1,
    "username": "Rahul",
    "email": "employee1@example.com",
    "password": "pass123",
    "taskNum": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Design login screen",
        "taskDescription": "Create responsive UI for login page using Figma.",
        "taskDate": "2024-10-15",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Review PR #45",
        "taskDescription": "Code review for authentication module pull request.",
        "taskDate": "2024-10-10",
        "category": "Development"
      }
    ]
  },
  {
    "id": 2,
    "username": "Sneha",
    "email": "employee2@example.com",
    "password": "pass456",
    "taskNum": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Fix API timeout issue",
        "taskDescription": "Investigate and resolve backend timeout errors on user endpoints.",
        "taskDate": "2024-10-14",
        "category": "Development"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Write unit tests",
        "taskDescription": "Add Jest tests for payment service module.",
        "taskDate": "2024-10-16",
        "category": "Testing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": true,
        "taskTitle": "Deploy to staging",
        "taskDescription": "Deployment failed due to missing environment variables.",
        "taskDate": "2024-10-12",
        "category": "Deployment"
      }
    ]
  },
  {
    "id": 3,
    "username": "Amit",
    "email": "employee3@example.com",
    "password": "pass789",
    "taskNum": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Update documentation",
        "taskDescription": "Revise API docs for new v2 endpoints.",
        "taskDate": "2024-10-13",
        "category": "Documentation"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Client demo prep",
        "taskDescription": "Prepare slides and live demo for client presentation.",
        "taskDate": "2024-10-09",
        "category": "Meeting"
      }
    ]
  },
  {
    "id": 4,
    "username": "Priya",
    "email": "employee4@example.com",
    "password": "pass000",
    "taskNum": {
      "active": 2,
      "newTask": 1,
      "completed": 0,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Optimize database queries",
        "taskDescription": "Profile and refactor slow SQL queries in user module.",
        "taskDate": "2024-10-17",
        "category": "Development"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Test latest build",
        "taskDescription": "Run regression tests on QA build before release.",
        "taskDate": "2024-10-08",
        "category": "QA"
      }
    ]
  },
  {
    "id": 5,
    "username": "Anita",
    "email": "employee5@example.com",
    "password": "pass999",
    "taskNum": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Onboard new hire",
        "taskDescription": "Conduct orientation and setup dev environment for new team member.",
        "taskDate": "2024-10-05",
        "category": "HR"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Implement dark mode toggle",
        "taskDescription": "Add theme switcher with localStorage persistence.",
        "taskDate": "2024-10-18",
        "category": "Design"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Monitor server logs",
        "taskDescription": "Check for anomalies or errors in production logs daily.",
        "taskDate": "2024-10-11",
        "category": "Operations"
      }
    ]
  }
];

const admin=[
    {
  "id": "admin_001",
  "username": "Wafiq_Admin",
  "email": "admin@company.com",
  "password": "SecurePass123!"
}
];
export const saveToLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees));
  localStorage.setItem('admin', JSON.stringify(admin));
};

export const getFromLocalStorage = () => {
  const employees = localStorage.getItem('employees');
  const admin = localStorage.getItem('admin');

  return {
    employees: employees ? JSON.parse(employees) : [],
    admin: admin ? JSON.parse(admin) : []
  };
};

