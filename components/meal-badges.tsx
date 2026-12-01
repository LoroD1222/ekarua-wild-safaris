import type { Meal } from '../design/migration-days';
const meals = [
  { id: 'breakfast', name: 'Breakfast', letter: 'B' },
  { id: 'lunch', name: 'Lunch', letter: 'L' },
  { id: 'dinner', name: 'Dinner', letter: 'D' },
] as const;

export function MealBadges({ included, firstNode }: {
  included: readonly Meal[];
  firstNode?: number;
}) {
  return <div className="meal-badges" data-name="Meals" data-node-id={firstNode && `144:${firstNode}`}>
    {meals.map((meal, index) => {
      const available = included.includes(meal.id);
      const label = `${meal.name}: ${available ? 'included' : 'not included'}`;
      return <span key={meal.id} className={`meal-badge${available ? ' is-included' : ''}`} role="img" aria-label={label} title={label}
        data-name={available ? meal.name : `${meal.name} (not included)`} data-node-id={firstNode && `144:${firstNode + index * 2 + 1}`}>
        <span aria-hidden="true" data-node-id={firstNode && `144:${firstNode + index * 2 + 2}`}>{meal.letter}</span>
      </span>;
    })}
  </div>;
}
