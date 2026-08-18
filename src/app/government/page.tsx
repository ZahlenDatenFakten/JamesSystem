export default function GovernmentPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-[#111b31] dark:bg-slate-900 text-white rounded-3xl p-10 shadow-xl relative overflow-hidden border dark:border-slate-800">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-96 w-96" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Правительство РФ</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Высший исполнительный орган государственной власти Российской Федерации. 
            Координация работы министерств и ведомств.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <h3 className="text-2xl font-bold text-[#111b31] dark:text-blue-100 mb-4">Документы и постановления</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Официальный реестр постановлений, распоряжений и других актов Правительства.
          </p>
          <button className="bg-[#111b31] dark:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-opacity-90 transition-all">
            Открыть реестр
          </button>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <h3 className="text-2xl font-bold text-[#111b31] dark:text-blue-100 mb-4">Состав кабинета</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Структура и руководство федеральных министерств, служб и агентств.
          </p>
          <button className="bg-[#111b31] dark:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-opacity-90 transition-all">
            Просмотр структуры
          </button>
        </div>
      </div>
    </div>
  );
}
