import { useState } from 'react';

export default function StarRating({ value, onChange }) {
  const [hoverValue, setHoverValue] = useState(0);

  const stars = [1, 2, 3, 4, 5];

  const getStarLabel = (rating) => {
    const labels = ['Terrible', 'Poor', 'Okay', 'Good', 'Amazing!'];
    return labels[rating - 1] || '';
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
        {stars.map((star) => {
          const isActive = star <= (hoverValue || value);
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={star === value}
              aria-label={`${star} star${star > 1 ? 's' : ''}`}
              className={`
                relative p-1 text-4xl md:text-5xl cursor-pointer
                transition-all duration-200 ease-out
                hover:scale-125 active:scale-95
                ${isActive ? 'star-glow' : ''}
              `}
              onClick={() => onChange(star)}
              onMouseEnter={() => setHoverValue(star)}
              onMouseLeave={() => setHoverValue(0)}
            >
              <span
                className={`
                  transition-all duration-200
                  ${isActive
                    ? 'grayscale-0 opacity-100'
                    : 'grayscale opacity-40 hover:opacity-60'
                  }
                `}
                style={{
                  display: 'inline-block',
                  transform: isActive ? 'rotate(-10deg)' : 'none',
                  transition: 'transform 0.2s ease',
                }}
              >
                ⭐
              </span>
            </button>
          );
        })}
      </div>

      {/* Rating label */}
      <div className="h-6">
        {(hoverValue || value) > 0 && (
          <span className="text-sm font-body font-medium text-chocolate/60 animate-fade-in">
            {getStarLabel(hoverValue || value)}
          </span>
        )}
      </div>
    </div>
  );
}
