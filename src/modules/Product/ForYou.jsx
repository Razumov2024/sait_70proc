import '../../theme/scss/ForYou.scss';

export function ForYou() {
const services = [
    { label: 'Оценка недвижимости', icon: 'buff.png' },
    { label: 'Юридическое сопровождение сделки', icon: 'chef.png' },
    { label: 'Подбор ипотечных программ', icon: 'cocktail.png' },
    { label: 'Проверка документов', icon: 'conf.png' },
    { label: 'Организация просмотров', icon: 'Frame.png' },
    { label: 'Консультации по продаже и покупке', icon: 'micro.png' },
];

return (
    <section className="forYou">
    <h2 className="forYou__title">Можем организовать для вас</h2>
    <div className="forYou__list">
        {services.map((service, index) => (
        <div key={index} className="forYou__item">
            <img src={service.icon} alt={service.label} />
            <span>{service.label}</span>
        </div>
        ))}
    </div>
    </section>
);
}
