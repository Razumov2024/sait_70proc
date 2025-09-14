import '../../theme/scss/Product.css';
import { useState } from 'react';

export const Card = ({ item, setSelected }) => {
  const { path, name, amenities, price } = item;
  const [liked, setLiked] = useState(false);

  return (
    <div className="Card">
      <div className="card-image-wrapper">
        <img src={path} alt={name} className="card-image" />
        <div className={`heart-icon ${liked ? 'liked' : ''}`} onClick={() => setLiked(!liked)}>♥</div>
      </div>

      <div className="card-content">
        <h3 className="card-title">{name}</h3>
        <div className="amenities-list">
          {amenities.map((amenity, index) => (
            <div key={index} className="amenity-item">
              <img 
                src={`/${amenity.icon}`} 
                alt={amenity.label} 
                className="amenity-icon" 
              />
              <span>{amenity.label}</span>
            </div>
          ))}
        </div>
        <div className="card-price">от {price} ₽ / сутки</div>
        {/* <button className="details-button" onClick={() => setSelected(item)}>Подробнее</button> */}
      </div>
    </div>
  );
};

export default Card;
