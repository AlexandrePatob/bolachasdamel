'use client';

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { business, type catalog } from '@/lib/landing-content';
import styles from '@/app/landing.module.css';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function GiftOrder({ name, options }: (typeof catalog)[number]) {
  const [selected, setSelected] = useState(0);
  const [detail, price, shortLabel] = options[selected];
  const label = currency.format(price);
  const message = `Olá! Quero encomendar para o Natal: ${name} — ${detail} (${label}). Pode confirmar a disponibilidade?`;

  return (
    <div className={styles.choice}>
      {options.length > 1 ? (
        <select aria-label={`Escolha uma opção de ${name}`} value={selected}
          onChange={event => setSelected(Number(event.target.value))}>
          {options.map(([description, value, title], index) => (
            <option key={description} value={index}>
              {title ?? description} · {currency.format(value)}
            </option>
          ))}
        </select>
      ) : <p>{shortLabel ?? detail}</p>}
      <a href={`${business.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"
        className={styles.button} aria-label={`Pedir ${name}, ${detail}, por ${label} no WhatsApp`}>
        <MessageCircle size={17} aria-hidden="true" /> Pedir por {label}
      </a>
    </div>
  );
}
