export default function FSOPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-[#324c7d] dark:bg-slate-900 text-white rounded-3xl p-10 shadow-xl relative overflow-hidden border dark:border-slate-800">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-96 w-96" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Федеральная служба охраны РФ</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Обеспечение безопасности первых лиц государства и охраняемых объектов. 
            Защита информации и правительственной связи.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-center">
          <div className="w-16 h-16 bg-[#324c7d] dark:bg-blue-800 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">Спецсвязь</h3>
          <p className="text-slate-600 dark:text-slate-400">
            Обеспечение правительственной связью высших должностных лиц.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-center">
          <div className="w-16 h-16 bg-[#324c7d] dark:bg-blue-800 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">Охрана объектов</h3>
          <p className="text-slate-600 dark:text-slate-400">
            Государственная охрана правительственных резиденций и Кремля.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm text-center">
          <div className="w-16 h-16 bg-[#324c7d] dark:bg-blue-800 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">Документация</h3>
          <p className="text-slate-600 dark:text-slate-400">
            Нормативные акты и приказы Федеральной службы охраны.
          </p>
        </div>
      </div>
    </div>
  );
}
