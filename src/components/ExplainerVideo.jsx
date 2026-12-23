import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Captions, ChevronDown, FileText, Play, RotateCcw } from "lucide-react";

export const VIDEO = {
  src: "/media/earnability-how-it-works.mp4",
  poster: "/media/how-it-works-cover.webp",
  duration: "1:29",
  durationLabel: "1 minute 29 seconds",
};

// What is said (and shown as captions) in the video, by chapter, for people who can't watch or hear it.
// `at` is the start time in seconds. Update these if the video is re-edited.
const CHAPTERS = [
  { at: 0, title: "The reality", text: "One in four adults in the United States lives with a disability. In Canada, it’s twenty-seven percent." },
  { at: 8, title: "The real barrier", text: "Millions of them want to work. But the barrier isn’t their ability. It’s everything around it." },
  { at: 13, title: "What EarnAbility does", text: "EarnAbility is here to change that, with free, practical guidance to turn your skills into income." },
  { at: 20, title: "Step 1 · A free call", text: "It starts with a free, thirty-minute call with an advisor, by video, phone or text. A real person, who listens to your goals, your skills and what helps you work well." },
  { at: 32, title: "Step 2 · Choose your path", text: "Together, you choose a path that fits your life: remote work, freelancing, a small home business, teaching, or a job with an employer." },
  { at: 41, title: "Step 3 · Skills and tools", text: "Then you build skills with free courses and get the right tools. Many are free, or already built into your phone." },
  { at: 47, title: "Know your rights", text: "You’ll know your rights, too. Employers must provide reasonable accommodations, and sharing your disability is usually your choice." },
  { at: 56, title: "Keep your benefits", text: "In most cases, you can earn and still keep part of your support. On Social Security Disability, you can even test work for nine months and keep your full benefit." },
  { at: 68, title: "Step 4 · Your first paycheck", text: "Step by step, at your own pace, you go from “I want to work” to your first paycheck." },
  { at: 74, title: "Our promise", text: "It’s always free. No jargon. No pressure. And you never pay to get a job." },
  { at: 80, title: "Your next step", text: "Your skills have value. Book your free call with EarnAbility today." },
];

const clock = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
const spoken = (sec) => {
  const m = Math.floor(sec / 60), s = sec % 60;
  return [m && `${m} minute${m > 1 ? "s" : ""}`, (s || !m) && `${s} second${s === 1 ? "" : "s"}`].filter(Boolean).join(" ");
};

/** Click-to-play promo video: nothing downloads until the visitor presses play. */
export default function ExplainerVideo() {
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [active, setActive] = useState(-1);
  const videoRef = useRef(null);
  const boxRef = useRef(null);
  const pendingSeek = useRef(null);

  // Jump to a chapter: starts the video if needed, then seeks once it can.
  const seekTo = (sec) => {
    setEnded(false);
    boxRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const v = videoRef.current;
    if (!started || !v) { pendingSeek.current = sec; setStarted(true); return; }
    v.currentTime = sec;
    v.play().catch(() => {});
    v.focus({ preventScroll: true });
  };

  const onTime = (e) => {
    const t = e.currentTarget.currentTime;
    let i = -1;
    CHAPTERS.forEach((c, n) => { if (t >= c.at) i = n; });
    setActive(i);
  };

  const play = () => {
    setEnded(false);
    if (!started) { setStarted(true); return; } // autoPlay + focus happen once the <video> mounts
    const v = videoRef.current;
    if (v) { v.currentTime = 0; v.play().catch(() => {}); v.focus(); }
  };

  useEffect(() => {
    if (started && videoRef.current) videoRef.current.focus({ preventScroll: true });
  }, [started]);

  // Pause when the visitor scrolls well past the video.
  useEffect(() => {
    if (!started || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      const v = videoRef.current;
      if (v && !e.isIntersecting && !v.paused) v.pause();
    }, { threshold: 0.15 });
    io.observe(boxRef.current);
    return () => io.disconnect();
  }, [started]);

  return (
    <div className="explainer-video">
      <div className="explainer-frame" ref={boxRef}>
        {started ? (
          <video
            ref={videoRef}
            src={VIDEO.src}
            poster={VIDEO.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            tabIndex={-1}
            aria-label="EarnAbility: how it works, 1 minute 29 seconds, with on-screen captions"
            onLoadedMetadata={(e) => {
              if (pendingSeek.current != null) { e.currentTarget.currentTime = pendingSeek.current; pendingSeek.current = null; }
            }}
            onPlay={() => setEnded(false)}
            onTimeUpdate={onTime}
            onEnded={() => { setEnded(true); setActive(-1); }}
          />
        ) : (
          <button type="button" id="watch-video" className="explainer-poster" onClick={play}>
            <span className="visually-hidden">Play video: How EarnAbility works,</span>
            <img src={VIDEO.poster} width="1280" height="720" loading="lazy" decoding="async" alt="" />
            <span className="explainer-play" aria-hidden="true"><Play size={34} fill="currentColor" /></span>
            <span className="explainer-chips">
              <span className="explainer-chip"><span className="visually-hidden">length </span>{VIDEO.duration}</span>
              <span className="explainer-chip"><Captions size={15} aria-hidden="true" /> Captions on screen</span>
            </span>
          </button>
        )}

        {ended && (
          <div className="explainer-end" role="region" aria-label="Video finished">
            <p className="explainer-end-title">Ready for your first step?</p>
            <p className="explainer-end-sub">A free 30-minute call by video, phone or text.</p>
            <div className="explainer-end-actions">
              <Link className="btn btn-primary btn-lg" to="/book"><CalendarCheck size={19} aria-hidden="true" /> Book a free call</Link>
              <button type="button" className="btn btn-light" onClick={play}><RotateCcw size={17} aria-hidden="true" /> Watch again</button>
            </div>
          </div>
        )}
      </div>

      <details className="explainer-transcript">
        <summary>
          <span className="tx-badge" aria-hidden="true"><FileText size={20} /></span>
          <span className="tx-head">
            <span className="tx-title">Video transcript</span>
            <span className="tx-sub">{CHAPTERS.length} chapters · {VIDEO.duration} · Read the whole video as text</span>
          </span>
          <span className="tx-toggle" aria-hidden="true"><span className="tx-show">Show</span><span className="tx-hide">Hide</span><ChevronDown size={18} /></span>
        </summary>

        <div className="tx-body">
          <p className="tx-hint">Select a time to jump to that part of the video.</p>
          <ol className="tx-list">
            {CHAPTERS.map((c, i) => (
              <li key={c.at} className={i === active ? "is-active" : undefined} aria-current={i === active ? "true" : undefined}>
                <button type="button" className="tx-time" onClick={() => seekTo(c.at)}
                  aria-label={`Play from ${spoken(c.at)}: ${c.title}`}>
                  <Play size={11} fill="currentColor" aria-hidden="true" /> {clock(c.at)}
                </button>
                <div className="tx-text">
                  <h3 className="tx-chapter">{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="tx-foot">
            <p><Captions size={17} aria-hidden="true" /> Everything said in the video is also shown as captions on screen.</p>
            <Link className="tx-cta" to="/book">Book a free call <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </details>
    </div>
  );
}
