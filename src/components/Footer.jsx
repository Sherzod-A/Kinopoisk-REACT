export const Footer = () => {
  return (
    <footer className="w-full bg-black text-[#808080] text-sm border-t border-[#1a1a1a] mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 md:px-8">
        <div className="grid grid-cols-3 gap-8 mb-12">
          {/* Колонка 1: О проекте */}
          <div>
            <h4 className="text-white font-medium mb-4 text-base">О проекте</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  О нас
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Вакансии
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Партнерам
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Реклама
                </a>
              </li>
            </ul>
          </div>

          {/* Колонка 2: Разделы */}
          <div>
            <h4 className="text-white font-medium mb-4 text-base">Разделы</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Фильмы
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Сериалы
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Мультфильмы
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Подписки
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 text-base">Поддержка</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Справка / FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Написать в поддержку
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Правообладателям
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  Сообщить об ошибке
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#1a1a1a] my-6"></div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 text-xs text-[#666666]">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="hover:text-[#808080] transition-colors">
              Пользовательское соглашение
            </a>
            <a href="#" className="hover:text-[#808080] transition-colors">
              Политика конфиденциальности
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <span>© 2026 НазваниеСервиса. Все права защищены.</span>
            <span className="border border-[#444] px-1.5 py-0.5 rounded text-[10px] text-[#888] font-bold select-none">
              16+
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
