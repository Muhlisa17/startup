export type Locale = "uz" | "ru"

export const defaultLocale: Locale = "uz"

export const translations = {
  uz: {
    // Navigation
    "nav.home": "Bosh sahifa",
    "nav.cycle-tracker": "Menstrual Sikl Kuzatuvi",
    "nav.doctors": "Shifokorlar Maslahati",
    "nav.psychologists": "Psixolog Qabuli",
    "nav.fitness": "Yoga va Fitness",
    "nav.pregnancy": "Homiladorlik Maslahatlari",
    "nav.family": "Oilaviy Maslahatlar",
    "nav.library": "Foydali Ma'lumotlar",
    "nav.profile": "Mening Profilim",
    "nav.history": "Xizmatlar Tarixi",
    "nav.settings": "Sozlamalar",

    // Landing Page
    "hero.title": "Ayollar Salomatligi",
    "hero.subtitle": "Sizning sog'ligingiz - bizning ustuvor yo'nalishimiz",
    "hero.description":
      "Professional shifokorlar, psixologlar va wellness mutaxassislari bilan onlayn va offline maslahatlashuvlar",
    "hero.cta.primary": "Xizmat tanlash",
    "hero.cta.secondary": "Batafsil ma'lumot",

    // Common
    "common.login": "Kirish",
    "common.register": "Ro'yxatdan o'tish",
    "common.logout": "Chiqish",
    "common.book": "Buyurtma berish",
    "common.cancel": "Bekor qilish",
    "common.save": "Saqlash",
    "common.edit": "Tahrirlash",
    "common.delete": "O'chirish",
    "common.search": "Qidirish",
    "common.filter": "Filtrlash",
    "common.loading": "Yuklanmoqda...",
    "common.error": "Xatolik yuz berdi",

    // Services
    "services.online": "Onlayn",
    "services.offline": "Offline",
    "services.book-appointment": "Vaqt band qilish",
    "services.rating": "Reyting",
    "services.experience": "Tajriba",
    "services.specialization": "Mutaxassislik",

    // Payment
    "payment.title": "To'lov",
    "payment.method": "To'lov usuli",
    "payment.processing": "To'lov amalga oshirilmoqda",
    "payment.success": "To'lov muvaffaqiyatli",
    "payment.failed": "To'lov muvaffaqiyatsiz",
    "payment.total": "Jami",
    "payment.confirm": "Tasdiqlash",
  },
  ru: {
    // Navigation
    "nav.home": "Главная",
    "nav.cycle-tracker": "Отслеживание цикла",
    "nav.doctors": "Консультация врачей",
    "nav.psychologists": "Прием психолога",
    "nav.fitness": "Йога и Фитнес",
    "nav.pregnancy": "Советы по беременности",
    "nav.family": "Семейное консультирование",
    "nav.library": "Полезная информация",
    "nav.profile": "Мой профиль",
    "nav.history": "История услуг",
    "nav.settings": "Настройки",

    // Landing Page
    "hero.title": "Здоровье Женщин",
    "hero.subtitle": "Ваше здоровье - наш приоритет",
    "hero.description":
      "Онлайн и оффлайн консультации с профессиональными врачами, психологами и специалистами по здоровью",
    "hero.cta.primary": "Выбрать услугу",
    "hero.cta.secondary": "Подробнее",

    // Common
    "common.login": "Войти",
    "common.register": "Регистрация",
    "common.logout": "Выйти",
    "common.book": "Забронировать",
    "common.cancel": "Отмена",
    "common.save": "Сохранить",
    "common.edit": "Редактировать",
    "common.delete": "Удалить",
    "common.search": "Поиск",
    "common.filter": "Фильтр",
    "common.loading": "Загрузка...",
    "common.error": "Произошла ошибка",

    // Services
    "services.online": "Онлайн",
    "services.offline": "Оффлайн",
    "services.book-appointment": "Записаться",
    "services.rating": "Рейтинг",
    "services.experience": "Опыт",
    "services.specialization": "Специализация",

    // Payment
    "payment.title": "Оплата",
    "payment.method": "Способ оплаты",
    "payment.processing": "Обработка платежа",
    "payment.success": "Оплата успешна",
    "payment.failed": "Оплата не удалась",
    "payment.total": "Итого",
    "payment.confirm": "Подтвердить",
  },
}

export function t(key: string, locale: Locale = defaultLocale): string {
  return translations[locale][key as keyof (typeof translations)["uz"]] || key
}
