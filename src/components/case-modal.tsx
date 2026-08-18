"use client";

import { useState, useEffect } from "react";
import { X, Printer, Download, Share2, ShieldAlert } from "lucide-react";

type CaseModalProps = {
  isOpen: boolean;
  onClose: () => void;
  caseData: {
    id: string;
    title: string;
    date: string;
    status: string;
    priority: string;
  } | null;
};

export function CaseModal({ isOpen, onClose, caseData }: CaseModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!mounted || !isOpen || !caseData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#fdfbf7] dark:bg-slate-900 rounded-sm shadow-2xl animate-in zoom-in-95 duration-300 border-l-[16px] border-l-[#1e3685] dark:border-l-blue-900">
        
        {/* Document Header Controls */}
        <div className="sticky top-0 z-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 p-4 flex justify-between items-center">
          <div className="flex gap-2">
            <button className="p-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors" title="Печать">
              <Printer className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors" title="Скачать PDF">
              <Download className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors" title="Поделиться">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Paper content */}
        <div className="p-8 md:p-16 text-slate-900 dark:text-slate-200 font-serif relative">
          
          {/* Watermark / Seal */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] dark:opacity-5 pointer-events-none">
            <ShieldAlert className="w-[500px] h-[500px]" />
          </div>

          <div className="text-center mb-12">
            <h3 className="text-xl font-bold uppercase tracking-widest text-[#1e3685] dark:text-blue-400 mb-2">
              Генеральная Прокуратура Российской Федерации
            </h3>
            <div className="w-24 h-1 bg-[#1e3685] dark:bg-blue-600 mx-auto mb-4"></div>
            <h1 className="text-4xl font-black mb-2">МАТЕРИАЛЫ ДЕЛА</h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 font-mono tracking-wider">
              {caseData.id}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 border-y-2 border-slate-300 dark:border-slate-700 py-8 relative z-10">
            <div>
              <p className="text-sm uppercase text-slate-500 dark:text-slate-400 font-bold mb-1">Наименование производства</p>
              <p className="text-xl font-bold">{caseData.title}</p>
            </div>
            <div>
              <p className="text-sm uppercase text-slate-500 dark:text-slate-400 font-bold mb-1">Статус производства</p>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 text-sm font-bold uppercase rounded border ${
                  caseData.status === 'Открыто' ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800' : 
                  caseData.status === 'В производстве' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800' : 
                  'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800'
                }`}>
                  {caseData.status}
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-sm italic">Обновлено: {caseData.date}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed relative z-10">
            <p>
              <strong>СУТЬ ДЕЛА:</strong> Настоящие материалы собраны в рамках осуществления прокурорского надзора. В ходе проведенных мероприятий установлено наличие достаточных данных, указывающих на признаки состава правонарушения.
            </p>
            <p>
              <strong>ОСНОВАНИЕ ДЛЯ ВОЗБУЖДЕНИЯ:</strong> Постановление от {caseData.date}. Присвоен приоритет: <span className="font-bold underline">{caseData.priority}</span>.
            </p>
            
            <div className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded border border-slate-300 dark:border-slate-700 font-mono text-sm mt-8">
              <p className="font-bold mb-2 text-slate-700 dark:text-slate-300">ПРИЛОЖЕННЫЕ ДОКУМЕНТЫ:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400">
                <li>Рапорт об обнаружении признаков преступления (стр. 1-2)</li>
                <li>Объяснения свидетелей (стр. 3-15)</li>
                <li>Акт проверки соблюдения законодательства (стр. 16-24)</li>
              </ul>
            </div>
          </div>

          <div className="mt-20 flex justify-between items-end border-t-2 border-slate-300 dark:border-slate-700 pt-8 relative z-10">
            <div>
              <p className="mb-8">Прокурор / Следователь</p>
              <div className="w-48 h-px bg-slate-400 dark:bg-slate-600 mb-2"></div>
              <p className="text-sm text-slate-500 dark:text-slate-400">(Подпись, Ф.И.О.)</p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 border-4 border-[#1e3685]/20 dark:border-blue-500/20 rounded-full flex items-center justify-center mb-2 mx-auto rotate-12">
                <span className="text-[#1e3685]/40 dark:text-blue-500/40 font-bold text-xl uppercase tracking-widest border-y-2 border-[#1e3685]/40 dark:border-blue-500/40 py-1">ПЕЧАТЬ</span>
              </div>
              <p className="text-sm font-bold text-[#1e3685] dark:text-blue-400">ГЕНПРОКУРАТУРА РФ</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
