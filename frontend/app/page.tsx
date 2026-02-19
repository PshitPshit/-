'use client';

import {
  Bell,
  CalendarCheck2,
  Check,
  Circle,
  Clock3,
  FileImage,
  FileSpreadsheet,
  FileText,
  Hash,
  Info,
  Paperclip,
  Search,
  SendHorizontal,
  Shield,
  Star,
  Tag,
  Users,
} from 'lucide-react';

const chats = [
  { name: '# Общий отдел', preview: 'Иванов: Загрузил отчёт...', active: true, avatar: '#О' },
  { name: '🔒 Администрация ЖКХ', preview: 'Смирнова: Новые формы...', avatar: '🔒' },
  { name: 'Проект: Система оплат', preview: 'Вы: Нужно утвердить смету', avatar: '📌' },
  { name: 'Иванова М.М.', preview: 'Встреча в 14:00', avatar: 'ИМ' },
];

const latestFiles = [
  { icon: FileSpreadsheet, name: 'Смета_2025.xlsx', meta: 'Иванов · 10:23' },
  { icon: FileText, name: 'Приказ_55.pdf', meta: 'Смирнова · вчера' },
  { icon: FileText, name: 'Инструкция_оператора.docx', meta: 'Редактор · 12 мар' },
  { icon: FileImage, name: 'схема_портала.png', meta: 'Петров · 11 мар' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-100 p-3 text-slate-900 lg:p-6">
      <div className="mx-auto flex h-[96vh] w-full max-w-[1500px] overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_24px_80px_-24px_rgba(15,23,42,0.35)]">
        <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-slate-50/70 md:flex md:flex-col">
          <header className="flex items-center gap-3 border-b border-slate-200 p-4">
            <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-900 to-blue-500 font-semibold text-white">ПА</div>
            <div>
              <h2 className="font-semibold">Петров А.А.</h2>
              <p className="text-sm text-slate-500">Специалист техподдержки</p>
            </div>
            <Bell className="ml-auto size-5 text-slate-400" />
          </header>

          <div className="p-4">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-3 size-4 text-slate-400" />
              <input
                defaultValue=""
                className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-blue-500"
                placeholder="Поиск..."
              />
            </label>
          </div>

          <nav className="space-y-1 px-3 text-sm font-medium">
            {[
              ['Лента новостей', Hash],
              ['Чаты', Circle],
              ['База знаний', FileText],
              ['Календарь / Задачи', CalendarCheck2],
            ].map(([title, Icon], index) => (
              <div
                key={String(title)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${index === 1 ? 'bg-blue-50 text-blue-900' : 'text-slate-700 hover:bg-slate-100'}`}
              >
                <Icon className="size-4" />
                <span>{title}</span>
              </div>
            ))}
          </nav>

          <div className="mt-5 flex items-center justify-between px-4 text-xs font-semibold tracking-[0.12em] text-slate-500">
            <span>ЧАТЫ</span>
            <span>14</span>
          </div>

          <div className="mt-2 space-y-1 overflow-y-auto px-3 pb-4">
            {chats.map((chat) => (
              <article
                key={chat.name}
                className={`cursor-default rounded-xl p-2.5 transition ${chat.active ? 'bg-white shadow-sm ring-1 ring-slate-200' : 'hover:bg-slate-100'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-blue-100 text-sm font-semibold text-blue-900">{chat.avatar}</div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold">{chat.name}</h3>
                    <p className="truncate text-xs text-slate-500">{chat.preview}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-4 lg:px-6">
            <div>
              <h1 className="text-lg font-semibold"># Общий отдел</h1>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
                <Users className="size-4" /> 12 участников · 4 онлайн
              </p>
            </div>
            <div className="flex items-center gap-2 text-slate-500">
              <button className="rounded-full border border-slate-200 p-2 hover:bg-slate-50" type="button"><Star className="size-4" /></button>
              <button className="rounded-full border border-slate-200 p-2 hover:bg-slate-50" type="button"><Info className="size-4" /></button>
            </div>
          </header>

          <div className="border-b border-slate-200 bg-blue-50/60 px-4 py-2 text-sm text-blue-900 lg:px-6">
            <span className="font-semibold">Закреплено:</span> С 1 мая меняются формы отчётности, см. файл «Приказ_55.pdf»
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto bg-gradient-to-b from-slate-50 to-white px-4 py-5 lg:px-6">
            <div className="mx-auto w-fit rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">Сегодня</div>

            <article className="max-w-2xl rounded-2xl rounded-tl-md border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold">Антонова В.</p>
              <p className="mt-1 text-sm text-slate-700">Кто может посмотреть договор с подрядчиком?</p>
              <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <FileText className="size-8 text-rose-500" />
                <div>
                  <p className="text-sm font-medium">Договор_УК_Парковый.pdf</p>
                  <p className="text-xs text-slate-500">3.5 МБ · 09:15</p>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700"><Tag className="size-3" /> Договор, ЖКХ</span>
                </div>
              </div>
              <p className="mt-2 text-right text-xs text-slate-400">09:15</p>
            </article>

            <article className="ml-auto max-w-2xl rounded-2xl rounded-tr-md bg-blue-600 p-4 text-white shadow-sm">
              <p className="text-sm font-semibold">Вы</p>
              <p className="mt-1 text-sm text-blue-100">Принял, посмотрю и дам комментарии до 11:00.</p>
              <p className="mt-2 text-right text-xs text-blue-200">09:18</p>
            </article>

            <article className="max-w-2xl rounded-2xl rounded-tl-md border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold">Козлов С.</p>
              <p className="mt-1 text-sm text-slate-700">Отлично. Я уже отметил критичные пункты в документе.</p>
              <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-700">
                <Check className="size-3.5" /> Согласовано отделом
              </div>
              <p className="mt-2 text-right text-xs text-slate-400">09:20</p>
            </article>
          </div>

          <footer className="border-t border-slate-200 bg-white px-4 py-3 lg:px-6">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 p-2">
              <button className="rounded-xl p-2 text-slate-500 hover:bg-slate-100" type="button"><Paperclip className="size-5" /></button>
              <input
                className="w-full border-none bg-transparent text-sm outline-none"
                placeholder="Напишите сообщение..."
                defaultValue=""
              />
              <button className="rounded-xl bg-blue-600 p-2 text-white hover:bg-blue-700" type="button"><SendHorizontal className="size-5" /></button>
            </div>
          </footer>
        </section>

        <aside className="hidden w-64 shrink-0 border-l border-slate-200 bg-slate-50/70 p-3 xl:block">
          <h2 className="px-2 text-xs font-semibold tracking-[0.12em] text-slate-500">ПОСЛЕДНИЕ ФАЙЛЫ</h2>
          <div className="mt-3 space-y-1">
            {latestFiles.map((file) => (
              <article key={file.name} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-slate-100">
                <div className="rounded-lg bg-blue-100 p-2 text-blue-900">
                  <file.icon className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{file.name}</p>
                  <p className="flex items-center gap-1 text-xs text-slate-500"><Clock3 className="size-3" />{file.meta}</p>
                </div>
              </article>
            ))}
          </div>

          <h2 className="mt-6 px-2 text-xs font-semibold tracking-[0.12em] text-slate-500">ТЕГИ</h2>
          <div className="mt-3 flex flex-wrap gap-2 px-1">
            {['#ЖКХ', '#Договор', '#Бухгалтерия', '#Срочно', '#Согласовано'].map((tag) => (
              <span key={tag} className="rounded-full bg-slate-200 px-3 py-1 text-xs text-slate-700">{tag}</span>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-3 text-sm text-blue-900">
            <p className="flex items-center gap-2 font-semibold"><Shield className="size-4" /> Корпоративный режим</p>
            <p className="mt-1 text-xs text-blue-700">Все вложения проверяются и архивируются автоматически.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
