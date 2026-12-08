(function () {
  "use strict";

  async function api(path, opts = {}) {
    const res = await fetch(path, {
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      ...opts,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
  }

  const loginEl = document.getElementById("admin-login");
  const appEl = document.getElementById("admin-app");
  const errEl = document.getElementById("admin-error");

  async function checkSession() {
    const { user } = await api("/api/auth/me");
    if (user?.role === "admin") {
      loginEl.classList.add("hidden");
      appEl.classList.remove("hidden");
      loadAdmin();
    }
  }

  document.getElementById("btn-admin-login")?.addEventListener("click", async () => {
    try {
      await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: document.getElementById("admin-email").value,
          password: document.getElementById("admin-password").value,
        }),
      });
      const { user } = await api("/api/auth/me");
      if (user.role !== "admin") throw new Error("Not an admin account");
      loginEl.classList.add("hidden");
      appEl.classList.remove("hidden");
      loadAdmin();
    } catch (e) {
      errEl.textContent = e.message;
      errEl.classList.remove("hidden");
    }
  });

  document.getElementById("btn-admin-logout")?.addEventListener("click", async () => {
    await api("/api/auth/logout", { method: "POST" });
    window.location.href = "/login.html";
  });

  const STUDENT_COLUMNS = [
    ["First name", (s) => s.first_name || s.name],
    ["Last name", (s) => s.last_name],
    ["Email", (s) => s.email],
    ["Phone", (s) => s.phone],
    ["Registered (UTC)", (s) => s.created_at],
    ["AI Explorers", (s) => s.enrollment_status || "not enrolled"],
    ["Promo code used", (s) => s.promo_code],
  ];
  let studentRows = [];

  function csvCell(value) {
    let text = String(value ?? "");
    // Stop spreadsheet apps from running a learner-typed value as a formula.
    if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
    return `"${text.replace(/"/g, '""')}"`;
  }

  document.getElementById("btn-export-students")?.addEventListener("click", () => {
    const lines = [STUDENT_COLUMNS.map(([title]) => csvCell(title)).join(",")].concat(
      studentRows.map((s) => STUDENT_COLUMNS.map(([, read]) => csvCell(read(s))).join(","))
    );
    // BOM so Excel reads Armenian names as UTF-8.
    const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `eua-registered-users-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  });

  async function loadAdmin() {
    const [{ lessons }, stats, { students }] = await Promise.all([
      api("/api/admin/lessons"),
      api("/api/admin/stats"),
      api("/api/admin/students"),
    ]);

    studentRows = students;
    document.getElementById("students-body").innerHTML = students.length
      ? students
          .map((s) => `<tr>${STUDENT_COLUMNS.map(([, read]) => `<td>${esc(read(s))}</td>`).join("")}</tr>`)
          .join("")
      : `<tr><td colspan="${STUDENT_COLUMNS.length}">No registered users yet.</td></tr>`;

    document.getElementById("stats").innerHTML = `
      <div class="stat-card"><strong>${stats.students}</strong><span>registered students</span></div>
      <div class="stat-card"><strong>${stats.learners_with_progress}</strong><span>started lessons</span></div>
    `;

    document.getElementById("lessons-body").innerHTML = lessons
      .map(
        (l) => `
      <tr data-id="${l.id}">
        <td>${esc(l.module_title)}</td>
        <td>${l.sort_order}</td>
        <td><input type="text" class="title-en" value="${esc(l.title_en)}"></td>
        <td><input type="text" class="title-hy" value="${esc(l.title_hy)}"></td>
        <td><input type="text" class="youtube" value="${esc(l.youtube_url)}" placeholder="https://www.youtube.com/watch?v=..."></td>
        <td>
          <button type="button" class="btn btn-primary btn-save">Save</button>
          <div class="save-row"></div>
        </td>
      </tr>`
      )
      .join("");

    document.querySelectorAll(".btn-save").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const row = btn.closest("tr");
        try {
          await api(`/api/admin/lessons/${row.dataset.id}`, {
            method: "PUT",
            body: JSON.stringify({
              title_en: row.querySelector(".title-en").value,
              title_hy: row.querySelector(".title-hy").value,
              youtube_url: row.querySelector(".youtube").value.trim(),
            }),
          });
          row.querySelector(".save-row").textContent = "Saved ✓";
          setTimeout(() => (row.querySelector(".save-row").textContent = ""), 2000);
        } catch (e) {
          row.querySelector(".save-row").textContent = e.message;
        }
      });
    });
  }

  checkSession();
})();
