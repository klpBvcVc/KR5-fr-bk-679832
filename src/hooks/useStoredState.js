import { useCallback, useEffect, useState } from 'react';

function read(key, initial, valid) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved != null && valid(saved)) return saved;
  } catch {
    /* Повреждённые данные заменим начальным значением. */
  }
  return initial;
}

export default function useStoredState(name, initial, valid) {
  const key = 'shopproject.kr5.' + name;
  const [value, setValue] = useState(() => read(key, initial, valid));
  const [failed, setFailed] = useState(false);

  // Обновление корзины из другой вкладки не должно перезаписывать черновик формы.
  useEffect(() => {
    if (name !== 'cart') return;
    function sync(event) {
      if (event.key === key || event.key === null) setValue(read(key, initial, valid));
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [name, key, initial, valid]);

  // Сохраняем сразу: после отправки форма исчезнет до следующего эффекта.
  const save = useCallback(
    (next) => {
      setValue(next);
      try {
        if (next == null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(next));
        setFailed(false);
      } catch {
        setFailed(true);
      }
    },
    [key],
  );
  return [value, save, failed];
}
