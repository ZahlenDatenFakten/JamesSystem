export default function ProsecutorPage() {
  const caseFiles = [
    { id: 'CF-2026-001', title: 'Дело о коррупции в сфере закупок', date: '15.08.2026', status: 'Открыто', priority: 'Высокий' },
    { id: 'CF-2026-002', title: 'Нарушение экологического законодательства', date: '12.08.2026', status: 'В расследовании', priority: 'Средний' },
    { id: 'CF-2026-003', title: 'Превышение должностных полномочий', date: '08.08.2026', status: 'Закрыто', priority: 'Высокий' },
  ];

  return (
    <div className="space-y-10">
      {/* Header Section with elegant distinct styling */}
      <div className="bg-gradient-to-br from-[#1e3685] to-[#111b31] text-white rounded-[2.5rem] p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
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

      {/* Case Files Section - Completely different modern design */}
      <div className="mt-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-[#1e3685] mb-2 tracking-tight">Реестр Кейс-Файлов</h2>
            <p className="text-slate-500">Система электронного документооборота следственных материалов</p>
          </div>
          <button className="bg-[#1e3685] hover:bg-[#111b31] text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-blue-900/20 transition-all flex items-center gap-2 transform hover:-translate-y-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Создать Кейс-Файл
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseFiles.map((cf, idx) => (
            <div key={idx} className="group bg-white rounded-2xl p-6 border-l-4 border-[#1e3685] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-transparent -mr-16 -mt-16 rounded-full transition-transform group-hover:scale-150"></div>
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <span className="font-mono text-xs font-bold text-[#1e3685] bg-blue-50 px-3 py-1 rounded-lg">
                  {cf.id}
                </span>
                <span className={`text-xs font-bold px-3 py-1 rounded-lg ${
                  cf.status === 'Открыто' ? 'bg-green-100 text-green-700' : 
                  cf.status === 'В расследовании' ? 'bg-amber-100 text-amber-700' : 
                  'bg-slate-100 text-slate-700'
                }`}>
                  {cf.status}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-slate-800 mb-3 relative z-10 leading-snug">
                {cf.title}
              </h3>
              
              <div className="mt-auto pt-6 flex items-center justify-between border-t border-slate-100 relative z-10">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {cf.date}
                </div>
                <button className="text-[#1e3685] font-semibold text-sm hover:underline flex items-center gap-1 group-hover:gap-2 transition-all">
                  Открыть 
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
