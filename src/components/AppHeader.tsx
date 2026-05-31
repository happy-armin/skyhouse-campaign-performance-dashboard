import { BarChart3, Upload } from "lucide-react";

interface AppHeaderProps {
  onUploadClick: () => void;
}

// The header stays small on purpose; upload behavior lives in App where the file input exists.
export function AppHeader({ onUploadClick }: AppHeaderProps) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-icon">
          <BarChart3 size={20} strokeWidth={2} />
        </span>
        <h1>SkyHouse</h1>
      </div>
      <button className="upload-button" type="button" onClick={onUploadClick}>
        <Upload size={17} />
        Upload CSV
      </button>
    </header>
  );
}
