import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center space-y-12 py-12">
      <div className="text-center space-y-6 max-w-3xl">
        <div className="flex justify-center space-x-1 mb-4">
          <div className="w-16 h-2 bg-white dark:bg-slate-300 border border-slate-200 dark:border-transparent shadow-sm"></div>
          <div className="w-16 h-2 bg-blue-600 shadow-sm"></div>
          <div className="w-16 h-2 bg-red-600 shadow-sm"></div>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#111b31] dark:text-blue-100 tracking-tight">
          Государственный портал Российской Федерации
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300">
          Единая система взаимодействия граждан и государственных ведомств. 
          Выберите необходимый раздел для начала работы или подайте обращение.
        </p>
      </div>

      {/* Гражданский портал - Главный акцент */}
      <div className="w-full max-w-5xl">
        <Link href="/portal" className="group block w-full">
          <div className="bg-gradient-to-r from-red-800 to-red-600 text-white p-8 md:p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-1 relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
            <div className="relative z-10 text-center md:text-left mb-6 md:mb-0">
              <h2 className="text-3xl font-bold mb-3 flex items-center justify-center md:justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Гражданский портал
              </h2>
              <p className="text-red-100 text-lg max-w-xl">
                Подача электронных обращений, жалоб и заявлений в органы прокуратуры РФ согласно Федеральному закону № 59-ФЗ.
              </p>
            </div>
            <div className="relative z-10 bg-white text-red-700 font-bold px-8 py-4 rounded-xl shadow-lg group-hover:bg-red-50 transition-colors whitespace-nowrap">
              Подать обращение
            </div>
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        <Link href="/government" className="group">
          <div className="flex flex-col h-full items-center p-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-lg hover:border-[#111b31] dark:hover:border-blue-400 transition-all duration-300 transform group-hover:-translate-y-1">
            <div className="w-16 h-16 rounded-full bg-[#111b31] dark:bg-blue-900 text-white flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#111b31] dark:text-blue-100 mb-3">Правительство</h2>
            <p className="text-center text-slate-500 dark:text-slate-400">
              Постановления, распоряжения и официальная документация кабинета министров.
            </p>
          </div>
        </Link>

        <Link href="/prosecutor" className="group">
          <div className="flex flex-col h-full items-center p-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-lg hover:border-[#1e3685] dark:hover:border-blue-400 transition-all duration-300 transform group-hover:-translate-y-1">
            <div className="w-16 h-16 rounded-full bg-[#1e3685] dark:bg-blue-800 text-white flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#1e3685] dark:text-blue-200 mb-3">Прокуратура</h2>
            <p className="text-center text-slate-500 dark:text-slate-400">
              Надзор за соблюдением законов, работа с обращениями граждан и кейс-файлами.
            </p>
          </div>
        </Link>

        <Link href="/fso" className="group">
          <div className="flex flex-col h-full items-center p-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-lg hover:border-[#324c7d] dark:hover:border-blue-400 transition-all duration-300 transform group-hover:-translate-y-1">
            <div className="w-16 h-16 rounded-full bg-[#324c7d] dark:bg-blue-700 text-white flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#324c7d] dark:text-blue-300 mb-3">ФСО</h2>
            <p className="text-center text-slate-500 dark:text-slate-400">
              Обеспечение безопасности объектов государственной охраны и высших должностных лиц.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
