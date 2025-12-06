import { BsCartPlus } from "react-icons/bs";

const Product = ({nombre_producto, precio}) => {

   


    return (
        <div className='bg-white h-72 w-56 border border-gray-200 rounded-md p-4 flex flex-col  justify-between hover:shadow-lg cursor-pointer'>
            <div className='h-44 border-b'>
                <img src="../../public/images/iphone13.jpg" alt="" width="100%" height="100%" />
            </div>
            <div className='mt-4 flex align-center justify-between p-2'>
               <span>
                 <h2>{nombre_producto}</h2>
                <p>{precio}</p>
               </span>
               <button className="bg-[#1447E6] text-white p-2 rounded-md mt-2 hover:bg-[#0b2bb8] flex items-center gap-2">
                <BsCartPlus className="size-6" />
               </button>
            </div>
        </div>
    )
}

export default Product
