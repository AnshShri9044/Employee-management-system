const employee = [

  {
    id: 1,
    name: "Rahul Sharma",
    email: "employee1@example.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        fields: true,
        taskTitle: "Prepare Daily Report",
        taskDescription: "Create and submit the daily work progress report",
        taskDate: "2026-01-20",
        category: "Reporting"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        fields: true,
        taskTitle: "Update Client Data",
        taskDescription: "Update client information in the CRM system",
        taskDate: "2026-01-18",
        category: "Data Entry"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        fields: true,
        taskTitle: "Team Meeting",
        taskDescription: "Attend weekly team meeting",
        taskDate: "2026-01-22",
        category: "Meeting"
      }
    ]
  },

  {
    id: 2,
    name: "Priya Singh",
    email: "employee2@example.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        fields: true,
        taskTitle: "Fix Login Bug",
        taskDescription: "Resolve login authentication issue",
        taskDate: "2026-01-21",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        fields: true,
        taskTitle: "Code Review",
        taskDescription: "Review pull requests from team members",
        taskDate: "2026-01-19",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        fields: true,
        taskTitle: "Optimize API",
        taskDescription: "Improve API response time",
        taskDate: "2026-01-23",
        category: "Backend"
      }
    ]
  },

  {
    id: 3,
    name: "Aman Verma",
    email: "employee3@example.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        fields: true,
        taskTitle: "Design Dashboard",
        taskDescription: "Create UI design for dashboard",
        taskDate: "2026-01-21",
        category: "UI/UX"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        fields: true,
        taskTitle: "Update Icons",
        taskDescription: "Replace old icons with new SVG icons",
        taskDate: "2026-01-17",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        fields: true,
        taskTitle: "Responsive Fix",
        taskDescription: "Fix mobile responsiveness issues",
        taskDate: "2026-01-24",
        category: "UI/UX"
      }
    ]
  },

  {
    id: 4,
    name: "Neha Patel",
    email: "employee4@example.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        fields: true,
        taskTitle: "Server Monitoring",
        taskDescription: "Monitor server performance and uptime",
        taskDate: "2026-01-20",
        category: "IT Support"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        fields: true,
        taskTitle: "Backup Data",
        taskDescription: "Take weekly database backup",
        taskDate: "2026-01-18",
        category: "Maintenance"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        fields: true,
        taskTitle: "Security Check",
        taskDescription: "Perform basic security audit",
        taskDate: "2026-01-25",
        category: "Security"
      }
    ]
  },

  {
    id: 5,
    name: "Rohit Kumar",
    email: "employee5@example.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        fields: true,
        taskTitle: "Content Writing",
        taskDescription: "Write blog content for website",
        taskDate: "2026-01-22",
        category: "Content"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        fields: true,
        taskTitle: "SEO Update",
        taskDescription: "Update SEO keywords",
        taskDate: "2026-01-16",
        category: "Marketing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        fields: true,
        taskTitle: "Social Media Post",
        taskDescription: "Create scheduled social media post",
        taskDate: "2026-01-23",
        category: "Marketing"
      }
    ]
  }

];

const adminData = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employee));
  localStorage.setItem("admins", JSON.stringify(adminData));
};

export const getLocalStorage = () => {
  let employees = JSON.parse(localStorage.getItem("employees"));
  let admins = JSON.parse(localStorage.getItem("admins"));

  if (!employees || !admins) {
    setLocalStorage();
    employees = JSON.parse(localStorage.getItem("employees"));
    admins = JSON.parse(localStorage.getItem("admins"));
  }

  return { employees, admins };
};
