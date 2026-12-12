import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import ProductImage from './ProductImage';
const details = [
  [
    'jeans',
    'Плотный деним',
    'Прямые джинсы из плотного хлопка держат форму. Носите их с футболкой или объёмным свитером.',
  ],
  [
    'coat',
    'Крой и посадка',
    'Свободный силуэт пальто оставляет место для второго слоя. Сверьте мерки с таблицей размеров.',
  ],
  [
    'jacket',
    'Швы и фурнитура',
    'Двойные строчки укрепляют швы, а пропитка верхней ткани защищает от мелкого дождя.',
  ],
  [
    'sweater',
    'Трикотаж и шерсть',
    'Фактурный свитер сочетается с гладкой тканью пальто и плотным денимом.',
  ],
  [
    'chelsea-boots',
    'Обувь на каждый день',
    'Челси легко надеть благодаря эластичным вставкам по бокам. Для подбора размера измерьте длину стопы.',
  ],
];
export default function Collection({ products }) {
  const [active, setActive] = useState(0);
  const selected = products.find((p) => p.id === details[active][0]);
  return (
    <section className="collection">
      {selected && <ProductImage product={selected} />}
      <div>
        <h2>Коллекция в деталях</h2>
        {details.map(([id, title, text], i) => (
          <div className="detail" key={id}>
            <button aria-expanded={i === active} onClick={() => setActive(i)}>
              {title}
              {active === i ? <Minus size={19} /> : <Plus size={19} />}
            </button>
            {active === i && <p>{text}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
