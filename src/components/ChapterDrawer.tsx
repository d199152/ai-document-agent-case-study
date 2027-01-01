import { useEffect } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { PDF_DOWNLOAD_URL } from '../data/caseStudyData';

export interface ChapterItem {
  num: string;
  id: string;
  title: string;
  subtitle: string;
}

export const CHAPTER_DIRECTORY: ChapterItem[] = [
  { num: '00', id: 'overview', title: '概覽與核心成效', subtitle: 'From Prompt To Governance' },
  { num: '01', id: 'research', title: '探索研究與卡點分析', subtitle: '六位第一線公務員訪談洞察' },
  { num: '02', id: 'audience', title: '目標族群與產品策略', subtitle: '引導式起草與輔助式編修雙策略' },
  { num: '03', id: 'multi-agent', title: '三代理人協作設計', subtitle: '追問、撰寫、檢核與人工把關' },
  { num: '04', id: 'validation', title: '多代理人架構驗證', subtitle: 'SUS 與 IQ 資訊品質實測' },
  { num: '05', id: 'experiment', title: '上線後 A/B 模型實驗', subtitle: 'FoxBrain 與 Gemma 4 交叉對照' },
  { num: '06', id: 'design', title: '產品介面與互動細節', subtitle: '可控的公文工作台體驗' },
];

interface ChapterDrawerProps {
  open: boolean;
  activeId: string;
  onClose: () => void;
}

export function ChapterDrawer({ open, activeId, onClose }: ChapterDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/35 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="章節目錄"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col justify-between border-l border-line bg-paper p-7 shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-y-auto pr-1">
          <div className="flex items-center justify-between border-b border-line pb-5">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-terracotta uppercase">
                Case Study Index
              </p>
              <h2 className="mt-1 text-lg font-bold text-ink">章節目錄</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉章節目錄"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-body transition-colors hover:bg-stone hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="mt-5 divide-y divide-line/80" aria-label="案例章節快速跳轉">
            {CHAPTER_DIRECTORY.map((ch) => {
              const isCurrent = activeId === ch.id;
              return (
                <a
                  key={ch.id}
                  href={`#${ch.id}`}
                  onClick={onClose}
                  className={`group flex items-baseline justify-between gap-4 py-3.5 transition-colors ${
                    isCurrent ? 'text-terracotta' : 'text-ink hover:text-terracotta'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                      {ch.num}
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-snug">{ch.title}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{ch.subtitle}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 border-t border-line pt-5">
          <a
            href={PDF_DOWNLOAD_URL}
            download="AI公文代理人_作品集案例.pdf"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-deep"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            下載完整 PDF 簡報
          </a>
        </div>
      </div>
    </div>
  );
}
