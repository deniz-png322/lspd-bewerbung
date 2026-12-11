const dialog = document.querySelector("#status-dialog");
const applicationForm = document.querySelector("#application-form");
const statusForm = document.querySelector("#status-form");
const statusResult = document.querySelector("#status-result");

document.querySelectorAll("[data-open-status]").forEach((button) => {
  button.addEventListener("click", () => dialog.showModal());
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

applicationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(applicationForm);
  const id = `LSPD-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
  const application = Object.fromEntries(data.entries());
  application.id = id;
  application.status = "In Prüfung";
  application.createdAt = new Date().toISOString();

  const applications = JSON.parse(localStorage.getItem("lspdApplications") || "[]");
  applications.push(application);
  localStorage.setItem("lspdApplications", JSON.stringify(applications));

  applicationForm.innerHTML = `
    <div class="success-panel">
      <p class="section-label">BEWERBUNG ÜBERMITTELT</p>
      <h2 style="margin:12px 0">Vielen Dank.</h2>
      <p>Deine Bewerbungs-ID lautet <strong>${id}</strong>. Bewahre sie auf, um den Status später abzufragen.</p>
      <button class="button primary" type="button" onclick="location.reload()">Neue Bewerbung</button>
    </div>
  `;
  applicationForm.scrollIntoView({ behavior: "smooth", block: "start" });
});

statusForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = new FormData(statusForm).get("applicationId").trim().toUpperCase();
  const applications = JSON.parse(localStorage.getItem("lspdApplications") || "[]");
  const application = applications.find((item) => item.id === id);

  statusResult.style.display = "block";
  if (application) {
    statusResult.textContent = `Status: ${application.status} — Bewerbung ${application.id}`;
  } else {
    statusResult.textContent = "Keine Bewerbung mit dieser ID gefunden.";
  }
});
