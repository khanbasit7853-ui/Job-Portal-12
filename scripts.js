// Apply button ke click event ke liye
document.addEventListener("DOMContentLoaded", function () {
  const applyButtons = document.querySelectorAll(".apply-btn");

  applyButtons.forEach(button => {
    button.addEventListener("click", function () {
      alert("Applied successfully! Congratulations!");
    });
  });
});

// Jobs array with images
const jobs = [
  { 
    title: "Frontend Developer", 
    company: "TechSoft", 
    location: "New York", 
    description: "Build and maintain websites using HTML, CSS, JS.",
    image: "images/front end.jpeg"
  },
  { 
    title: "Backend Developer", 
    company: "DataWorks", 
    location: "San Francisco", 
    description: "Work with Node.js and databases to build APIs.",
    image: "images/Backend-Engineer-1.jpg"
  },
  { 
    title: "UI/UX Designer", 
    company: "Designify", 
    location: "Remote", 
    description: "Design user-friendly web interfaces.",
    image: "images/UX DESIGN.jpeg"
  },
  { 
    title: "Software Tester", 
    company: "TestPro", 
    location: "Chicago", 
    description: "Ensure quality and reliability of software products.",
    image: "images/Software Tester.jpeg"
  },
  { 
    title: "Driver", 
    company: "PSO", 
    location: "Shikarpur Sindh", 
    description: "Ensure that you have at least four or five years experience of driving.",
    image: "images/driver.jpeg"
  },
  { 
    title: "Manager",
    company: "Total Parko", 
    location: "Faizu Shikarpur", 
    description: "You should qualify your degree from affiliated Board or University.",
    image: "images/manager.jpeg"
  },
  { 
    title: "Mobile App Developer", 
    company: "AppNest", 
    location: "Austin", 
    description: "Create Android and iOS apps using Flutter and React Native.",
    image: "images/Mobile App Developer.jpeg"
  },
  { 
    title: "DevOps Engineer", 
    company: "CloudSync", 
    location: "Seattle", 
    description: "Implement CI/CD pipelines and manage cloud infrastructure.",
    image: "images/DevOps Engineer.jpeg"
  },
  // ...baaki jobs same tarah add kar sakte ho
];

function displayJobs(jobList) {
  const container = document.getElementById("job-listings");
  container.innerHTML = "";

  jobList.forEach(job => {
    const jobCard = document.createElement("div");
    jobCard.classList.add("job");

    jobCard.innerHTML = `
      <div class="job-card">
        <img src="${job.image}" alt="${job.title}" class="job-image">
        <div class="job-details">
          <h3>${job.title}</h3>
          <p><strong>Company:</strong> ${job.company}</p>
          <p><strong>Location:</strong> ${job.location}</p>
          <p>${job.description}</p>
          <button class="apply-btn" onclick="applyNow('${job.title}')">Apply Now</button>
        </div>
      </div>
    `;
    container.appendChild(jobCard);
  });
}

function searchJobs() {
  const query = document.getElementById("searchBox").value.toLowerCase();

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(query) ||
    job.company.toLowerCase().includes(query) ||
    job.location.toLowerCase().includes(query)
  );

  // ✅ Added check for wrong credentials or job not found
  if (filteredJobs.length === 0) {
    alert("❌ Wrong credentials or job not found!");
  } else {
    displayJobs(filteredJobs);
  }
}

function applyNow(title) {
  alert(`You clicked apply for ${title}`);
}

// Display all jobs initially
displayJobs(jobs);
