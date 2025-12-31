
// very light placeholder for language switch later
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".rw-lang button");
  if (!btn) return;
  document.querySelectorAll(".rw-lang button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
});
