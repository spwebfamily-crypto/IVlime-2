import { getCurrentWindow } from "@tauri-apps/api/window";
import { Minus, Square, X } from "lucide-react";

export function TitleBar() {
  const win = getCurrentWindow();
  return (
    <div
      data-tauri-drag-region
      className="citrus-titlebar relative z-50 flex h-9 shrink-0 select-none items-center justify-end px-2"
    >
      <span data-tauri-drag-region className="mr-auto text-[10px] tracking-[.25em]">
        IVLIME 2 &nbsp; / &nbsp; SYSTEM ONLINE
      </span>
      <div className="flex items-center gap-0.5">
        <WinButton onClick={() => win.minimize()} label="Minimize">
          <Minus size={14} />
        </WinButton>
        <WinButton onClick={() => win.toggleMaximize()} label="Maximize">
          <Square size={11} />
        </WinButton>
        <WinButton onClick={() => win.close()} label="Close" danger>
          <X size={14} />
        </WinButton>
      </div>
    </div>
  );
}

function WinButton({ children, onClick, label, danger }: { children: React.ReactNode; onClick: () => void; label: string; danger?: boolean }) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      className={`citrus-win-button grid h-7 w-9 place-items-center rounded-md transition-colors duration-150 ${
        danger ? "hover:bg-red-600/90" : "hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}
