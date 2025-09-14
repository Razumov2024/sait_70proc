import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

export function Lauout (props) {

const {setShowModalCart = () => {}, showModalCart = false} = props;
    return (
        <div className="layout">
            <nav>
            <div><img src="/logo_light.png" alt="Логотип" /></div>
            <div className="layout-links">
            <Link to="/products">Категории</Link>
            <Link to="/products">Дома</Link>
            <Link to="/products">Квартиры</Link>
            <Link to="/products">Дома</Link>
            <Link to="/login" className="authorize">Войти</Link>
            </div>
            <div className="layout-contact"><div className='like'><img src="/serd.png" alt="" /></div><img src="/Vector.png" alt=""/><p></p>8 (843) 528-65-48</div>
            </nav>
        </div>
    );
}