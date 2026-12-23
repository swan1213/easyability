import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Pause, Play, Square, Volume2 } from "lucide-react";

// "Listen to this page": reads the main content aloud with the browser's built-in voice
// (Web Speech API, no account or download needed). Reads one block at a time, highlights the
// block being read and scrolls it into view. Hidden in browsers without speech support.
const BLOCKS = "h1, h2, h3, p, li, dt, dd, summary, blockquote, figcaption";

function readableBlocks() {
  const main = document.getElementById("main");
  if (!main) return [];
  return [...main.querySelectorAll(BLOCKS)].filter((el) => {
    if (el.closest("[aria-hidden='true'], .read-aloud, nav, .visually-hidden, dialog, .marquee")) return false;
    // Skip list items / paragraphs that contain other blocks we will read anyway.
    if (el.querySelector("p, li, h2, h3")) return false;
    if (!el.offsetParent && getComputedStyle(el).position !== "fixed") return false; // not visible
    return el.innerText.trim().length > 1;
  });
}

export default function ReadAloud() {
  const [supported, setSupported] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | playing | paused
  const queue = useRef([]);
  const index = useRef(0);
  const current = useRef(null);
  const run = useRef(0); // ignores events from a cancelled reading
  const { pathname } = useLocation();

  useEffect(() => { setSupported("speechSynthesis" in window && "SpeechSynthesisUtterance" in window); }, []);

  function clearHighlight() {
    current.current?.classList.remove("reading-now");
    current.current = null;
  }

  function stop() {
    run.current += 1;
    window.speechSynthesis?.cancel();
    clearHighlight();
    queue.current = [];
    setStatus("idle");
  }

  // Stop when leaving the page.
  useEffect(() => stop, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  function speakNext() {
    clearHighlight();
    const el = queue.current[index.current];
    if (!el) { setStatus("idle"); return; }
    current.current = el;
    el.classList.add("reading-now");
    el.scrollIntoView({ block: "center", behavior: document.documentElement.getAttribute("data-motion") === "off" ? "auto" : "smooth" });
    const u = new SpeechSynthesisUtterance(el.innerText.replace(/\s+/g, " ").trim());
    u.lang = "en-US";
    u.rate = 0.95;
    const id = run.current;
    u.onend = () => { if (id !== run.current) return; index.current += 1; speakNext(); };
    u.onerror = (e) => { if (id === run.current && e.error !== "interrupted" && e.error !== "canceled") stop(); };
    window.speechSynthesis.speak(u);
  }

  function play() {
    if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("playing");
      return;
    }
    run.current += 1;
    window.speechSynthesis.cancel();
    queue.current = readableBlocks();
    index.current = 0;
    setStatus("playing");
    speakNext();
  }

  function pause() {
    window.speechSynthesis.pause();
    setStatus("paused");
  }

  if (!supported) return null;

  return (
    <div className="read-aloud" role="group" aria-label="Listen to this page">
      {status === "playing" ? (
        <button type="button" className="ra-btn" onClick={pause}><Pause size={18} aria-hidden="true" /> Pause</button>
      ) : (
        <button type="button" className="ra-btn" onClick={play}>
          {status === "paused" ? <Play size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          {status === "paused" ? "Resume" : "Listen to this page"}
        </button>
      )}
      {status !== "idle" && (
        <button type="button" className="ra-btn ra-stop" onClick={stop}><Square size={16} aria-hidden="true" /> Stop</button>
      )}
      <span className="visually-hidden" role="status">
        {status === "playing" ? "Reading the page aloud." : status === "paused" ? "Reading paused." : ""}
      </span>
    </div>
  );
}
