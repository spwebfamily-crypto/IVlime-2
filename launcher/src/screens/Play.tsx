import { ArrowRight, Check, ChevronRight, FolderOpen, Gauge, ListChecks, Play as PlayIcon, Square } from "lucide-react";
import logo from "../assets/ivlime2.svg";
import { Progress, Status, View } from "../lib/api";

const upscaler: Record<string, string> = {
  off: "Native", dlaa: "DLAA", quality: "DLSS Quality",
  balanced: "DLSS Balanced", performance: "DLSS Performance",
};

export function Play({ view, status, progress, onLibrary, onSettings, onPrerequisites, onLaunch, onStop }: {
  view: View;
  status: Status;
  progress: Progress | null;
  onLibrary: () => void;
  onSettings: () => void;
  onPrerequisites: () => void;
  onLaunch: () => void;
  onStop: () => void;
}) {
  const options = view.config.options;
  const hasBuild = Boolean(view.config.gameDir);
  const running = status.state === "running";
  const preparing = status.state === "preparing";
  const busy = running || preparing;
  const percent = progress && progress.total > 0 ? Math.min(100, Math.round(progress.current / progress.total * 100)) : null;
  const title = running ? "SYSTEM ONLINE" : preparing ? "INITIALIZING" : hasBuild ? "READY TO PLAY" : "CONNECT YOUR BUILD";
  const hint = !view.engineBundled
    ? "This build needs the engine to launch the game."
    : running ? status.message
    : preparing ? progress?.detail || progress?.label || status.message
    : status.state === "error" ? status.message
    : !hasBuild ? "Choose your game folder in Library to get started."
    : view.config.preloaded == null ? "First launch prepares shaders and can take a while."
    : "Everything is in place. Press play when you're ready.";

  return (
    <div className="page citrus-home">
      <header className="citrus-page-header">
        <div className="citrus-eyebrow"><span className="citrus-eyebrow-dot" /> IVLIME // RUNTIME STATUS <span className="citrus-eyebrow-line" /></div>
        <span className="citrus-edition">BUILD 02 // SYSTEM READY</span>
      </header>

      <section className="citrus-hero" aria-labelledby="citrus-title">
        <div className="citrus-hero-copy">
          <div className="citrus-hero-brand"><img src={logo} alt="" /><span>IVlime <b>2</b></span></div>
          <p className="citrus-hero-kicker">GRAPHICS TRANSLATION // ENGINE CONTROL</p>
          <h1 id="citrus-title">{title}</h1>
          <p className={`citrus-hero-hint ${status.state === "error" ? "is-error" : ""}`} role={status.state === "error" ? "alert" : undefined}>{hint}</p>
          {preparing && <div className="citrus-progress" aria-label="Launch preparation progress"><span style={{ width: `${percent ?? 25}%` }} /></div>}
          <div className="citrus-hero-actions">
            <button className="citrus-play-button" disabled={!view.engineBundled || busy} onClick={hasBuild ? onLaunch : onLibrary}>
              {hasBuild ? <PlayIcon size={20} fill="currentColor" /> : <FolderOpen size={20} />}
              {preparing ? percent != null ? `Preparing ${percent}%` : "Preparing" : running ? "Running" : hasBuild ? "Launch game" : "Add build"}
              <ArrowRight size={19} />
            </button>
            {busy && <button className="citrus-stop-button" onClick={onStop}><Square size={13} fill="currentColor" /> {preparing ? "Cancel" : "Stop"}</button>}
          </div>
        </div>
        <div className="citrus-hero-art" aria-hidden="true">
          <div className="citrus-lemon"><div className="citrus-lemon-core" /></div>
          <div className="citrus-art-stamp">IV // 02</div>
        </div>
        <span className="citrus-hero-index">01 / EXECUTE</span>
      </section>

      <section className="citrus-dashboard" aria-label="Quick setup">
        <button className="citrus-tile" onClick={onLibrary}>
          <span className="citrus-tile-icon"><FolderOpen size={21} /></span>
          <span className="citrus-tile-copy"><small>YOUR GAME</small><strong>{hasBuild ? "Build connected" : "Add your build"}</strong><em>{hasBuild ? "Manage game files" : "Select a game folder"}</em></span>
          {hasBuild ? <Check className="citrus-tile-arrow" size={19} /> : <ChevronRight className="citrus-tile-arrow" size={20} />}
        </button>
        <button className="citrus-tile" onClick={onSettings}>
          <span className="citrus-tile-icon"><Gauge size={21} /></span>
          <span className="citrus-tile-copy"><small>PERFORMANCE</small><strong>{options.preset === "custom" ? "Custom" : options.preset} graphics</strong><em>{options.console === "series-x" ? "Series X" : "Series S"} · {upscaler[options.dlss] ?? options.dlss}</em></span>
          <ChevronRight className="citrus-tile-arrow" size={20} />
        </button>
        <button className="citrus-tile" onClick={onPrerequisites}>
          <span className="citrus-tile-icon"><ListChecks size={21} /></span>
          <span className="citrus-tile-copy"><small>GOOD TO GO?</small><strong>Check your setup</strong><em>Drivers, runtime and storage</em></span>
          <ChevronRight className="citrus-tile-arrow" size={20} />
        </button>
      </section>
      <footer className="citrus-home-footer"><span>MAKE EVERY FRAME COUNT // IVLIME CORE</span><span>IVLIME 2 · {view.appVersion}</span></footer>
    </div>
  );
}
