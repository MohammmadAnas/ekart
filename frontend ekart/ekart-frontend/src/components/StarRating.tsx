import { useState } from 'react';
import { FiStar } from 'react-icons/fi';

const StarRating = ({ rating = 0, count = 0, size = 14, interactive = false, onRate = null }) => {
    const [hovered, setHovered] = useState(0);
    const renderStar = (index) => {
        const filled = interactive
            ? (hovered || rating) >= index
            : rating >= index;
        const halfFilled = !filled && rating >= index - 0.5;
        return (
            <button
                key={index}
                type='button'
                className='rating-star'
                style={{
                    cursor: interactive ? 'pointer' : 'default',
                    color: filled ? '#f59e0b' : halfFilled ? '#f59e0b' : '#d1d5db',
                    backgroundColor: 'transparent',
                    border: 'none',
                    fontSize: `${size}px`,
                    transition: 'transform 0.15s ease, color 0.15s ease',
                    transform: interactive && hovered >= index ? 'scale(1.2)' : 'scale(1)',
                    display: 'inline-block',
                }}
                onMouseEnter={() => interactive && setHovered(index)}
                onMouseLeave={() => interactive && setHovered(0)}
                onClick={() => interactive && onRate && onRate(index)}
            >
                {filled || halfFilled ? '★' : '☆'}
            </button>
        );
    };
    return (
        <div className="d-flex align-items-center gap-1" style={{ lineHeight: 1 }}>
            <div className="d-flex">
                {[1, 2, 3, 4, 5].map(i => renderStar(i))}
            </div>
            {count > 0 && !interactive && (
                <span style={{ fontSize: `${size - 2}px`, color: '#9ca3af', marginLeft: '4px' }}>
                    ({count})
                </span>
            )}
        </div>
    );
};
export default StarRating;

