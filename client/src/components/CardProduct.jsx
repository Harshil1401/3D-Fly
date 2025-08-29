import { Link } from 'react-router-dom';
import { valideURLConvert } from '../utils/valideURLConvert';
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees';
import AddToCartButton from './AddToCartButton';

const CardProduct = ({ data }) => {
  const url = `/product/${valideURLConvert(data.name)}-${data._id}`;
  const isOutOfStock = data.stock === 0;

  // Calculate the final price. Using a placeholder for discount calculation.
  const finalPrice = data.price - (data.price * (data.discount || 0)) / 100;
  
  return (
    <div className='bg-slate-800 rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group flex flex-col'>
      <Link to={url} className='block'>
        <div className='rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group flex flex-col min-h-[420px]'>
          <img 
            src={data.image[0]}
            alt={data.name}
            className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
          />
          {isOutOfStock && (
            <span className='absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full'>
              Out of Stock
            </span>
          )}
        </div>
      </Link>
      
      <div className='p-4 flex flex-col flex-grow'>
        {/* Category */}
        <p className='text-blue-400 font-bold uppercase text-xs mb-1'>{data.category || 'PROTOTYPES'}</p>
        
        {/* Product Name */}
        <Link to={url}>
            <h3 className='font-bold text-white text-lg truncate hover:text-blue-300 transition-colors'>
                {data.name}
            </h3>
        </Link>
        
        {/* Description - Assuming a description field, added a placeholder */}
        <p className='text-slate-400 text-sm mt-1 mb-4 flex-grow'>
            {data.description || 'High-precision model perfect for product development.'}
        </p>
        
        {/* Price and Add to Cart Button */}
        <div className='mt-auto flex items-center justify-between'>
          <p className='text-blue-400 font-extrabold text-xl'>
            {DisplayPriceInRupees(finalPrice)}
          </p>
          
          {isOutOfStock ? (
            <button disabled className='bg-slate-600 text-slate-400 font-bold py-2 px-4 rounded-lg cursor-not-allowed'>
              Out of Stock
            </button>
          ) : (
            <AddToCartButton data={data} />
          )}
        </div>
      </div>
    </div>
  );
}

export default CardProduct;