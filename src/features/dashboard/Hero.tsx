import { ArrowRight, Sparkles } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import styles from './Hero.module.scss';
export function Hero({ name, onStart }: { name: string; onStart: () => void }) {
  const [hasCharacter, setHasCharacter] = useState(true);
  return (
    <section
      className={styles.hero}
      style={
        {
          '--hero-art': `url(${import.meta.env.BASE_URL}assets/backgrounds/winter/default.webp)`,
        } as CSSProperties
      }
    >
      <div className={styles.copy}>
        <span className="eyebrow">
          <Sparkles size={14} /> AVENTURA TA ÎNCEPE AICI
        </span>
        <h1>Bună, {name}!</h1>
        <p>Învață Olandeza, pas cu pas. Fiecare răspuns te ajută să progresezi.</p>
        <button className="btn primary" onClick={onStart}>
          Începe exercițiile <ArrowRight size={18} />
        </button>
      </div>
      <div className={styles.stage}>
        {hasCharacter ? (
          <img
            src={`${import.meta.env.BASE_URL}assets/characters/cat/default.webp`}
            alt="Mascota Nederlands Samen"
            onError={() => setHasCharacter(false)}
          />
        ) : (
          <div className={styles.placeholder}>
            <Sparkles size={38} />
            <span>Mascota ta · în pregătire</span>
          </div>
        )}
      </div>
    </section>
  );
}
