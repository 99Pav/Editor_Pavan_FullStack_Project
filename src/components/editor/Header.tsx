import { FileText, Save, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  documentTitle: string;
  onTitleChange: (title: string) => void;
  onExport: () => void;
}

export const Header = ({ documentTitle, onTitleChange, onExport }: HeaderProps) => {
  return (
    <header className="bg-header text-header-foreground no-print">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/20">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">LegalBridge</h1>
            <p className="text-xs text-white/70">Document Editor</p>
          </div>
        </div>

        {/* Document Title */}
        <div className="flex-1 max-w-md mx-8">
          <input
            type="text"
            value={documentTitle}
            onChange={(e) => onTitleChange(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-white/15 transition-all"
            placeholder="Untitled Document"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10 gap-2"
            onClick={onExport}
          >
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>
    </header>
  );
};
