const poses = [
  {
    name: "Tadasana",
    category: "beginner",
    time: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAzyHFmIw_-4cNiEWEm4k0abpVfj1aP_TVWQ&s",
    desc: "Improves posture and balance."
  },
  {
    name: "Vrikshasana",
    category: "stress",
    time: 3,
    img: "https://www.theauric.com/cdn/shop/articles/calm-indian-man-standing-tree-yoga-pose-green-lawn-with-bushes_1500x.jpg",
    desc: "Enhances focus and stability."
  },
  {
    name: "Bhujangasana",
    category: "weight",
    time: 3,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc6HnWGx59b-hmhXrnjcEQErs8NKuj4I4gQw&s",
    desc: "Strengthens spine and reduces fat."
  },
  {
    name: "Shavasana",
    category: "stress",
    time: 4,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4bHskGIiUhV2ETUCIWAzvPPxi9h6Ii0CzJQ&s",
    desc: "Relaxes body and mind."
  }
];

const container = document.getElementById("poseContainer");
const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");

function displayPoses(data) {
  container.innerHTML = "";
  data.forEach(pose => {
    container.innerHTML += `
      <div class="pose-card">
        <img src="${pose.img}">
        <div class="content">
          <h3>${pose.name}</h3>
          <p>${pose.desc}</p>
          <p><b>Time:</b> ${pose.time} min</p>
        </div>
      </div>
    `;
  });
}

displayPoses(poses);

searchInput.addEventListener("input", () => {
  filterPoses();
});

filterCategory.addEventListener("change", () => {
  filterPoses();
});

function filterPoses() {
  const search = searchInput.value.toLowerCase();
  const category = filterCategory.value;

  const filtered = poses.filter(pose => {
    const matchName = pose.name.toLowerCase().includes(search);
    const matchCategory = category === "all" || pose.category === category;
    return matchName && matchCategory;
  });

  displayPoses(filtered);
}

/* -------- 20 MIN YOGA PLANNER -------- */

let timerInterval;
let currentIndex = 0;
let remainingSeconds = 0;

function start20MinYoga() {
  currentIndex = 0;
  startPose();
}

function startPose() {
  if (currentIndex >= poses.length) {
    document.getElementById("currentPose").innerText = "Yoga Completed!";
    document.getElementById("timer").innerText = "00:00";
    return;
  }

  const pose = poses[currentIndex];
  document.getElementById("currentPose").innerText =
    `Now Doing: ${pose.name}`;

  remainingSeconds = pose.time * 60;
  updateTimer();

  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateTimer();

    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      currentIndex++;
      startPose();
    }
  }, 1000);
}

function updateTimer() {
  let min = Math.floor(remainingSeconds / 60);
  let sec = remainingSeconds % 60;
  document.getElementById("timer").innerText =
    `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function stopYoga() {
  clearInterval(timerInterval);
  document.getElementById("currentPose").innerText = "Yoga Stopped";
  document.getElementById("timer").innerText = "00:00";
}
