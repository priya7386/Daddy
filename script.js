const correctPassword = "NANNA07";

function unlock() {
  const input = document.getElementById("passwordInput").value;
  const error = document.getElementById("error");

  if (input === correctPassword) {
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("memoryPage").classList.remove("hidden");

    const audio = document.getElementById("bgAudio");
    audio.play().catch(() => {});
  } else {
    error.textContent = "Wrong password";
  }
}
