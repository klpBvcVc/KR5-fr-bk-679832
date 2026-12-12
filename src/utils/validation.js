export const blank = { name: '', phone: '', email: '', comment: '' };
export function validate(data, quick = false) {
  const errors = {};
  if (data.name.trim().length < 2) errors.name = 'Введите имя, минимум два символа.';
  if (
    !/^[+]?[\d ()-]+$/.test(data.phone.trim()) ||
    !/^([78])?\d{10}$/.test(data.phone.replace(/\D/g, ''))
  )
    errors.phone = 'Введите телефон, например +7 (900) 000-00-00.';
  if (!quick && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = 'Проверьте адрес электронной почты.';
  if (data.comment.trim() && data.comment.trim().length < 3)
    errors.comment = 'Введите хотя бы три символа или оставьте поле пустым.';
  if (!data.agree) errors.agree = 'Подтвердите согласие.';
  return errors;
}
