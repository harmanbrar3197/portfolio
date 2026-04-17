const data = {
  name: "Harmanparteek Singh",
  role: "Frontend Developer",
  intro: "Hi! I am a passionate web developer.",
  about: "I build responsive and modern websites using HTML, CSS, and JavaScript.",

  email: "harmanparteeks.it.25@nitj.ac.in",

  personalInfo: {
    age: "19",
    city: "Bathinda",
    education: "B.Tech Student"
  },

  hobbies: ["Coding", "Gaming", "Listening Music","Playing Chess"],

  projects: [
    {
      title: "Portfolio Website",
      desc: "My personal portfolio"
    }
  ]
};

// BASIC INFO
document.getElementById("name").innerText = data.name;
document.getElementById("role").innerText = data.role;
document.getElementById("intro").innerText = data.intro;
document.getElementById("about").innerText = data.about;
document.getElementById("email").innerText = data.email;

// PERSONAL INFO
const personal = document.getElementById("personal");
for (let key in data.personalInfo) {
  const li = document.createElement("li");
  li.innerText = key + ": " + data.personalInfo[key];
  personal.appendChild(li);
}

// HOBBIES
const hobbies = document.getElementById("hobbies");
data.hobbies.forEach(hobby => {
  const li = document.createElement("li");
  li.innerText = hobby;
  hobbies.appendChild(li);
});

// PROJECTS
const projectDiv = document.getElementById("projects");
data.projects.forEach(p => {
  const div = document.createElement("div");
  div.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p>`;
  projectDiv.appendChild(div);
});