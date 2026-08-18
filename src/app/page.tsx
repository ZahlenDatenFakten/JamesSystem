import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center space-y-12 py-16">
      <div className="text-center space-y-6 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#111b31] tracking-tight">
          Единая система государственных органов РФ
        </h1>
        <p className="text-lg md:text-xl text-slate-600">
          Добро пожаловать на официальный портал взаимодействия ведомств Российской Федерации.
          Выберите необходимый раздел для начала работы.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        <Link href="/government" className="group">
          <div className="flex flex-col h-full items-center p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-lg hover:border-[#111b31] transition-all duration-300 transform group-hover:-translate-y-1">
            <div className="w-16 h-16 rounded-full bg-[#111b31] text-white flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#111b31] mb-3">Правительство</h2>
            <p className="text-center text-slate-500">
              Законодательные инициативы, постановления и официальная документация аппарата Правительства РФ.
            </p>
          </div>
        </Link>

        <Link href="/prosecutor" className="group">
          <div className="flex flex-col h-full items-center p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-lg hover:border-[#1e3685] transition-all duration-300 transform group-hover:-translate-y-1">
            <div className="w-16 h-16 rounded-full bg-[#1e3685] text-white flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#1e3685] mb-3">Прокуратура</h2>
            <p className="text-center text-slate-500">
              Надзор за соблюдением Конституции РФ и исполнением законов, работа с кейс-файлами.
            </p>
          </div>
        </Link>

        <Link href="/fso" className="group">
          <div className="flex flex-col h-full items-center p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-lg hover:border-[#324c7d] transition-all duration-300 transform group-hover:-translate-y-1">
            <div className="w-16 h-16 rounded-full bg-[#324c7d] text-white flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#324c7d] mb-3">ФСО</h2>
            <p className="text-center text-slate-500">
              Обеспечение безопасности объектов государственной охраны и защита охраняемых объектов.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
