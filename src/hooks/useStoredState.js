import { useCallback, useState } from 'react';
export default function useStoredState(name, initial, valid = () => true) {
  const key = 'shopproject.kr5.' + name;
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved != null && valid(saved)) return saved;
    } catch {
      /* Повреждённые данные заменим начальным значением. */
    }
    return initial;
  });
  const [failed, setFailed] = useState(false);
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
