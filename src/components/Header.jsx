import Icon from './Icon.jsx';

export default function Header({ theme, onToggleTheme }) {
  return (
    <header>
      <div>
        <h1><Icon name="check" /> Список справ</h1>
        <p>Мінімалістичний планувальник завдань</p>
      </div>
      <button type="button" className="icon-btn" onClick={onToggleTheme}
        aria-label="Перемкнути світлу або темну тему"
        title={theme === 'dark' ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}>
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
      </button>
    </header>
  );
}
