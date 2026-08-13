import styles from './advertorial-page.module.css';
import foods from './assets/habit-foods.png';
import screen from './assets/habit-screen.png';
import ritual from './assets/habit-ritual.png';

type Habit = {
  image: string;
  alt: string;
  title: string;
  text: string;
};

const HABITS: Habit[] = [
  {
    image: foods,
    alt: 'Blueberries, leafy greens, carrots and oranges arranged on a marble surface',
    title: 'Colorful plates',
    text: 'Blueberries, leafy greens, carrots and oranges are staples of any wellness-minded diet — and they are among the easiest habits to start today.',
  },
  {
    image: screen,
    alt: 'A man in his fifties leaning back from his laptop and looking out a bright window',
    title: 'Screen rhythm',
    text: 'Regular breaks from screens are part of any modern eye-comfort routine. Many people use a simple timer to step away every hour.',
  },
  {
    image: ritual,
    alt: 'An older woman holding a glass of water next to a single supplement capsule on a kitchen counter',
    title: 'A daily ritual',
    text: 'The newest habit, and the one getting the most attention right now — a once-a-day routine built around the gut–eye connection.',
  },
];

/**
 * Renders the three wellness habits featured in the article as an
 * image-and-text list that collapses gracefully on small screens.
 *
 * @returns The habits list section.
 */
export function HabitsList() {
  return (
    <ul className={styles.habits}>
      {HABITS.map((habit) => (
        <li key={habit.title} className={styles.habit}>
          <img className={styles.habitImg} src={habit.image} alt={habit.alt} loading="lazy" />
          <div>
            <span className={styles.habitTitle}>{habit.title}</span>
            <p className={styles.habitText}>{habit.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
