"use client";

import { useState } from "react";
import { CaseModal } from "@/components/case-modal";
import { CreateCaseModal } from "@/components/create-case-modal";

export default function ProsecutorPage() {
  const [activeTab, setActiveTab] = useState<'cases' | 'appeals'>('cases');
  const [isCaseModalOpen, setIsCaseModalOpen] = useState(false);
  const [isCreateCaseModalOpen, setIsCreateCaseModalOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState<any>(null);

  const caseFiles = [
    { id: 'УД-2026-001', title: 'Дело о коррупции в сфере госзакупок', date: '15.08.2026', status: 'Открыто', priority: 'Высокий' },
    { id: 'УД-2026-002', title: 'Нарушение экологического законодательства', date: '12.08.2026', status: 'В производстве', priority: 'Средний' },
    { id: 'УД-2026-003', title: 'Превышение должностных полномочий', date: '08.08.2026', status: 'Передано в суд', priority: 'Высокий' },
  ];

  const appeals = [
    { id: 'ОБР-77-2026', type: 'Жалоба', author: 'Иванов И.И.', subject: 'Жалоба на бездействие должностных лиц', date: '18.08.2026', status: 'Новое', assigned: 'Отдел по надзору за соблюдением прав граждан' },
    { id: 'ОБР-77-2027', type: 'Заявление', author: 'Смирнова А.В.', subject: 'Заявление о мошеннических действиях УК', date: '17.08.2026', status: 'В работе', assigned: 'Управление по надзору за исполнением федерального законодательства' },
    { id: 'ОБР-77-2028', type: 'Заявление', author: 'Петров В.С.', subject: 'Нарушение трудового законодательства', date: '16.08.2026', status: 'Завершено', assigned: 'Отдел по надзору за соблюдением прав граждан' },
  ];

  const handleOpenCase = (cf: any) => {
    setSelectedCase(cf);
    setIsCaseModalOpen(true);
  };

  return (
    <>
      <div className="space-y-10 animate-in fade-in duration-500">
        {/* Header Section */}
        <div className="bg-gradient-to-br from-[#1e3685] to-[#111b31] dark:from-slate-900 dark:to-slate-950 text-white rounded-[2.5rem] p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between border dark:border-slate-800">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-blue-100 text-sm font-semibold tracking-wider mb-6 border border-white/30 backdrop-blur-md">
              ВЫСШИЙ НАДЗОРНЫЙ ОРГАН
            </span>
            <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
              Генеральная <br />Прокуратура РФ
            </h1>
            <p className="text-xl text-blue-100/90 font-light max-w-xl">
              Единая федеральная централизованная система органов, осуществляющих надзор за соблюдением Конституции Российской Федерации и исполнением законов.
            </p>
          </div>
          <div className="hidden md:block relative z-10 pr-10">
            <div className="w-48 h-48 bg-white/10 rounded-full backdrop-blur-lg flex items-center justify-center border border-white/20 shadow-inner">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 bg-slate-200/50 dark:bg-slate-800/50 p-1.5 rounded-2xl max-w-md">
          <button 
            onClick={() => setActiveTab('cases')}
            className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-300 ${activeTab === 'cases' ? 'bg-white dark:bg-slate-700 text-[#1e3685] dark:text-blue-200 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-white/50 dark:hover:bg-slate-700/50'}`}
          >
            Уголовные дела
          </button>
          <button 
            onClick={() => setActiveTab('appeals')}
            className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-300 ${activeTab === 'appeals' ? 'bg-white dark:bg-slate-700 text-[#1e3685] dark:text-blue-200 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-white/50 dark:hover:bg-slate-700/50'}`}
          >
            Обращения граждан
          </button>
        </div>

        {/* Cases Section */}
        {activeTab === 'cases' && (
          <div className="animate-in slide-in-from-right-8 duration-300">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-bold text-[#1e3685] dark:text-blue-200 mb-2 tracking-tight">Реестр уголовных дел</h2>
                <p className="text-slate-500 dark:text-slate-400">Система электронного документооборота следственных материалов</p>
              </div>
              <button 
                type="button"
                onClick={() => setIsCreateCaseModalOpen(true)}
                className="bg-[#1e3685] dark:bg-blue-600 hover:bg-[#111b31] dark:hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-blue-900/20 dark:shadow-none transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Завести новое дело
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseFiles.map((cf, idx) => (
                <div 
                  key={idx} 
                  onClick={() => handleOpenCase(cf)}
                  className="group cursor-pointer bg-white dark:bg-slate-800 rounded-2xl p-6 border-l-4 border-[#1e3685] dark:border-blue-500 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 dark:from-blue-900/20 to-transparent -mr-16 -mt-16 rounded-full transition-transform group-hover:scale-150"></div>
                  
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <span className="font-mono text-xs font-bold text-[#1e3685] dark:text-blue-300 bg-blue-50 dark:bg-blue-900/40 px-3 py-1 rounded-lg border border-blue-100 dark:border-blue-800">
                      {cf.id}
                    </span>
                    <span className={`text-xs font-bold px-3 py-1 rounded-lg ${
                      cf.status === 'Открыто' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 
                      cf.status === 'В производстве' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 
                      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                    }`}>
                      {cf.status}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-3 relative z-10 leading-snug">
                    {cf.title}
                  </h3>
                  
                  <div className="mt-auto pt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-700 relative z-10">
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {cf.date}
                    </div>
                    <button className="text-[#1e3685] dark:text-blue-400 font-semibold text-sm hover:underline flex items-center gap-1 group-hover:gap-2 transition-all">
                      Материалы 
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Appeals Section */}
        {activeTab === 'appeals' && (
          <div className="animate-in slide-in-from-right-8 duration-300">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-bold text-[#1e3685] dark:text-blue-200 mb-2 tracking-tight">Реестр обращений граждан</h2>
                <p className="text-slate-500 dark:text-slate-400">Система автоматизированного распределения поступающих заявлений и жалоб (ФЗ-59)</p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse"></span>
                Синхронизировано
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-sm">
                    <th className="py-4 px-6 font-medium">№ и Дата</th>
                    <th className="py-4 px-6 font-medium">Заявитель и Тип</th>
                    <th className="py-4 px-6 font-medium">Суть обращения</th>
                    <th className="py-4 px-6 font-medium">Распределение</th>
                    <th className="py-4 px-6 font-medium">Статус</th>
                    <th className="py-4 px-6 font-medium text-right">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {appeals.map((a, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group cursor-pointer">
                      <td className="py-4 px-6">
                        <div className="font-mono text-sm font-bold text-[#1e3685] dark:text-blue-300">{a.id}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{a.date}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-medium text-slate-800 dark:text-slate-200">{a.author}</div>
                        <div className="text-xs font-semibold mt-1 text-slate-500 dark:text-slate-400 uppercase tracking-wider">{a.type}</div>
                      </td>
                      <td className="py-4 px-6 max-w-xs">
                        <div className="text-sm text-slate-700 dark:text-slate-300 truncate" title={a.subject}>{a.subject}</div>
                      </td>
                      <td className="py-4 px-6 max-w-xs">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 truncate max-w-full" title={a.assigned}>
                          <span className="truncate">{a.assigned}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          a.status === 'Новое' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 
                          a.status === 'В работе' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 
                          'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        }`}>
                          {a.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button className="text-[#1e3685] dark:text-blue-400 font-semibold text-sm hover:underline opacity-0 group-hover:opacity-100 transition-opacity">
                          Открыть
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <CaseModal 
        isOpen={isCaseModalOpen} 
        onClose={() => setIsCaseModalOpen(false)} 
        caseData={selectedCase} 
      />
      
      <CreateCaseModal 
        isOpen={isCreateCaseModalOpen} 
        onClose={() => setIsCreateCaseModalOpen(false)} 
      />
    </>
  );
}
