import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* =========================
   VARIABLES
========================= */

let userId = null;
let currentView = "daily";

/* =========================
   DOM
========================= */

const logoutBtn = document.getElementById("logoutBtn");
const themeToggle = document.getElementById("themeToggle");

const goalList = document.getElementById("goalList");

const openCreate = document.getElementById("openCreate");
const createModal = document.getElementById("createModal");
const cancelCreate = document.getElementById("cancelCreate");
const confirmCreate = document.getElementById("confirmCreate");

const newGoalText = document.getElementById("newGoalText");
const newGoalType = document.getElementById("newGoalType");
const newGoalTarget = document.getElementById("newGoalTarget");

const viewTabs = document.querySelectorAll(".view-tab");

/* =========================
   AUTH
========================= */

onAuthStateChanged(auth, user => {
  if (!user) {
    window.location.href = "login.html";
  } else {
    userId = user.uid;
    loadGoals();
  }
});

/* =========================
   CERRAR SESIÓN
========================= */

logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

/* =========================
   TABS (DIARIO / SEMANA / MES / AÑO)
========================= */

viewTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    viewTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    currentView = tab.dataset.view;
    loadGoals();
  });
});

/* =========================
   CARGAR METAS
========================= */

async function loadGoals() {
  goalList.innerHTML = "";

  if (!userId) return;

  const q = query(
    collection(db, "users", userId, "goals"),
    where("type", "==", currentView)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    goalList.innerHTML = `
      <li class="empty-state">
        <p>✨ Este periodo empieza aquí</p>
        <small>Añade tu primera meta</small>
      </li>
    `;
    return;
  }

  snapshot.forEach(docSnap => {
    const goal = docSnap.data();

    const percent = Math.min(
      100,
      Math.round((goal.progress / goal.target) * 100)
    );

    const li = document.createElement("li");
    li.className = "goal-item";

li.innerHTML = `
  <div class="goal-card">
    <div class="goal-top">
      <h4>${goal.text}</h4>
      <span class="goal-percent">${percent}%</span>
    </div>

    <div class="goal-bar">
      <div class="goal-bar-fill" style="width:${percent}%"></div>
    </div>

    <div class="goal-bottom">
      <small>${goal.progress} de ${goal.target}</small>
      <button class="goal-add" data-id="${docSnap.id}">＋</button>
    </div>
  </div>
`;


    goalList.appendChild(li);
  });

  document.querySelectorAll(".goal-add").forEach(btn => {
    btn.addEventListener("click", () => {
      incrementGoal(btn.dataset.id);
    });
  });
}

/* =========================
   SUMAR PROGRESO
========================= */

async function incrementGoal(id) {
  const ref = doc(db, "users", userId, "goals", id);
  const snap = await getDocs(collection(db, "users", userId, "goals"));

  snap.forEach(async d => {
    if (d.id === id) {
      const data = d.data();
      if (data.progress < data.target) {
        await updateDoc(ref, {
          progress: data.progress + 1
        });
        loadGoals();
      }
    }
  });
}

/* =========================
   MODAL CREAR META
========================= */

openCreate.addEventListener("click", () => {
  createModal.classList.remove("hidden");
});

cancelCreate.addEventListener("click", () => {
  createModal.classList.add("hidden");
});

confirmCreate.addEventListener("click", async () => {
  const text = newGoalText.value.trim();
  const type = newGoalType.value;
  const target = Number(newGoalTarget.value);

  if (!text || !target) return;

  await addDoc(collection(db, "users", userId, "goals"), {
    text,
    type,
    target,
    progress: 0,
    createdAt: Date.now()
  });

  newGoalText.value = "";
  newGoalTarget.value = "";

  createModal.classList.add("hidden");
  loadGoals();
});

/* =========================
   TEMA CLARO / OSCURO
========================= */

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});
