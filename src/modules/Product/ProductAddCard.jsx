export function ProductAddCard() {


    return(
        <div className="product-add-popUp">
            <div className="product-add-wrapper"></div>
            <div className="product-add-card">
                <input name="name" placeholder="Название товара"/>
                <input name="price" placeholder="Стоимость"/>
                <textarea name="description" placeholder="Описание"/>
                <input name="path" type = "file" placeholder="Изображение"/>
            </div>
        </div>
    );
     
}