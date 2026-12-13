import "./styles.css";
import notice from "../Evihcra/NOTICE?raw";

function stored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

const theme = stored("evihcra.theme");
document.documentElement.dataset.theme =
  theme === "light" || theme === "dark" ? theme : "system";

const accent = stored("evihcra.accent");
if (accent && /^#[0-9a-f]{6}$/i.test(accent)) {
  document.documentElement.style.setProperty("--accent", accent);
}

const target = document.getElementById("noticeText");
if (target) target.textContent = notice;
