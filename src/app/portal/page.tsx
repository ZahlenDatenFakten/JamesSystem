"use client";

import { useState } from "react";

export default function CivilPortalPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
      window.location.href = '/prosecutor';
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">Обращение успешно отправлено!</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Ваше обращение зарегистрировано и направлено в органы Прокуратуры РФ для рассмотрения в установленном законом порядке (№ 59-ФЗ).
          Сейчас вы будете перенаправлены в реестр Прокуратуры.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-red-700 dark:bg-red-950 text-white rounded-3xl p-10 shadow-xl relative overflow-hidden border dark:border-red-900">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-96 w-96" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold mb-4">Интернет-приемная</h1>
          <p className="text-lg text-red-100 max-w-2xl">
            Подача обращений граждан в государственные органы Российской Федерации. 
            Все обращения рассматриваются в соответствии с Федеральным законом от 02.05.2006 № 59-ФЗ «О порядке рассмотрения обращений граждан Российской Федерации».
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 border-b border-slate-100 dark:border-slate-700 pb-4">Форма подачи обращения</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Тип обращения <span className="text-red-500">*</span></label>
                <select required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block p-3">
                  <option value="">Выберите тип...</option>
                  <option value="statement">Заявление</option>
                  <option value="complaint">Жалоба</option>
                  <option value="proposal">Предложение</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Адресат (Ведомство) <span className="text-red-500">*</span></label>
                <select required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block p-3">
                  <option value="prosecutor">Генеральная Прокуратура РФ</option>
                  <option value="gov">Правительство РФ</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Фамилия <span className="text-red-500">*</span></label>
                <input type="text" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block p-3" placeholder="Иванов" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Имя <span className="text-red-500">*</span></label>
                <input type="text" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block p-3" placeholder="Иван" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Отчество</label>
                <input type="text" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block p-3" placeholder="Иванович" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email для ответа <span className="text-red-500">*</span></label>
                <input type="email" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block p-3" placeholder="ivan@example.com" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Контактный телефон</label>
                <input type="tel" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block p-3" placeholder="+7 (999) 000-00-00" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Текст обращения <span className="text-red-500">*</span></label>
              <textarea required rows={6} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block p-3" placeholder="Суть вашего заявления, жалобы или предложения..."></textarea>
              <p className="text-xs text-slate-500 dark:text-slate-400">Пожалуйста, излагайте суть вопроса четко и ясно.</p>
            </div>

            <div className="flex items-start mb-6">
              <div className="flex items-center h-5">
                <input id="consent" type="checkbox" required className="w-4 h-4 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-900 focus:ring-3 focus:ring-red-300" />
              </div>
              <label htmlFor="consent" className="ml-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Я даю согласие на обработку моих персональных данных в соответствии с Федеральным законом от 27.07.2006 года №152-ФЗ «О персональных данных» <span className="text-red-500">*</span>
              </label>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end">
              <button type="submit" className="bg-red-700 dark:bg-red-600 hover:bg-red-800 dark:hover:bg-red-700 text-white font-medium rounded-lg text-sm px-6 py-3 text-center transition-colors shadow-md">
                Отправить обращение
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
