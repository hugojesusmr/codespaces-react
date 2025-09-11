export default function Products(){
    const products = [
        {title: 'Cebolla',isFruit:false, id:1},
        {title: 'Piña', isFruit:false, id:2},
        {title: 'Uvas', isFruit:true, id:3},

    ];

    const listItems = products.map(product => 
        <li 
        key={product.id}
        style={{
            color: product.isFruit ? 'Green':'Blue'}}
        >
             {product.title}   
        </li>
    ); 

    return(
        <ul>{listItems}</ul>
    );
}
