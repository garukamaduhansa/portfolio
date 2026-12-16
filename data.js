document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 2. Auto-update copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 3. Project banner fallback when image file is not added yet
  document.querySelectorAll(".project-banner").forEach((img) => {
    img.addEventListener("error", () => {
      img.style.display = "none";
      if (img.nextElementSibling) {
        img.nextElementSibling.style.display = "flex";
      }
    });
  });

  // 4. CV Viewer Modal + Download Confirmation
  const cvFileName = "cv.pdf";
  const cvModal = document.getElementById("cvModal");
  const cvModalBackdrop = document.getElementById("cvModalBackdrop");
  const closeCvModalBtn = document.getElementById("closeCvModalBtn");
  const confirmCvDownloadBtn = document.getElementById("confirmCvDownloadBtn");
  const cvConfirmBar = document.getElementById("cvConfirmBar");
  const proceedDownloadBtn = document.getElementById("proceedDownloadBtn");
  const cancelDownloadBtn = document.getElementById("cancelDownloadBtn");
  const cvStatusMsg = document.getElementById("cvStatusMsg");
  const cvIframe = document.getElementById("cvIframe");

  const openCvViewer = () => {
    if (!cvModal) return;
    if (cvConfirmBar) cvConfirmBar.hidden = true;
    if (cvStatusMsg) cvStatusMsg.textContent = "";
    if (cvIframe) cvIframe.src = cvFileName;
    cvModal.classList.add("open");
    cvModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeCvViewer = () => {
    if (!cvModal) return;
    cvModal.classList.remove("open");
    cvModal.setAttribute("aria-hidden", "true");
    if (cvConfirmBar) cvConfirmBar.hidden = true;
    if (cvStatusMsg) cvStatusMsg.textContent = "";
    if (cvIframe) cvIframe.src = "";
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".open-cv-btn").forEach((btn) => {
    btn.addEventListener("click", openCvViewer);
  });

  if (closeCvModalBtn) closeCvModalBtn.addEventListener("click", closeCvViewer);
  if (cvModalBackdrop) cvModalBackdrop.addEventListener("click", closeCvViewer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && cvModal && cvModal.classList.contains("open")) {
      closeCvViewer();
    }
  });

  if (confirmCvDownloadBtn && cvConfirmBar) {
    confirmCvDownloadBtn.addEventListener("click", () => {
      cvConfirmBar.hidden = false;
      if (cvStatusMsg) cvStatusMsg.textContent = "";
    });
  }

  if (cancelDownloadBtn && cvConfirmBar) {
    cancelDownloadBtn.addEventListener("click", () => {
      cvConfirmBar.hidden = true;
    });
  }

  if (proceedDownloadBtn) {
    proceedDownloadBtn.addEventListener("click", async () => {
      if (cvConfirmBar) cvConfirmBar.hidden = true;

      try {
        const res = await fetch(cvFileName, { cache: "no-store" });
        if (!res.ok) throw new Error("CV file not found");
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = cvFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
        if (cvStatusMsg) cvStatusMsg.textContent = "Downloading cv.pdf...";
      } catch (err) {
        // Direct link fallback (helps when opened via file:// or local preview)
        const directLink = document.createElement("a");
        directLink.href = cvFileName;
        directLink.download = cvFileName;
        directLink.target = "_blank";
        document.body.appendChild(directLink);
        directLink.click();
        directLink.remove();

        if (cvStatusMsg) {
          cvStatusMsg.textContent =
            "If download doesn't start automatically, ensure cv.pdf is in the same folder and open via a local/live server.";
        }
      }
    });
  }
});
