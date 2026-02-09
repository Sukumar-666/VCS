// ---------- State & Mock Data ----------

const appState = {
    user: {
      name: "Demo User",
      email: "",
      role: "Frontend Developer",
      experience: "Beginner",
      company: "NeoTech Labs",
      careerProgress: 0.2,
      communicationScore: 0.68,
      reliabilityScore: 0.74,
      problemSolvingScore: 0.65,
      collaborationScore: 0.72,
      completedTasks: 0,
      streakDays: 1,
      skillPoints: 150
    },
    sprintTask: null,
    tasks: [],
    skillPath: [],
    interview: {
      currentQuestion: null,
      totalAnswered: 0,
      avgScore: 0,
      timePracticed: 0,
      scores: [75, 82, 68, 90, 78]
    },
    burnout: {
      stress: 0.25,
      stressPattern: [0.2, 0.3, 0.4, 0.35, 0.25, 0.3, 0.2]
    },
    mentorChat: [],
    notifications: [
      { id: 1, title: "Code review requested", time: "10 min ago", icon: "code", read: false },
      { id: 2, title: "Team meeting in 30 mins", time: "25 min ago", icon: "calendar", read: false }
    ]
  };
  
  const managerMessages = [
    "Today, focus on one user journey and make it delightful. Small improvements compound over time.",
    "Think like a product engineer: what problem are you really solving? Start with the 'why'.",
    "Small, consistent progress beats weekend marathons of coding. What's the smallest next step?",
    "Ship a small slice today, then iterate with feedback tomorrow. Perfection is the enemy of progress.",
    "Your code is a love letter to your future self. Write it with care and clarity.",
    "Today's challenge: can you simplify something that feels complex? Elegance emerges from constraints."
  ];
  
  const managerHints = [
    "Commit to a clear definition of done before starting a task.",
    "Write UI copy that sounds like a real product, not a placeholder.",
    "Name variables as if your future team will read them – because they will.",
    "Prefer clarity over cleverness in both code and design.",
    "Take 5 minutes to document a tricky piece of logic you just wrote.",
    "Before asking for help, articulate what you've tried and what you expect to happen."
  ];
  
  const mockSprintTasks = [
    {
      id: 1,
      title: "Redesign onboarding card for Skill Path",
      description: "Create a responsive card that explains the Beginner track clearly on mobile and desktop. Focus on accessibility and clear visual hierarchy.",
      priority: "high",
      deadlineHours: 4,
      type: "feature",
      points: 50
    },
    {
      id: 2,
      title: "Fix broken spacing in Interview panel",
      description: "Align question text and input area for a balanced layout across breakpoints. Ensure proper padding and margin consistency.",
      priority: "medium",
      deadlineHours: 6,
      type: "bug",
      points: 30
    },
    {
      id: 3,
      title: "Implement dark mode toggle",
      description: "Add a theme switcher that persists user preference across sessions. Respect OS preference by default.",
      priority: "medium",
      deadlineHours: 8,
      type: "feature",
      points: 60
    },
    {
      id: 4,
      title: "Optimize dashboard loading performance",
      description: "Reduce initial bundle size by implementing code splitting for dashboard components.",
      priority: "high",
      deadlineHours: 12,
      type: "improvement",
      points: 80
    }
  ];
  
  const initialTasks = [
    {
      id: 1,
      title: "Implement sprint task card UI",
      description: "Create responsive cards for sprint tasks with priority indicators",
      status: "todo",
      priority: "high",
      type: "feature",
      assignee: "You",
      storyPoints: 3
    },
    {
      id: 2,
      title: "Fix code editor overflow bug",
      description: "Code editor shows horizontal scroll on mobile devices",
      status: "todo",
      priority: "medium",
      type: "bug",
      assignee: "You",
      storyPoints: 2
    },
    {
      id: 3,
      title: "Refine mentor messaging tone",
      description: "Adjust AI responses to be more encouraging and actionable",
      status: "in-progress",
      priority: "low",
      type: "improvement",
      assignee: "You",
      storyPoints: 5
    },
    {
      id: 4,
      title: "Add burnout warning banner",
      description: "Create a subtle warning system when stress levels are too high",
      status: "done",
      priority: "medium",
      type: "feature",
      assignee: "You",
      storyPoints: 3
    },
    {
      id: 5,
      title: "Update documentation for new API",
      description: "Document the new authentication endpoints",
      status: "todo",
      priority: "low",
      type: "documentation",
      assignee: "Taylor S",
      storyPoints: 2
    }
  ];
  
  const skillPathTemplates = {
    "Frontend Developer": [
      { label: "HTML structure & semantics", stage: "Beginner", description: "Master semantic HTML5 elements", completed: true },
      { label: "Modern CSS & responsive design", stage: "Beginner", description: "Flexbox, Grid, and responsive units", completed: true },
      { label: "JavaScript essentials", stage: "Beginner", description: "ES6+, DOM manipulation, async/await", completed: false },
      { label: "Component-based UI thinking", stage: "Intermediate", description: "React/Vue components and state", completed: false },
      { label: "Accessibility & design systems", stage: "Intermediate", description: "WCAG, ARIA, consistent components", completed: false },
      { label: "Performance & debugging", stage: "Graduate", description: "Lighthouse, DevTools, optimization", completed: false }
    ],
    "Backend Developer": [
      { label: "HTTP & REST fundamentals", stage: "Beginner", description: "HTTP methods, status codes, REST principles", completed: true },
      { label: "Data models & persistence", stage: "Beginner", description: "Database design, SQL/NoSQL basics", completed: true },
      { label: "APIs & authentication", stage: "Intermediate", description: "JWT, OAuth, API design patterns", completed: false },
      { label: "Scaling & reliability basics", stage: "Intermediate", description: "Caching, load balancing, monitoring", completed: false },
      { label: "Observability & monitoring", stage: "Graduate", description: "Logging, metrics, distributed tracing", completed: false }
    ],
    "Full Stack Developer": [
      { label: "End-to-end web fundamentals", stage: "Beginner", description: "Full stack architecture overview", completed: true },
      { label: "Connecting frontend & backend", stage: "Beginner", description: "API integration, state management", completed: true },
      { label: "State management & data flow", stage: "Intermediate", description: "Global state, caching strategies", completed: false },
      { label: "CI/CD & deployment basics", stage: "Intermediate", description: "Git workflows, testing, deployment", completed: false },
      { label: "Architecting small systems", stage: "Graduate", description: "System design for small applications", completed: false }
    ],
    "UI/UX Designer": [
      { label: "Design fundamentals", stage: "Beginner", description: "Color theory, typography, layout", completed: true },
      { label: "User research basics", stage: "Beginner", description: "Interviews, personas, user journeys", completed: true },
      { label: "Prototyping & wireframing", stage: "Intermediate", description: "Figma/Sketch, interactive prototypes", completed: false },
      { label: "Design systems", stage: "Intermediate", description: "Component libraries, design tokens", completed: false },
      { label: "UX writing & microcopy", stage: "Graduate", description: "Tone, voice, clear communication", completed: false }
    ],
    "Product Manager": [
      { label: "Product discovery", stage: "Beginner", description: "Problem identification, user interviews", completed: true },
      { label: "Roadmapping basics", stage: "Beginner", description: "Prioritization, feature planning", completed: true },
      { label: "Stakeholder management", stage: "Intermediate", description: "Communication, expectation setting", completed: false },
      { label: "Metrics & analytics", stage: "Intermediate", description: "OKRs, KPIs, data-driven decisions", completed: false },
      { label: "Go-to-market strategy", stage: "Graduate", description: "Launch planning, user adoption", completed: false }
    ]
  };
  
  const interviewQuestions = {
    startup: [
      {
        question: "Describe a time you shipped something scrappy but valuable. What trade-offs did you make?",
        type: "Behavioral",
        difficulty: "Medium",
        hint: "Focus on the business impact, not just the technical details."
      },
      {
        question: "How would you validate whether a new feature is worth building?",
        type: "Product",
        difficulty: "Medium",
        hint: "Consider user feedback, metrics, and business goals."
      },
      {
        question: "If you joined a 5-person team, what would your first 30 days look like?",
        type: "Cultural",
        difficulty: "Easy",
        hint: "Think about learning, contributing, and building relationships."
      }
    ],
    product: [
      {
        question: "How do you decide when to refactor versus ship as is?",
        type: "Technical",
        difficulty: "Hard",
        hint: "Consider technical debt, user impact, and team velocity."
      },
      {
        question: "Explain a trade-off you made between UX and technical constraints.",
        type: "Design",
        difficulty: "Medium",
        hint: "Be honest about constraints and how you navigated them."
      },
      {
        question: "Walk me through how you'd instrument analytics for a new feature.",
        type: "Analytical",
        difficulty: "Medium",
        hint: "Think about what success looks like and how to measure it."
      }
    ],
    mnc: [
      {
        question: "How do you collaborate across large, distributed teams?",
        type: "Collaboration",
        difficulty: "Medium",
        hint: "Focus on communication tools and processes."
      },
      {
        question: "Describe a time you worked within strict process or compliance rules.",
        type: "Process",
        difficulty: "Hard",
        hint: "Highlight how you maintained productivity within constraints."
      },
      {
        question: "How do you ensure code quality at scale in a large codebase?",
        type: "Technical",
        difficulty: "Hard",
        hint: "Think about testing, code reviews, and automation."
      }
    ],
    faang: [
      {
        question: "Design a URL shortening service like TinyURL.",
        type: "System Design",
        difficulty: "Hard",
        hint: "Start with requirements, then discuss scaling considerations."
      },
      {
        question: "Find the longest substring without repeating characters.",
        type: "Algorithm",
        difficulty: "Medium",
        hint: "Consider using a sliding window approach."
      },
      {
        question: "How would you design the Facebook news feed?",
        type: "System Design",
        difficulty: "Hard",
        hint: "Think about ranking, personalization, and real-time updates."
      }
    ]
  };
  
  const mentorResponses = [
    "This is a strong direction. As a next step, make your assumptions explicit in comments or documentation.",
    "You're thinking like a real product engineer. Now, see if you can remove one moving piece while keeping behavior the same.",
    "Notice where you feel stuck or bored – that's where tiny experiments often unlock new energy.",
    "Your pace is fine. Focus on sustainability: short bursts of deep work, followed by deliberate rest.",
    "Good question! Let me reframe it: what's the smallest version of this that would still be valuable?",
    "I notice you're focusing on implementation details. Step back and consider the user's goal first.",
    "That approach works, but there's a simpler pattern here. Look for common abstractions.",
    "You're learning fast. Remember to celebrate small wins along the way – they add up."
  ];
  
  const growthInsightsPool = [
    "You're building a habit of documenting decisions, not just code.",
    "Your recent work shows better separation between layout and logic.",
    "You've started considering non-happy paths in your UX flows.",
    "You're asking clearer questions – a key meta-skill for engineering.",
    "You're balancing learning new tools with consolidating fundamentals.",
    "Your code reviews show increasing attention to edge cases.",
    "You're getting faster at debugging common issues.",
    "You're developing a good sense for when to ask for help vs. push through."
  ];
  
  const projectHistoryData = [
    {
      title: "SkillVerse AI – Virtual Career Simulator",
      role: "Frontend & UX",
      duration: "2 months",
      impact: "Designed and built a responsive, multi-panel dashboard simulating end-to-end career workflows. Increased user engagement by 40%.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
    },
    {
      title: "Interview Mastery Sandbox",
      role: "Product Engineer",
      duration: "1 month",
      impact: "Implemented mock interview flows with dynamic feedback loops and scoring. Used by 500+ students for interview prep.",
      technologies: ["JavaScript", "Local Storage", "UI/UX", "Algorithms"]
    },
    {
      title: "Code Playground Prototype",
      role: "Frontend Developer",
      duration: "3 weeks",
      impact: "Built a client-side code execution environment with syntax highlighting and error handling.",
      technologies: ["CodeMirror", "JavaScript", "Sandboxing"]
    }
  ];
  
  // ---------- DOM Helper ----------
  
  function $(id) {
    return document.getElementById(id);
  }
  
  // ---------- Initialization ----------
  
  document.addEventListener("DOMContentLoaded", () => {
    wireAuth();
    wireNavigation();
    wireDashboard();
    wireBoard();
    wirePlayground();
    wireInterview();
    wireMentor();
    wireWellness();
    wireProfile();
    wireEmployerView();
    wireModals();
  
    // Initialize with mock data
    appState.tasks = JSON.parse(JSON.stringify(initialTasks));
    pickSprintTask();
    
    // Initialize charts
    initializeCharts();
    
    // Show welcome toast
    setTimeout(() => {
      showToast("Welcome to SkillVerse AI! Your virtual career journey begins now.");
    }, 1000);
  });
  
  // ---------- Authentication ----------
  
  function wireAuth() {
    const authView = $("authView");
    const mainApp = $("mainApp");
    const loginTab = $("loginTab");
    const signupTab = $("signupTab");
    const nameField = $("nameField");
    const authForm = $("authForm");
    const authSubmitBtn = $("authSubmitBtn");
    const logoutBtn = $("logoutBtn");
  
    loginTab.addEventListener("click", () => {
      loginTab.classList.add("active");
      signupTab.classList.remove("active");
      nameField.classList.add("hidden");
      authSubmitBtn.textContent = "Login & Enter Simulator";
    });
  
    signupTab.addEventListener("click", () => {
      signupTab.classList.add("active");
      loginTab.classList.remove("active");
      nameField.classList.remove("hidden");
      authSubmitBtn.textContent = "Create Mock Account";
    });
  
    authForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("fullName").value.trim() || "Demo User";
      const email = $("email").value.trim() || "user@skillverse.ai";
      const role = $("role").value;
      const experience = $("experience").value;
  
      appState.user = {
        ...appState.user,
        name,
        email,
        role,
        experience,
        careerProgress: experience === "Graduate" ? 0.8 : experience === "Intermediate" ? 0.45 : 0.2,
        completedTasks: experience === "Graduate" ? 24 : experience === "Intermediate" ? 12 : 0,
        streakDays: experience === "Graduate" ? 14 : experience === "Intermediate" ? 7 : 1,
        skillPoints: experience === "Graduate" ? 450 : experience === "Intermediate" ? 250 : 150
      };
  
      updateUserUI();
      buildSkillPath();
      renderSkillPath();
      renderBoard();
      updateProfile();
      updateEmployerView();
      updateWellnessUI();
      updateDashboardStats();
  
      authView.classList.add("hidden");
      mainApp.classList.remove("hidden");
      
      showToast(`Welcome to SkillVerse AI, ${name}! Your ${experience.toLowerCase()} ${role.toLowerCase()} journey begins now.`);
    });
  
    logoutBtn.addEventListener("click", () => {
      mainApp.classList.add("hidden");
      authView.classList.remove("hidden");
      showToast("Logged out successfully. Come back soon!");
    });
  }
  
  function updateUserUI() {
    const { name, role, experience, company, careerProgress, completedTasks, streakDays, skillPoints } = appState.user;
    
    // Update user info
    $("userNameLabel").textContent = name;
    $("userRoleLabel").textContent = `${role} · ${experience}`;
    $("userCompanyLabel").textContent = `${company} · ${experience} ${role}`;
    
    // Update avatar
    const avatar = name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    $("userAvatar").textContent = avatar;
    $("profileAvatar").textContent = avatar;
    $("profileName").textContent = name;
    $("profileTitle").textContent = `${role} · ${experience}`;
    
    // Update career progress
    const progressPercent = Math.round(careerProgress * 100);
    $("careerBarFill").style.width = `${progressPercent}%`;
    
    let stageLabel = "Intern";
    if (careerProgress >= 0.75) stageLabel = "Lead";
    else if (careerProgress >= 0.5) stageLabel = "Senior";
    else if (careerProgress >= 0.3) stageLabel = "Developer";
    
    $("careerStageLabel").textContent = stageLabel;
    $("employerLevel").textContent = stageLabel;
    
    // Update skill path label
    const pathLabel = `${role} · ${experience} Track`;
    $("skillPathLabel").textContent = pathLabel;
    
    // Update path progress
    $("pathProgressFill").style.width = `${progressPercent}%`;
    $("pathProgressText").textContent = `${progressPercent}% Complete`;
    
    // Update dashboard stats
    $("completedTasks").textContent = completedTasks;
    $("streakDays").textContent = streakDays;
    $("skillPoints").textContent = skillPoints;
  }
  
  // ---------- Dashboard ----------
  
  function wireDashboard() {
    $("startSprintBtn").addEventListener("click", () => {
      if (!appState.sprintTask) return;
      showToast("Task marked as in progress. Good start!");
      appendManagerMessage("Nice. I've moved it to In-Progress. Remember to break it down into smaller steps if it feels overwhelming.");
      adjustStress(0.05);
    });
  
    $("completeSprintBtn").addEventListener("click", () => {
      if (!appState.sprintTask) return;
      
      // Update user stats
      appState.user.completedTasks += 1;
      appState.user.skillPoints += appState.sprintTask.points || 30;
      appState.user.streakDays += 1;
      
      showToast(`Task completed! +${appState.sprintTask.points || 30} skill points earned.`);
      appendManagerMessage("Great job – log what you learned before jumping into the next ticket. Reflection turns experience into expertise.");
      
      bumpCareerProgress(0.05);
      adjustStress(-0.02);
      
      // Update UI
      updateUserUI();
      updateDashboardStats();
      
      // Pick new task
      pickSprintTask();
    });
  
    // Initialize manager messages
    updateManagerMessages();
  }
  
  function updateManagerMessages() {
    const randomMessage = sample(managerMessages);
    $("managerMessage").textContent = randomMessage;
  
    const hintsUl = $("managerHints");
    hintsUl.innerHTML = "";
    sampleMany(managerHints, 3).forEach((hint) => {
      const li = document.createElement("li");
      li.textContent = hint;
      hintsUl.appendChild(li);
    });
  }
  
  function updateDashboardStats() {
    $("completedTasks").textContent = appState.user.completedTasks;
    $("streakDays").textContent = appState.user.streakDays;
    $("skillPoints").textContent = appState.user.skillPoints;
    $("notificationCount").textContent = appState.notifications.filter(n => !n.read).length;
  }
  
  function pickSprintTask() {
    appState.sprintTask = sample(mockSprintTasks);
    renderSprintTask();
  }
  
  function renderSprintTask() {
    const container = $("sprintTaskBody");
    const deadlineLabel = $("sprintDeadline");
    const task = appState.sprintTask;
    
    if (!task) {
      container.textContent = "No task assigned. Refresh the page to get a new sprint card.";
      return;
    }
  
    container.innerHTML = "";
    
    const title = document.createElement("h3");
    title.textContent = task.title;
  
    const desc = document.createElement("p");
    desc.textContent = task.description;
  
    const meta = document.createElement("div");
    meta.className = "sprint-meta";
  
    const priority = document.createElement("span");
    priority.className = "pill priority-" + (task.priority === "high" ? "high" : task.priority === "medium" ? "med" : "low");
    priority.textContent = `Priority · ${task.priority.toUpperCase()}`;
  
    const type = document.createElement("span");
    type.className = "pill " + (task.type === "bug" ? "task-type-bug" : task.type === "feature" ? "task-type-feature" : "task-type-improvement");
    type.textContent = task.type === "bug" ? "Bug Report" : task.type === "feature" ? "Feature Request" : "Improvement";
  
    const points = document.createElement("span");
    points.className = "pill pill-soft";
    points.innerHTML = `<i class="fas fa-star"></i> ${task.points || 30} points`;
  
    meta.appendChild(priority);
    meta.appendChild(type);
    meta.appendChild(points);
  
    container.appendChild(title);
    container.appendChild(desc);
    container.appendChild(meta);
  
    deadlineLabel.textContent = `Due in ${task.deadlineHours}h`;
  }
  
  function appendManagerMessage(message) {
    $("managerMessage").textContent = message;
  }
  
  // ---------- Skill Path ----------
  
  function buildSkillPath() {
    const { role, experience } = appState.user;
    const template = skillPathTemplates[role] || [];
    const levels = { Beginner: 0, Intermediate: 1, Graduate: 2, Junior: 0 };
    const userLevel = levels[experience] ?? 0;
  
    appState.skillPath = template.map((item, index) => {
      const itemLevel = levels[item.stage] || 0;
      const isUnlocked = itemLevel <= userLevel || index <= 1;
      const isCompleted = item.completed || (itemLevel < userLevel);
      
      return {
        ...item,
        unlocked: isUnlocked,
        completed: isCompleted
      };
    });
  }
  
  function renderSkillPath() {
    const container = $("skillTree");
    container.innerHTML = "";
    
    appState.skillPath.forEach((skill, idx) => {
      const row = document.createElement("div");
      row.className = "skill-item";
      
      if (skill.unlocked) row.classList.add("unlocked");
      if (skill.completed) row.classList.add("completed");
      
      const leftSection = document.createElement("div");
      leftSection.style.display = "flex";
      leftSection.style.alignItems = "center";
      leftSection.style.gap = "12px";
      leftSection.style.flex = "1";
      
      const number = document.createElement("div");
      number.style.width = "24px";
      number.style.height = "24px";
      number.style.borderRadius = "50%";
      number.style.background = skill.unlocked ? (skill.completed ? "var(--color-primary)" : "var(--color-accent)") : "var(--color-border)";
      number.style.color = skill.unlocked ? "white" : "var(--color-muted)";
      number.style.display = "flex";
      number.style.alignItems = "center";
      number.style.justifyContent = "center";
      number.style.fontSize = "0.8rem";
      number.style.fontWeight = "600";
      number.textContent = idx + 1;
      
      const textSection = document.createElement("div");
      
      const title = document.createElement("div");
      title.className = "skill-title";
      title.textContent = skill.label;
      
      const desc = document.createElement("div");
      desc.style.fontSize = "0.85rem";
      desc.style.color = "var(--color-muted)";
      desc.style.marginTop = "4px";
      desc.textContent = skill.description;
      
      textSection.appendChild(title);
      textSection.appendChild(desc);
      
      leftSection.appendChild(number);
      leftSection.appendChild(textSection);
      
      const meta = document.createElement("div");
      meta.className = "skill-meta";
  
      const stage = document.createElement("span");
      stage.className = "pill pill-soft";
      stage.textContent = skill.stage;
  
      const lock = document.createElement("span");
      lock.className = "skill-lock";
      
      if (skill.completed) {
        lock.classList.add("completed");
        lock.textContent = "Completed";
      } else if (skill.unlocked) {
        lock.classList.add("unlocked");
        lock.textContent = "In Progress";
      } else {
        lock.classList.add("locked");
        lock.textContent = "Locked";
      }
  
      meta.appendChild(stage);
      meta.appendChild(lock);
  
      row.appendChild(leftSection);
      row.appendChild(meta);
  
      container.appendChild(row);
    });
    
    // Reset path button
    $("resetPathBtn").addEventListener("click", () => {
      if (confirm("Reset your skill path progress? This will mark all skills as incomplete.")) {
        appState.skillPath.forEach(skill => {
          skill.completed = false;
        });
        renderSkillPath();
        showToast("Skill path progress reset. Time to practice!");
      }
    });
  }
  
  // ---------- Company Simulation Board ----------
  
  function wireBoard() {
    renderBoard();
    
    // Add task button
    $("addTaskBtn").addEventListener("click", () => {
      $("taskModal").classList.remove("hidden");
    });
  }
  
  function renderBoard() {
    const todoCol = $("todoColumn");
    const inProgCol = $("inProgressColumn");
    const doneCol = $("doneColumn");
  
    todoCol.innerHTML = "";
    inProgCol.innerHTML = "";
    doneCol.innerHTML = "";
  
    let todo = 0, inProg = 0, done = 0;
  
    appState.tasks.forEach((task) => {
      const card = document.createElement("div");
      card.className = "task-card";
      card.draggable = true;
      card.dataset.taskId = task.id;
      
      card.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", task.id.toString());
      });
  
      const header = document.createElement("div");
      header.className = "task-header";
  
      const title = document.createElement("div");
      title.className = "task-title";
      title.textContent = task.title;
  
      const typePill = document.createElement("span");
      typePill.className = "pill " + (
        task.type === "bug" ? "task-type-bug" : 
        task.type === "feature" ? "task-type-feature" : 
        "task-type-improvement"
      );
      typePill.textContent = task.type === "bug" ? "Bug" : 
                            task.type === "feature" ? "Feature" : 
                            task.type === "improvement" ? "Improvement" : "Docs";
  
      header.appendChild(title);
      header.appendChild(typePill);
  
      const description = document.createElement("div");
      description.className = "small muted";
      description.style.margin = "8px 0";
      description.textContent = task.description.substring(0, 60) + "...";
  
      const footer = document.createElement("div");
      footer.className = "task-footer";
  
      const priority = document.createElement("span");
      priority.className = "pill priority-" + (
        task.priority === "high" ? "high" : 
        task.priority === "medium" ? "med" : "low"
      );
      priority.textContent = task.priority.toUpperCase();
  
      const assignee = document.createElement("span");
      assignee.className = "small muted";
      assignee.textContent = task.assignee;
  
      const moveBtn = document.createElement("button");
      moveBtn.className = "task-move-btn";
      moveBtn.textContent = task.status === "todo" ? "Start →" : 
                           task.status === "in-progress" ? "Complete →" : "✓ Done";
      moveBtn.disabled = task.status === "done";
      moveBtn.addEventListener("click", () => moveTask(task.id));
  
      footer.appendChild(priority);
      footer.appendChild(assignee);
      footer.appendChild(moveBtn);
  
      card.appendChild(header);
      card.appendChild(description);
      card.appendChild(footer);
  
      // Add drag and drop
      [todoCol, inProgCol, doneCol].forEach(column => {
        column.addEventListener("dragover", (e) => {
          e.preventDefault();
          column.style.backgroundColor = "var(--color-primary-soft)";
        });
        
        column.addEventListener("dragleave", () => {
          column.style.backgroundColor = "";
        });
        
        column.addEventListener("drop", (e) => {
          e.preventDefault();
          column.style.backgroundColor = "";
          const taskId = e.dataTransfer.getData("text/plain");
          const task = appState.tasks.find(t => t.id.toString() === taskId);
          if (task) {
            const newStatus = column.id === "todoColumn" ? "todo" :
                            column.id === "inProgressColumn" ? "in-progress" : "done";
            task.status = newStatus;
            renderBoard();
            showToast(`Task moved to ${newStatus.replace("-", " ")}`);
          }
        });
      });
  
      if (task.status === "todo") {
        todoCol.appendChild(card);
        todo++;
      } else if (task.status === "in-progress") {
        inProgCol.appendChild(card);
        inProg++;
      } else {
        doneCol.appendChild(card);
        done++;
      }
    });
  
    $("todoCount").textContent = todo;
    $("inProgressCount").textContent = inProg;
    $("doneCount").textContent = done;
  }
  
  function moveTask(id) {
    const task = appState.tasks.find((t) => t.id === id);
    if (!task) return;
    
    if (task.status === "todo") {
      task.status = "in-progress";
      showToast("Task started. Good luck!");
      appendManagerMessage("Good call. Keep the in-progress column small to stay focused.");
      adjustStress(0.08);
    } else if (task.status === "in-progress") {
      task.status = "done";
      appState.user.completedTasks += 1;
      appState.user.skillPoints += 25;
      showToast("Task completed! +25 skill points");
      appendManagerMessage("Nice ship. Take 2 minutes to write what you'd do differently next time.");
      bumpCareerProgress(0.04);
      adjustStress(-0.03);
      updateUserUI();
    }
    
    renderBoard();
    updateProfile();
    updateEmployerView();
  }
  
  // ---------- Code Playground ----------
  
  function wirePlayground() {
    $("runCodeBtn").addEventListener("click", () => {
      const code = $("codeEditor").value;
      runCode(code);
    });
  
    $("submitCodeBtn").addEventListener("click", () => {
      showModal();
    });
  
    $("clearCodeBtn").addEventListener("click", () => {
      if (confirm("Clear the code editor? This cannot be undone.")) {
        $("codeEditor").value = "";
        showToast("Code editor cleared");
      }
    });
  
    $("formatCodeBtn").addEventListener("click", () => {
      formatCode();
    });
  
    $("clearConsoleBtn").addEventListener("click", () => {
      $("codeOutput").textContent = "> Console cleared\n> Ready for new execution";
      showToast("Console cleared");
    });
  
    $("cancelModalBtn").addEventListener("click", hideModal);
    $("submitModalBtn").addEventListener("click", submitExplanation);
  }
  
  function runCode(code) {
    const output = $("codeOutput");
    const statusIcon = $("codeOutput").parentElement.querySelector(".status-idle");
    
    // Show running status
    if (statusIcon) {
      statusIcon.classList.remove("status-idle");
      statusIcon.classList.add("status-running");
      statusIcon.parentElement.textContent = "Running...";
    }
    
    setTimeout(() => {
      try {
        // Create a safe execution environment
        const logs = [];
        const originalLog = console.log;
        console.log = (...args) => {
          logs.push(args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
          ).join(' '));
        };
        
        // Execute the code in a try-catch to prevent crashes
        const sandboxCode = `
          try {
            ${code}
            return { success: true, logs: ${JSON.stringify(logs)} };
          } catch (error) {
            return { success: false, error: error.message, logs: ${JSON.stringify(logs)} };
          }
        `;
        
        // eslint-disable-next-line no-new-func
        const fn = new Function(sandboxCode);
        const result = fn();
        
        console.log = originalLog;
        
        if (result.success) {
          output.textContent = "> Code executed successfully!\n" + 
                             (result.logs.length > 0 ? result.logs.join("\n") : "No console output") + 
                             "\n\n> Execution time: ~" + (Math.random() * 100 + 50).toFixed(0) + "ms";
          output.classList.remove("muted");
          adjustStress(0.03);
          bumpCareerProgress(0.02);
          showToast("Code executed successfully! +2% career progress");
        } else {
          output.textContent = "> Runtime Error:\n" + result.error + "\n\n" +
                             (result.logs.length > 0 ? "Logs before error:\n" + result.logs.join("\n") : "");
          output.classList.remove("muted");
          adjustStress(0.08);
        }
      } catch (err) {
        output.textContent = "> Compilation Error:\n" + err.message;
        output.classList.remove("muted");
        adjustStress(0.05);
      }
      
      // Reset status
      if (statusIcon) {
        statusIcon.classList.remove("status-running");
        statusIcon.classList.add("status-idle");
        statusIcon.parentElement.innerHTML = '<i class="fas fa-circle status-idle"></i> Ready';
      }
      
      // Update last run time
      const lastRunElement = output.parentElement.querySelector(".muted.small");
      if (lastRunElement) {
        const now = new Date();
        lastRunElement.textContent = `Last run: ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      }
    }, 800); // Simulate processing time
  }
  
  function formatCode() {
    const editor = $("codeEditor");
    const code = editor.value;
    
    // Simple formatting - in a real app, use a proper formatter like Prettier
    let formatted = code
      .replace(/\t/g, '  ') // Convert tabs to spaces
      .replace(/\n\s*\n\s*\n/g, '\n\n') // Remove multiple blank lines
      .replace(/\s+$/gm, '') // Remove trailing whitespace
      .replace(/\{\s*\n/g, ' {\n') // Standardize brace placement
      .replace(/\}\s*else/g, '} else') // Fix else placement
      .replace(/\)\s*\{/g, ') {'); // Fix function braces
    
    editor.value = formatted;
    showToast("Code formatted");
  }
  
  function showModal() {
    $("aiModal").classList.remove("hidden");
    $("aiExplanation").value = "";
    $("aiExplanation").focus();
  }
  
  function hideModal() {
    $("aiModal").classList.add("hidden");
  }
  
  function submitExplanation() {
    const text = $("aiExplanation").value.trim();
    if (!text) {
      showToast("Please provide an explanation before submitting", "warning");
      $("aiExplanation").focus();
      return;
    }
  
    hideModal();
    
    $("codeOutput").textContent = "> AI Review Complete:\n" +
                                 "Your explanation shows intentional decision-making. Well done!\n" +
                                 "Key strengths identified:\n" +
                                 "• Clear problem decomposition\n" +
                                 "• Consideration of alternative approaches\n" +
                                 "• Awareness of trade-offs\n\n" +
                                 "In real teams, pairing this with a short PR description builds trust.";
    $("codeOutput").classList.remove("muted");
  
    bumpCareerProgress(0.05);
    adjustStress(-0.03);
    appState.user.skillPoints += 50;
    updateUserUI();
    
    showToast("Code submitted for review! +50 skill points, +5% career progress");
  }
  
  // ---------- Interview Mastery ----------
  
  function wireInterview() {
    $("nextQuestionBtn").addEventListener("click", () => {
      const type = $("companyType").value;
      loadNextQuestion(type);
    });
  
    $("submitAnswerBtn").addEventListener("click", () => {
      submitInterviewAnswer();
    });
  
    $("formatAnswerBtn").addEventListener("click", () => {
      formatAnswer();
    });
  
    $("speakAnswerBtn").addEventListener("click", () => {
      speakAnswer();
    });
  
    // Update word count as user types
    $("interviewAnswer").addEventListener("input", () => {
      const wordCount = $("interviewAnswer").value.trim().split(/\s+/).length;
      $("wordCount").textContent = wordCount;
    });
  
    // Load initial question
    loadNextQuestion("startup");
    updateInterviewStats();
  }
  
  function loadNextQuestion(type) {
    const pool = interviewQuestions[type] || interviewQuestions.startup;
    if (!pool.length) return;
    
    const q = sample(pool);
    appState.interview.currentQuestion = q;
    
    $("interviewQuestion").textContent = q.question;
    $("questionType").textContent = q.type;
    $("questionDifficulty").textContent = q.difficulty;
    $("questionHint").textContent = q.hint;
    $("interviewAnswer").value = "";
    $("wordCount").textContent = "0";
    
    // Hide previous feedback
    $("interviewFeedback").classList.add("hidden");
    
    showToast(`New ${q.difficulty.toLowerCase()} ${q.type.toLowerCase()} question loaded`);
  }
  
  function submitInterviewAnswer() {
    const answer = $("interviewAnswer").value.trim();
    const feedbackEl = $("interviewFeedback");
    const scoreLabel = $("feedbackScore");
    
    if (!appState.interview.currentQuestion) {
      showToast("Start with a question, then answer it.", "warning");
      return;
    }
    
    if (!answer) {
      showToast("Try writing a short, structured answer first.", "warning");
      return;
    }
  
    // Calculate score (simulated)
    const wordCount = answer.split(/\s+/).length;
    const lengthScore = Math.min(wordCount / 100, 1) * 40; // Up to 40 points for length
    
    const structureScore = (/because|so that|trade-off|impact|result|situation|action/i.test(answer) ? 30 : 15) +
                           (/first|then|next|finally|therefore/i.test(answer) ? 15 : 5);
    
    const keywordBonus = {
      startup: /scrappy|lean|mvp|iterate|validate/i,
      product: /user|experience|metric|impact|trade-off/i,
      mnc: /scale|process|compliance|collaborate|distributed/i,
      faang: /algorithm|complexity|optimize|design|system/i
    }[$("companyType").value] || /./;
    
    const keywordScore = keywordBonus.test(answer) ? 20 : 10;
    
    const totalScore = Math.min(lengthScore + structureScore + keywordScore + Math.random() * 10, 100);
    const roundedScore = Math.round(totalScore);
    
    // Update interview stats
    const prev = appState.interview.avgScore;
    const n = appState.interview.totalAnswered;
    appState.interview.avgScore = (prev * n + roundedScore / 100) / (n + 1);
    appState.interview.totalAnswered++;
    appState.interview.timePracticed += Math.min(wordCount / 50, 30); // Estimate time
    appState.interview.scores.push(roundedScore);
    if (appState.interview.scores.length > 10) appState.interview.scores.shift();
    
    // Update UI
    scoreLabel.textContent = roundedScore;
    $("interviewScore").textContent = Math.round(appState.interview.avgScore * 100);
    $("questionsAnswered").textContent = appState.interview.totalAnswered;
    $("timePracticed").textContent = Math.round(appState.interview.timePracticed);
    
    // Generate feedback
    const strengths = [
      "Clear structure and logical flow",
      "Good use of specific examples",
      "Shows awareness of trade-offs",
      "Communicates reasoning effectively"
    ].slice(0, 1 + Math.floor(roundedScore / 25));
    
    const improvements = [
      "Add more concrete examples or metrics",
      "Structure answer more clearly with STAR method",
      "Explain the 'why' behind your decisions",
      "Consider alternative approaches you didn't choose"
    ].slice(0, 4 - Math.floor(roundedScore / 25));
    
    const sampleAnswers = {
      startup: "In my previous project, we needed to validate a feature quickly. Instead of building fully, we created a manual prototype using Google Sheets and collected feedback from 5 users. This took 2 days instead of 2 weeks and showed us we needed to pivot, saving significant engineering time.",
      product: "When deciding to refactor, I consider: 1) How often is this code touched? 2) What's the bug rate? 3) Are new features blocked? 4) What's the team's capacity? Recently, we postponed refactoring a stable but messy module because we had a critical user-facing deadline coming up.",
      mnc: "In a distributed team, I establish clear async communication norms. We use Slack for quick questions, Notion for documentation, and weekly syncs for alignment. I also make sure to document decisions thoroughly so team members in other time zones can catch up efficiently.",
      faang: "For a URL shortener, I'd start with requirements: generate short URLs, redirect efficiently, track analytics, handle high traffic. The system needs: 1) A hash function (Base62 of incrementing ID) 2) Load-balanced web servers 3) Distributed cache (Redis) for hot URLs 4) Database for persistence 5) Analytics pipeline."
    };
    
    // Populate feedback
    const strengthsList = $("strengthsList");
    strengthsList.innerHTML = "";
    strengths.forEach(s => {
      const li = document.createElement("li");
      li.textContent = s;
      strengthsList.appendChild(li);
    });
    
    const improvementsList = $("improvementsList");
    improvementsList.innerHTML = "";
    improvements.forEach(i => {
      const li = document.createElement("li");
      li.textContent = i;
      improvementsList.appendChild(li);
    });
    
    $("sampleAnswer").textContent = sampleAnswers[$("companyType").value] || sampleAnswers.startup;
    
    // Show feedback
    feedbackEl.classList.remove("hidden");
    
    // Update career progress
    bumpCareerProgress(roundedScore / 2000); // 0-5% based on score
    adjustStress(0.04);
    updateEmployerView();
    updateInterviewChart();
    
    showToast(`Answer submitted! Score: ${roundedScore}/100. +${Math.round(roundedScore / 20)} skill points`);
    appState.user.skillPoints += Math.round(roundedScore / 20);
    updateUserUI();
  }
  
  function formatAnswer() {
    const answer = $("interviewAnswer");
    const text = answer.value;
    
    // Simple formatting
    let formatted = text
      .replace(/\n\s*\n\s*\n/g, '\n\n') // Remove multiple blank lines
      .replace(/^\s*/gm, '') // Remove leading whitespace from each line
      .replace(/\s+$/gm, ''); // Remove trailing whitespace
    
    answer.value = formatted;
    showToast("Answer formatted");
  }
  
  function speakAnswer() {
    const answer = $("interviewAnswer").value;
    if (!answer.trim()) {
      showToast("No answer to read", "warning");
      return;
    }
    
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(answer.substring(0, 500)); // Limit length
      utterance.rate = 0.9;
      speechSynthesis.speak(utterance);
      showToast("Reading answer aloud...");
    } else {
      showToast("Text-to-speech not supported in this browser", "warning");
    }
  }
  
  function updateInterviewStats() {
    $("interviewScore").textContent = Math.round(appState.interview.avgScore * 100);
    $("questionsAnswered").textContent = appState.interview.totalAnswered;
    $("timePracticed").textContent = Math.round(appState.interview.timePracticed);
  }
  
  function updateInterviewChart() {
    const canvas = $("interviewProgressChart");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    const scores = appState.interview.scores;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw simple chart
    const padding = 20;
    const chartWidth = canvas.width - 2 * padding;
    const chartHeight = canvas.height - 2 * padding;
    
    // Draw axes
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.strokeStyle = "#d0d7e6";
    ctx.lineWidth = 1;
    ctx.stroke();
    
    // Draw data points
    if (scores.length > 1) {
      ctx.beginPath();
      ctx.strokeStyle = "#1c6ed5";
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      
      scores.forEach((score, i) => {
        const x = padding + (i / (scores.length - 1)) * chartWidth;
        const y = canvas.height - padding - (score / 100) * chartHeight;
        
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
        
        // Draw point
        ctx.fillStyle = "#1c6ed5";
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
      
      ctx.stroke();
    }
    
    // Draw labels
    ctx.fillStyle = "#6e7485";
    ctx.font = "10px Inter";
    ctx.textAlign = "center";
    ctx.fillText("Score Progress", canvas.width / 2, canvas.height - 5);
  }
  
  // ---------- AI Mentor ----------
  
  function wireMentor() {
    $("mentorSendBtn").addEventListener("click", sendMentorMessage);
    
    $("mentorInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendMentorMessage();
      }
    });
  
    // Quick question buttons
    document.querySelectorAll(".quick-question").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const question = e.target.dataset.question;
        $("mentorInput").value = question;
        sendMentorMessage();
      });
    });
  
    // Refresh insights button
    $("refreshInsightsBtn").addEventListener("click", renderGrowthSummary);
  
    // Initialize with welcome message
    appState.mentorChat = [{
      sender: "mentor",
      text: "Hi! I'm your SkillVerse AI Mentor. I'm here to help you with career guidance, technical questions, or anything about your learning journey. What would you like to discuss today?",
      time: new Date()
    }];
    
    renderMentorChat();
    renderGrowthSummary();
  }
  
  function sendMentorMessage() {
    const input = $("mentorInput");
    const text = input.value.trim();
    
    if (!text) return;
    
    // Add user message to chat
    appState.mentorChat.push({
      sender: "user",
      text: text,
      time: new Date()
    });
    
    renderMentorChat();
    input.value = "";
    
    // Generate AI response after delay
    setTimeout(() => {
      const { role, experience } = appState.user;
      const responseTemplate = sample(mentorResponses);
      const tailored = `${responseTemplate}\n\nAs a ${experience.toLowerCase()} ${role.toLowerCase()}, aim for progress you can sustain three days in a row. Small, consistent steps build momentum better than occasional sprints.`;
      
      appState.mentorChat.push({
        sender: "mentor",
        text: tailored,
        time: new Date()
      });
      
      renderMentorChat();
      bumpCareerProgress(0.02);
      adjustStress(-0.03);
      showToast("Mentor response received");
    }, 1000 + Math.random() * 2000); // Simulate thinking time
  }
  
  function renderMentorChat() {
    const container = $("mentorChat");
    container.innerHTML = "";
    
    appState.mentorChat.forEach(msg => {
      const wrapper = document.createElement("div");
      wrapper.className = "chat-message";
      
      const avatar = document.createElement("div");
      avatar.className = `chat-avatar ${msg.sender}`;
      avatar.innerHTML = msg.sender === "user" ? 
        '<i class="fas fa-user"></i>' : 
        '<i class="fas fa-robot"></i>';
      
      const content = document.createElement("div");
      content.className = "chat-content";
      
      const bubble = document.createElement("div");
      bubble.className = `chat-bubble ${msg.sender}`;
      bubble.textContent = msg.text;
      
      const meta = document.createElement("div");
      meta.className = "chat-meta";
      const time = new Date(msg.time);
      meta.textContent = `${msg.sender === "user" ? "You" : "AI Mentor"} · ${time.getHours().toString().padStart(2, "0")}:${time.getMinutes().toString().padStart(2, "0")}`;
      
      content.appendChild(bubble);
      content.appendChild(meta);
      
      if (msg.sender === "user") {
        wrapper.style.marginLeft = "auto";
        wrapper.style.justifyContent = "flex-end";
      }
      
      wrapper.appendChild(avatar);
      wrapper.appendChild(content);
      container.appendChild(wrapper);
    });
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
  }
  
  function renderGrowthSummary() {
    const ul = $("growthSummary");
    ul.innerHTML = "";
    
    sampleMany(growthInsightsPool, 3).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
    
    showToast("Growth insights refreshed");
  }
  
  // ---------- Burnout & Wellness ----------
  
  function wireWellness() {
    $("reduceWorkloadBtn").addEventListener("click", () => {
      adjustStress(-0.15);
      $("workloadNotice").innerHTML = `
        <i class="fas fa-check-circle"></i>
        <div>Break simulated. Remember: regular pauses improve focus and creativity long-term.</div>
      `;
      showToast("Break simulated. Stress reduced.");
    });
  
    $("meditationBtn").addEventListener("click", () => {
      simulateMeditation();
    });
  
    updateWellnessUI();
    updateStressChart();
  }
  
  function adjustStress(delta) {
    appState.burnout.stress = clamp(appState.burnout.stress + delta, 0, 1);
    
    // Update stress pattern (add new data point)
    appState.burnout.stressPattern.push(appState.burnout.stress);
    if (appState.burnout.stressPattern.length > 7) {
      appState.burnout.stressPattern.shift();
    }
    
    updateWellnessUI();
    updateStressChart();
  }
  
  function updateWellnessUI() {
    const level = appState.burnout.stress;
    $("stressBarFill").style.width = `${Math.round(level * 100)}%`;
    
    let label = "Calm";
    let message = "You're in a healthy zone. Keep learning in focused blocks with regular breaks.";
    let chipClass = "pill-soft";
    let icon = "fa-heart";
    
    if (level > 0.7) {
      label = "Burnout Risk";
      message = "You're simulating a heavy load. In real projects, this is the time to negotiate scope or reset priorities. Consider taking a longer break.";
      chipClass = "priority-high";
      icon = "fa-exclamation-triangle";
      
      if (!appState.burnout.warningShown) {
        showToast("⚠ High stress level detected. Consider taking a break.", "warning");
        appState.burnout.warningShown = true;
      }
    } else if (level > 0.4) {
      label = "Focused";
      message = "You're pushing yourself. Schedule a deliberate break after this next deep work block.";
      chipClass = "priority-med";
      icon = "fa-brain";
    }
    
    $("stressLabel").textContent = label;
    $("stressLabel").className = `pill ${chipClass}`;
    
    $("motivationMessage").innerHTML = `
      <i class="fas ${icon}"></i>
      <p>${message}</p>
    `;
  }
  
  function updateStressChart() {
    const canvas = $("stressPatternChart");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    const data = appState.burnout.stressPattern;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw simple chart
    const padding = 20;
    const chartWidth = canvas.width - 2 * padding;
    const chartHeight = canvas.height - 2 * padding;
    
    // Draw area
    ctx.beginPath();
    ctx.moveTo(padding, canvas.height - padding);
    
    data.forEach((value, i) => {
      const x = padding + (i / (data.length - 1)) * chartWidth;
      const y = canvas.height - padding - value * chartHeight;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    
    ctx.lineTo(padding + chartWidth, canvas.height - padding);
    ctx.closePath();
    
    // Gradient fill
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "rgba(33, 161, 121, 0.2)");
    gradient.addColorStop(1, "rgba(33, 161, 121, 0.05)");
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Draw line
    ctx.beginPath();
    data.forEach((value, i) => {
      const x = padding + (i / (data.length - 1)) * chartWidth;
      const y = canvas.height - padding - value * chartHeight;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    
    ctx.strokeStyle = "#21a179";
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Draw points
    data.forEach((value, i) => {
      const x = padding + (i / (data.length - 1)) * chartWidth;
      const y = canvas.height - padding - value * chartHeight;
      
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#21a179";
      ctx.fill();
    });
  }
  
  function simulateMeditation() {
    showToast("Starting 1-minute breathing exercise. Focus on your breath.");
    
    // Simple countdown simulation
    let seconds = 60;
    const interval = setInterval(() => {
      if (seconds <= 0) {
        clearInterval(interval);
        adjustStress(-0.25);
        showToast("Meditation complete! Stress significantly reduced.");
        return;
      }
      
      seconds--;
    }, 100);
  }
  
  // ---------- Profile ----------
  
  function wireProfile() {
    $("editProfileBtn").addEventListener("click", () => {
      const name = prompt("Enter your name:", appState.user.name);
      if (name && name.trim()) {
        appState.user.name = name.trim();
        updateUserUI();
        updateProfile();
        showToast("Profile name updated");
      }
    });
  
    $("addProjectBtn").addEventListener("click", () => {
      const title = prompt("Project title:");
      if (title && title.trim()) {
        const role = prompt("Your role in the project:");
        const impact = prompt("Impact/achievement:");
        
        if (role && impact) {
          projectHistoryData.unshift({
            title: title.trim(),
            role: role.trim(),
            duration: "Recent",
            impact: impact.trim(),
            technologies: ["JavaScript", "HTML/CSS"]
          });
          
          updateProfile();
          showToast("Project added to your profile");
        }
      }
    });
  
    $("exportProfileBtn").addEventListener("click", () => {
      showToast("Profile exported as PDF (simulated)");
    });
  
    $("shareProfileBtn").addEventListener("click", () => {
      showToast("Profile sharing link copied to clipboard (simulated)");
    });
  
    updateProfile();
  }
  
  function updateProfile() {
    const { role, communicationScore, reliabilityScore, problemSolvingScore, collaborationScore, careerProgress } = appState.user;
    
    // Technical skills based on role
    const container = $("skillRatings");
    container.innerHTML = "";
    
    const skills = {
      "Frontend Developer": [
        { name: "HTML/CSS", weight: 0.9 },
        { name: "JavaScript", weight: 0.8 },
        { name: "React/Vue", weight: 0.7 },
        { name: "Responsive Design", weight: 0.8 },
        { name: "Accessibility", weight: 0.6 }
      ],
      "Backend Developer": [
        { name: "API Design", weight: 0.9 },
        { name: "Database", weight: 0.8 },
        { name: "System Architecture", weight: 0.7 },
        { name: "Security", weight: 0.6 },
        { name: "Performance", weight: 0.7 }
      ],
      "Full Stack Developer": [
        { name: "Frontend Development", weight: 0.8 },
        { name: "Backend Development", weight: 0.8 },
        { name: "DevOps", weight: 0.6 },
        { name: "System Design", weight: 0.7 },
        { name: "Testing", weight: 0.7 }
      ],
      "UI/UX Designer": [
        { name: "UI Design", weight: 0.9 },
        { name: "UX Research", weight: 0.8 },
        { name: "Prototyping", weight: 0.8 },
        { name: "Design Systems", weight: 0.7 },
        { name: "User Testing", weight: 0.6 }
      ],
      "Product Manager": [
        { name: "Product Strategy", weight: 0.9 },
        { name: "User Research", weight: 0.8 },
        { name: "Roadmapping", weight: 0.8 },
        { name: "Data Analysis", weight: 0.7 },
        { name: "Stakeholder Management", weight: 0.8 }
      ]
    }[role] || [
      { name: "Technical Skills", weight: 0.7 },
      { name: "Problem Solving", weight: 0.6 },
      { name: "Project Management", weight: 0.5 }
    ];
  
    skills.forEach((s) => {
      const row = document.createElement("div");
      row.className = "rating-row";
  
      const label = document.createElement("span");
      label.textContent = s.name;
  
      const bar = document.createElement("div");
      bar.className = "rating-bar";
  
      const fill = document.createElement("div");
      fill.className = "rating-bar-fill";
      const level = clamp(careerProgress * 0.6 + s.weight * 0.4, 0, 1);
      fill.style.width = `${Math.round(level * 100)}%`;
  
      bar.appendChild(fill);
  
      const value = document.createElement("span");
      value.className = "rating-value";
      value.textContent = `${Math.round(level * 100)}/100`;
  
      row.appendChild(label);
      row.appendChild(bar);
      row.appendChild(value);
  
      container.appendChild(row);
    });
  
    // Soft skills
    const comm = clamp(communicationScore + appState.interview.avgScore * 0.2, 0, 1);
    const rel = clamp(reliabilityScore + appState.user.careerProgress * 0.15, 0, 1);
    const problem = clamp(problemSolvingScore + appState.interview.avgScore * 0.3, 0, 1);
    const collab = clamp(collaborationScore + appState.user.completedTasks * 0.01, 0, 1);
  
    $("commScoreFill").style.width = `${Math.round(comm * 100)}%`;
    $("reliabilityScoreFill").style.width = `${Math.round(rel * 100)}%`;
    $("problemSolvingFill").style.width = `${Math.round(problem * 100)}%`;
    $("collaborationFill").style.width = `${Math.round(collab * 100)}%`;
    
    $("commScoreLabel").textContent = `${Math.round(comm * 100)}/100`;
    $("reliabilityScoreLabel").textContent = `${Math.round(rel * 100)}/100`;
    $("problemSolvingLabel").textContent = `${Math.round(problem * 100)}/100`;
    $("collaborationLabel").textContent = `${Math.round(collab * 100)}/100`;
  
    // Project history
    const projectContainer = $("projectHistory");
    projectContainer.innerHTML = "";
    
    projectHistoryData.forEach((p) => {
      const card = document.createElement("div");
      card.className = "project-card";
      
      const title = document.createElement("h4");
      title.textContent = p.title;
      
      const meta = document.createElement("div");
      meta.className = "project-meta";
      meta.innerHTML = `
        <span><i class="fas fa-user-tag"></i> ${p.role}</span>
        <span><i class="fas fa-clock"></i> ${p.duration}</span>
        <span><i class="fas fa-chart-line"></i> ${p.impact}</span>
      `;
      
      const tech = document.createElement("div");
      tech.style.marginTop = "8px";
      tech.style.display = "flex";
      tech.style.flexWrap = "wrap";
      tech.style.gap = "4px";
      
      p.technologies.forEach(t => {
        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = t;
        tech.appendChild(tag);
      });
      
      card.appendChild(title);
      card.appendChild(meta);
      card.appendChild(tech);
      
      projectContainer.appendChild(card);
    });
  
    // AI Summary
    const { name, experience } = appState.user;
    const summary = `${name} is a ${experience.toLowerCase()} ${role.toLowerCase()} actively practicing end-to-end workflows in a simulated company environment. They demonstrate steady progress across technical execution, communication, and reliability indicators, and regularly reflect on why changes are made – not just what is built. With ${appState.user.completedTasks} completed tasks and an interview score of ${Math.round(appState.interview.avgScore * 100)}/100, they show consistent learning habits and problem-solving ability.`;
    
    $("aiSummary").textContent = summary;
  }
  
  // ---------- Employer View ----------
  
  function wireEmployerView() {
    updateEmployerView();
  }
  
  function updateEmployerView() {
    const { name, role, experience, careerProgress } = appState.user;
    
    const overview = `${name} · ${role} (${experience})\nPracticing in a virtual company setting, progressing toward ${careerProgress > 0.5 ? "Senior-level" : "Mid-level"} responsibilities. Shows strong learning aptitude and consistent improvement patterns.`;
    
    $("employerOverview").textContent = overview;
    
    // Verified skills
    const skillsUl = $("employerSkills");
    skillsUl.innerHTML = "";
    
    const verifiedSkills = [
      "Can break work into small, shippable slices",
      "Explains reasoning behind implementation choices",
      "Comfortable with feedback loops (reviews, interviews)",
      "Practices sustainable workload habits",
      "Shows consistent improvement over time",
      "Adapts to different problem domains",
      "Communicates technical concepts clearly"
    ];
    
    verifiedSkills.forEach((s) => {
      const li = document.createElement("li");
      li.textContent = s;
      skillsUl.appendChild(li);
    });
    
    // Interview performance
    const interviewText = appState.interview.totalAnswered === 0
      ? "No mock interviews completed yet. Encourage the candidate to practice at least 3 sessions."
      : `Completed ${appState.interview.totalAnswered} practice questions with an aggregate score of ${Math.round(appState.interview.avgScore * 100)}/100. Shows ${appState.interview.avgScore > 0.8 ? "strong" : appState.interview.avgScore > 0.6 ? "good" : "developing"} interview skills across multiple company styles.`;
    
    $("employerInterview").textContent = interviewText;
    
    // Badge subtitle
    $("badgeSub").textContent = appState.interview.totalAnswered > 0
      ? "Emerging talent · Shows reflection and consistent learning"
      : "Emerging talent · Early in their SkillVerse journey";
    
    // Update metrics
    $("learningVelocity").textContent = careerProgress > 0.6 ? "Fast" : careerProgress > 0.3 ? "Moderate" : "Steady";
    $("consistencyScore").textContent = `${Math.min(100, Math.round(appState.user.streakDays * 7 + appState.user.completedTasks * 3))}%`;
    
    // Update chart
    updateEmployerChart();
  }
  
  function updateEmployerChart() {
    const canvas = $("employerChart");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    const scores = appState.interview.scores.length > 0 ? appState.interview.scores : [70, 75, 80, 78, 82];
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw simple bar chart
    const padding = 20;
    const chartWidth = canvas.width - 2 * padding;
    const chartHeight = canvas.height - 2 * padding;
    const barWidth = chartWidth / scores.length * 0.7;
    const barSpacing = chartWidth / scores.length * 0.3;
    
    // Draw bars
    scores.forEach((score, i) => {
      const x = padding + i * (barWidth + barSpacing);
      const height = (score / 100) * chartHeight;
      const y = canvas.height - padding - height;
      
      // Gradient fill
      const gradient = ctx.createLinearGradient(0, y, 0, y + height);
      gradient.addColorStop(0, "#1c6ed5");
      gradient.addColorStop(1, "#104e8b");
      
      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barWidth, height);
      
      // Draw score on top
      ctx.fillStyle = "#1e2433";
      ctx.font = "10px Inter";
      ctx.textAlign = "center";
      ctx.fillText(score, x + barWidth / 2, y - 5);
    });
    
    // Draw baseline
    ctx.beginPath();
    ctx.moveTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.strokeStyle = "#d0d7e6";
    ctx.stroke();
  }
  
  // ---------- Navigation ----------
  
  function wireNavigation() {
    const items = Array.from(document.querySelectorAll(".nav-item"));
    items.forEach((btn) => {
      btn.addEventListener("click", () => {
        const section = btn.getAttribute("data-section");
        switchSection(section);
        items.forEach((b) => b.classList.toggle("active", b === btn));
      });
    });
  }
  
  function switchSection(sectionId) {
    const all = document.querySelectorAll(".section");
    all.forEach((sec) => {
      if (sec.id === "section-" + sectionId) {
        sec.classList.add("active-section");
      } else {
        sec.classList.remove("active-section");
      }
    });
    
    // Update charts when switching to relevant sections
    if (sectionId === "interview") {
      updateInterviewChart();
    } else if (sectionId === "wellness") {
      updateStressChart();
    } else if (sectionId === "employer") {
      updateEmployerChart();
    }
  }
  
  // ---------- Modals ----------
  
  function wireModals() {
    // Task modal
    $("closeTaskModalBtn").addEventListener("click", () => {
      $("taskModal").classList.add("hidden");
    });
    
    $("cancelTaskBtn").addEventListener("click", () => {
      $("taskModal").classList.add("hidden");
    });
    
    $("taskForm").addEventListener("submit", (e) => {
      e.preventDefault();
      
      const title = $("taskTitle").value.trim();
      const description = $("taskDescription").value.trim();
      const type = $("taskType").value;
      const priority = $("taskPriority").value;
      
      if (!title) {
        showToast("Please enter a task title", "warning");
        return;
      }
      
      // Add new task
      const newTask = {
        id: appState.tasks.length + 1,
        title,
        description,
        status: "todo",
        priority,
        type,
        assignee: "You",
        storyPoints: priority === "high" ? 5 : priority === "medium" ? 3 : 1
      };
      
      appState.tasks.push(newTask);
      renderBoard();
      $("taskModal").classList.add("hidden");
      $("taskForm").reset();
      
      showToast("New task added to the board!");
    });
    
    // AI modal close button
    $("closeModalBtn").addEventListener("click", hideModal);
  }
  
  // ---------- Charts ----------
  
  function initializeCharts() {
    // Initialize any charts that need it
    updateInterviewChart();
    updateStressChart();
    updateEmployerChart();
  }
  
  // ---------- Toast Notifications ----------
  
  function showToast(message, type = "success") {
    const toast = $("toast");
    const messageEl = $("toastMessage");
    
    // Set message and icon
    messageEl.textContent = message;
    
    // Set color based on type
    if (type === "warning") {
      toast.style.background = "var(--color-warning)";
      toast.querySelector("i").className = "fas fa-exclamation-triangle";
    } else if (type === "error") {
      toast.style.background = "var(--color-danger)";
      toast.querySelector("i").className = "fas fa-times-circle";
    } else {
      toast.style.background = "var(--color-accent)";
      toast.querySelector("i").className = "fas fa-check-circle";
    }
    
    // Show toast
    toast.classList.remove("hidden");
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
      toast.classList.add("hidden");
    }, 4000);
  }
  
  // ---------- Utility Functions ----------
  
  function sample(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  
  function sampleMany(arr, count) {
    const copy = [...arr];
    const out = [];
    while (copy.length && out.length < count) {
      const idx = Math.floor(Math.random() * copy.length);
      out.push(copy.splice(idx, 1)[0]);
    }
    return out;
  }
  
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  
  function bumpCareerProgress(delta) {
    appState.user.careerProgress = clamp(appState.user.careerProgress + delta, 0, 1);
    updateUserUI();
  }
