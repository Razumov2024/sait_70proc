import '../../theme/scss/Product.css';

export const CardDetails = ({ item, setSelected }) => {
  const { path, name, description, price, amenities, location, features } = item;

  return (
    <div className="CardModal">
      <div className="CardDetailsContent">
        <button className="CardClose" onClick={() => setSelected(null)}>×</button>
        <img src={path} alt={name} className="details-image" />
        <h2 className="details-title">{name}</h2>
        {location && <p className="details-location">{location}</p>}
        <p className="details-description">{description}</p>

        {amenities?.length > 0 && (
          <div className="details-section">
            <h4>Удобства:</h4>
            <ul className="details-amenities">
              {amenities.map((amenity, index) => (
                <li key={index}>
                  <img src={`/assets/icons/${amenity.icon}`} alt={amenity.label} />
                  <span>{amenity.label}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {features?.length > 0 && (
          <div className="details-section">
            <h4>Особенности:</h4>
            <ul className="details-features">
              {features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="details-price">от {price} ₽ / сутки</div>
      </div>
    </div>
  );
};

export default CardDetails;
