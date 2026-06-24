// Simulated data since LeetCode API requires backend/auth
// In a real project, you'd connect this to LeetCode's GraphQL API

const mockData = {
  monazzafatma: {
    easy: 42,
    medium: 28,
    hard: 9,
    submissions: [
      { problem: "Two Sum",               difficulty: "Easy",   status: "Accepted",     date: "2024-06-01" },
      { problem: "Longest Substring",     difficulty: "Medium", status: "Accepted",     date: "2024-06-03" },
      { problem: "Merge Intervals",       difficulty: "Medium", status: "Wrong Answer",  date: "2024-06-05" },
      { problem: "Valid Parentheses",     difficulty: "Easy",   status: "Accepted",     date: "2024-06-07" },
      { problem: "Binary Tree Inorder",   difficulty: "Easy",   status: "Accepted",     date: "2024-06-10" },
      { problem: "Trapping Rain Water",   difficulty: "Hard",   status: "Accepted",     date: "2024-06-12" },
      { problem: "3Sum",                  difficulty: "Medium", status: "Accepted",     date: "2024-06-14" },
      { problem: "Jump Game",             difficulty: "Medium", status: "Wrong Answer",  date: "2024-06-15" },
    ],
    monthly: [5, 8, 12, 7, 15, 10, 18, 14, 9, 20, 16, 11]
  }
};

function loadData() {
  const username = document.getElementById("usernameInput").value.trim().toLowerCase();

  if (!username) {
    alert("Please enter a username.");
    return;
  }

  // Use mock data for demo; fall back to generic data if username not found
  const data = mockData[username] || {
    easy: Math.floor(Math.random() * 50) + 20,
    medium: Math.floor(Math.random() * 30) + 10,
    hard: Math.floor(Math.random() * 15) + 3,
    submissions: mockData.monazzafatma.submissions,
    monthly: mockData.monazzafatma.monthly
  };

  const total = data.easy + data.medium + data.hard;

  document.getElementById("easySolved").textContent   = data.easy;
  document.getElementById("mediumSolved").textContent = data.medium;
  document.getElementById("hardSolved").textContent   = data.hard;
  document.getElementById("totalSolved").textContent  = total;

  document.getElementById("dashboard").classList.remove("hidden");

  renderDifficultyChart(data.easy, data.medium, data.hard);
  renderTrendChart(data.monthly);
  renderTable(data.submissions);
}

function renderDifficultyChart(easy, medium, hard) {
  const ctx = document.getElementById("difficultyChart").getContext("2d");

  if (window.diffChart) window.diffChart.destroy();

  window.diffChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Easy", "Medium", "Hard"],
      datasets: [{
        data: [easy, medium, hard],
        backgroundColor: ["#00b894", "#f5a623", "#e74c3c"],
        borderWidth: 0
      }]
    },
    options: {
      plugins: {
        legend: {
          labels: { color: "#ccc", font: { size: 13 } }
        }
      }
    }
  });
}

function renderTrendChart(monthly) {
  const ctx = document.getElementById("trendChart").getContext("2d");
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  if (window.trendChart) window.trendChart.destroy();

  window.trendChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: months,
      datasets: [{
        label: "Submissions",
        data: monthly,
        borderColor: "#6c63ff",
        backgroundColor: "rgba(108,99,255,0.15)",
        pointBackgroundColor: "#6c63ff",
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      plugins: {
        legend: { labels: { color: "#ccc" } }
      },
      scales: {
        x: { ticks: { color: "#aaa" }, grid: { color: "#2a2a2a" } },
        y: { ticks: { color: "#aaa" }, grid: { color: "#2a2a2a" } }
      }
    }
  });
}

function renderTable(submissions) {
  const tbody = document.getElementById("submissionTable");
  tbody.innerHTML = "";

  submissions.forEach(sub => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${sub.problem}</td>
      <td><span class="badge ${sub.difficulty}">${sub.difficulty}</span></td>
      <td class="${sub.status === 'Accepted' ? 'accepted' : 'wrong'}">${sub.status}</td>
      <td>${sub.date}</td>
    `;
    tbody.appendChild(row);
  });
}
