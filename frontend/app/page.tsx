// cms-project/frontend/app/page.tsx
'use client'; // Добавляем эту строку, чтобы использовать хук useAuth

import Link from 'next/link';
import { useAuth } from '../lib/auth'; // Импортируем хук аутентификации

export default function HomePage() {
  const { user, isAuthenticated, loading } = useAuth(); // Получаем состояние аутентификации

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Навигация */}
      <nav className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
        <div className="text-xl font-bold text-indigo-600">CMS</div>
        <div>
          {loading ? ( // Показываем заглушку, пока проверяем аутентификацию
            <div className="text-gray-500">Загрузка...</div>
          ) : isAuthenticated ? (
            // Если пользователь авторизован
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Привет, {user?.name}</span>
              <Link href="/admin/dashboard" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition">
                Перейти в админку
              </Link>
            </div>
          ) : (
            // Если пользователь не авторизован
            <div className="flex space-x-4">
              <Link href="/auth/login" className="text-indigo-600 hover:text-indigo-800 font-medium">
                Войти
              </Link>
              <Link href="/auth/register" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition">
                Зарегистрироваться
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Основной контент */}
      <div className="flex-grow flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
          Добро пожаловать в ваш CMS
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mb-8">
          Это мощная система управления контентом, разработанная с использованием современных технологий.
          Начните создавать, управлять и публиковать контент уже сегодня.
        </p>
        {!isAuthenticated && ( // Кнопка "Начать" видна только гостям
          <Link
            href="/auth/register"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-indigo-700 transition shadow-lg"
          >
            Начать использовать CMS
          </Link>
        )}
        {isAuthenticated && ( // Информация для авторизованных пользователей
          <div className="mt-8 p-6 bg-white rounded-lg shadow-md max-w-lg">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Вы авторизованы</h2>
            <p className="text-gray-600">Ваша роль: <span className="font-medium">{user?.role}</span></p>
            <Link href="/admin/dashboard" className="mt-4 inline-block bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition">
              Перейти в панель управления
            </Link>
          </div>
        )}
      </div>

      {/* Футер */}
      <footer className="bg-white py-6 px-4 text-center text-gray-500 text-sm border-t">
        <p>© {new Date().getFullYear()} CMS Project. Все права защищены.</p>
      </footer>
    </main>
  );
}