
import React from 'react'
import { useCart } from 'react-use-cart';
const Cart = () => {
    const { 
        isEmpty,
        totalUniqueItems,
        items,
        totalItems,
        cartTotal,
        updateItemQuantity,
        removeItem,
        emptyCart,
        } = useCart();
        if (isEmpty) return <p>Your cart is empty</p>;
    return (
        <section className='py-3 container'>
            <div className='row '>
                <div className='col-12'>
                    <h2>Cart({totalUniqueItems}) total item:({totalItems})</h2>
                    <table className='table table-light table-hover m-0'>
                        <tbody>
                            {items.map((item , index)=>{
                                return (
                                <tr key={index}>
                                    <td>
                                        <img src={item.img}  style={{height:'70px'}}/>                           
                                    </td>
                                    <td>{item.title}</td>
                                    <td>{item.price}</td>
                                    <td>quantity: ({item.quantity})</td>
                                    <td>
                                        <button 
                                            className='btn btn-info ms-2' 
                                            onClick={()=>updateItemQuantity(item.id, item.quantity - 1 )}>
                                            -</button>
                                        <button 
                                            className='btn btn-info ms-2'
                                            onClick={()=>updateItemQuantity(item.id, item.quantity + 1 )}>
                                            +</button>
                                        <button
                                            className='btn btn-danger ms-2'
                                            onClick={()=>removeItem(item.id)}>
                                            Remove item
                                            </button>
                                    </td>
                                </tr>)
                            })}
                        </tbody>
                    </table>
                </div>
                <div className='col-auto ms-auto'>
                    <h2>Total: ${cartTotal}</h2>
                </div>
                <div className='col-auto'>
                    <button className='btn btn-danger' onClick={()=>{emptyCart()}}>Clear 
                        cart
                    </button>
                </div>
            </div>
        </section>
        
        
    )
}

export default Cart
