import React, { useState } from 'react'
import Star from '../Helper/Star'
import { NavLink } from 'react-router'
const FeaturedCard = ({product}) => {
    const [cardImg,setCardImg] = useState(product.image)
  return (
    <div
      onMouseEnter={()=>setCardImg(product.images[1] || product.images[0])}
      onMouseLeave={()=>setCardImg(product.images[0])}
      className="featured-product product-card card position-relative"
    >
      <div className="product-card__media">
        <img className="card-img-top" src={cardImg} alt={product.name}/>
        <span className={`product-card__badge ${product.stock > 0 ? "" : "product-card__badge--sold"}`}>
          {product.stock > 0 ? "Bestseller" : "Sold out"}
        </span>
        <div className="product-card__actions">
          <button type="button" className="product-card__icon" aria-label="Add to wishlist">
            <i className="bi bi-heart"></i>
          </button>
          <NavLink to={`/singleProduct/${product.id}`} className="product-card__icon" aria-label={`View ${product.name}`}>
            <i className="bi bi-eye"></i>
          </NavLink>
        </div>
      </div>
      <div className="card-body product-card__body">
        <NavLink to={`/singleProduct/${product.id}`} className="text-decoration-none">
          <h4 className="card-title text-truncate mb-2">{product.name}</h4>
        </NavLink>
        <div className="d-flex align-items-end justify-content-between gap-2">
          <div>
            <span className="product-card__price">${product.price}</span>
            <Star stars={product.rating}/>
          </div>
          <NavLink
            to={`/singleProduct/${product.id}`}
            className={`product-card__cart ${product.stock > 0 ? "" : "product-card__cart--disabled"}`}
            aria-label={`View ${product.name}`}
          >
            <i className="bi bi-bag-plus"></i>
          </NavLink>
        </div>
      </div>
    </div>
  )
}

export default FeaturedCard