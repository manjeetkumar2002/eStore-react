import React, { useState } from 'react'
import { NavLink } from 'react-router'
import Star from '../Helper/Star'

const ProductCard = ({product}) => {
    const {name,description,images=[],price,id,rating,stock} = product
    const [cardImg,setCardImg] = useState(images[0])

  return (
    <div className="col">
        <div
          onMouseEnter={()=>setCardImg(images[1] || images[0])}
          onMouseLeave={()=>setCardImg(images[0])}
          className="product-card card position-relative mt-3"
        >
          <div className="product-card__media">
            <img src={cardImg} className="card-img-top" alt={name}/>
            <span className={`product-card__badge ${stock > 0 ? "" : "product-card__badge--sold"}`}>
              {stock > 0 ? "In stock" : "Sold out"}
            </span>
            <div className="product-card__actions">
              <button type="button" className="product-card__icon" aria-label="Add to wishlist">
                <i className="bi bi-heart"></i>
              </button>
              <NavLink to={`/singleProduct/${id}`} className="product-card__icon" aria-label={`View ${name}`}>
                <i className="bi bi-eye"></i>
              </NavLink>
              <button type="button" className="product-card__icon" aria-label="Compare product">
                <i className="bi bi-arrow-left-right"></i>
              </button>
            </div>
          </div>
          <div className="card-body product-card__body">
            <NavLink 
                to={`/singleProduct/${id}`} 
                className="card-text text-decoration-none"
              >
            <h5 className="card-title text-truncate mb-2">{name}</h5>
             </NavLink>
             <p className="product-card__description text-truncate mb-3">{description}</p>
             <div className="d-flex align-items-end justify-content-between gap-2">
               <div>
                 <span className="product-card__price">${price}</span>
                 <Star stars={rating} />
               </div>
               <NavLink
                 to={`/singleProduct/${id}`}
                 className={`product-card__cart ${stock > 0 ? "" : "product-card__cart--disabled"}`}
                 aria-label={stock > 0 ? `View ${name}` : `${name} is sold out`}
               >
                 <i className="bi bi-bag-plus"></i>
               </NavLink>
             </div>
          </div>
        </div>
    </div>
  )
}

export default ProductCard