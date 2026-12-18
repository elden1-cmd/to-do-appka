import Icon from './Icon.jsx';

const filters = [['all', 'Усі'], ['active', 'Активні'], ['completed', 'Виконані']];

export default function TaskFilters({ filter, query, onFilter, onQuery }) {
  return (
    <section className="toolbar" aria-label="Фільтрація та пошук">
      <div className="tabs" role="group" aria-label="Фільтр завдань">
        {filters.map(([value, label]) =>
          <button type="button" key={value} className="tab" aria-pressed={filter === value}
            onClick={() => onFilter(value)}>{label}</button>
        )}
      </div>
      <label className="search">
        <Icon name="search" />
        <input type="search" value={query} onChange={event => onQuery(event.target.value)}
          aria-label="Пошук завдань за текстом" placeholder="Пошук завдань..." />
      </label>
    </section>
  );
}
