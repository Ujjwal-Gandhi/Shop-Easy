import './products.css'
const products=[
    {category:'Electronics',name:'Product 1',price:10},
    {category:'Home',name:'Product 2',price:20},
    {category:'Gardern',name:'Product 3',price:30},
    {category:'Sports',name:'Product 4',price:40}
];
function Products(){
    return (
        <div className='products'>
             {products.map((obj)=>{
                return <div>
                    <p className='category'>{obj.category}</p>
                    <h5 className='name'>{obj.name}</h5>
                    <p className='price'>${obj.price}</p>
                    <button>Buy Now</button>
                    </div>
             })}
        </div>
    )
}
export default Products