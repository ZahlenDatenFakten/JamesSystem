"use client";

import { useState, useEffect } from "react";
import { X, FileText, CheckCircle2 } from "lucide-react";

type CreateCaseModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function CreateCaseModal({ isOpen, onClose }: CreateCaseModalProps) {
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setStep(1);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    setTimeout(() => {
      onClose();
    }, 2500);
  };

  if (!mounted || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-2xl overflow-hidden bg-white dark:bg-slate-900 rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300">
        
        {step === 1 ? (
          <>
            <div className="bg-[#1e3685] dark:bg-slate-950 p-6 flex justify-between items-center text-white border-b border-blue-800 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-100" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Завести новое дело</h2>
                  <p className="text-blue-200 text-sm">Формирование материалов производства</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-blue-200 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Наименование дела <span className="text-red-500">*</span></label>
                  <input type="text" required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-[#1e3685] focus:border-[#1e3685] dark:focus:ring-blue-500 block p-3" placeholder="Например: Дело о коррупции..." />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Приоритет <span className="text-red-500">*</span></label>
                    <select required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-[#1e3685] focus:border-[#1e3685] dark:focus:ring-blue-500 block p-3">
                      <option value="Обычный">Обычный</option>
                      <option value="Средний">Средний</option>
                      <option value="Высокий">Высокий</option>
                      <option value="Особый контроль">Особый контроль</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Категория</label>
                    <select required className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-[#1e3685] focus:border-[#1e3685] dark:focus:ring-blue-500 block p-3">
                      <option value="Экономические">Экономические преступления</option>
                      <option value="Должностные">Должностные преступления</option>
                      <option value="Экологические">Экологические</option>
                      <option value="Иное">Иное</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Основание / Фабула <span className="text-red-500">*</span></label>
                  <textarea required rows={5} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-[#1e3685] focus:border-[#1e3685] dark:focus:ring-blue-500 block p-3" placeholder="Краткое описание обстоятельств дела..."></textarea>
                </div>

                <div className="pt-6 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                  <button type="button" onClick={onClose} className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                    Отмена
                  </button>
                  <button type="submit" className="bg-[#1e3685] dark:bg-blue-600 hover:bg-[#111b31] dark:hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-lg shadow-blue-900/20 transition-all">
                    Зарегистрировать дело
                  </button>
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="p-16 text-center animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">Дело успешно заведено!</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Новому производству присвоен уникальный номер. Вы можете найти его в реестре.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
