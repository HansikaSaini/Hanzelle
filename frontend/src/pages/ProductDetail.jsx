import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { shopDataContext } from '../context/ShopContext';
import { userDataContext } from '../context/UserContext';
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import RelatedProduct from '../component/RelatedProduct';
import Loading from '../component/Loading';

function ProductDetail() {
  const { productId } = useParams(); // URL se product id nikalna,URL ke andar likhe parameters ko access karne ke kaam aata hai.
  const { products, currency, addtoCart, loading } = useContext(shopDataContext);
  const { userData } = useContext(userDataContext);
  const navigate = useNavigate();

  const [productData, setProductData] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false); // ✅ Added state

  useEffect(() => {
    if (products.length > 0) {
      const product = products.find(item => item._id === productId);
      if (product) {
        setProductData(product);
        setMainImage(product.image1);
        setSelectedSize('');
        setAdded(false);
      }
    }
  }, [productId, products]);

  if (!productData) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-l from-[#1E1B2C] to-[#3B2A55]">
        <Loading />
      </div>
    );
  }

  // ✅ handle Add to Cart with login check and green effect
  const handleAddToCart = () => {
    if (!userData) {
      navigate("/login", { state: { from: `/product/${productId}` } });
      return;
    }

    addtoCart(productData._id, selectedSize);
    setAdded(true);

    // 2 sec ke baad dobara normal "Add to Cart"
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-l from-[#1E1B2C] to-[#3B2A55] flex flex-col lg:flex-row gap-6 px-4 py-10 mt-[70px] text-[#E0D5FF]">
      {/* Images section */}
      <div className="lg:w-1/2 flex flex-col-reverse lg:flex-row items-center justify-center gap-6">
        {/* Thumbnails */}
        <div className="flex lg:flex-col gap-4">
          {[productData.image1, productData.image2, productData.image3, productData.image4].map((img, idx) =>
            img ? (
              <div
                key={idx}
                className="w-16 md:w-24 h-16 md:h-24 bg-[#2a2a2a] border border-[#6f42c1] rounded-md cursor-pointer"
                onClick={() => setMainImage(img)}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover rounded-md" />
              </div>
            ) : null
          )}
        </div>
        {/* Main Image */}
        <div className="flex-1 border border-[#6f42c1] rounded-md overflow-hidden bg-[#1c1c1c]">
          <img src={mainImage} alt={productData.name} className="w-full h-full object-contain rounded-md" />
        </div>
      </div>

      {/* Product details */}
      <div className="lg:w-1/2 flex flex-col gap-4">
        <h1 className="text-4xl font-bold uppercase text-[#d1c9ff]">{productData.name}</h1>

        {/* Rating */}
        <div className="flex items-center gap-1 text-yellow-400">
          {[...Array(4)].map((_, i) => (
            <FaStar key={i} />
          ))}
          <FaStarHalfAlt />
          <span className="ml-2 text-lg font-semibold text-[#b9a9ff]">(124)</span>
        </div>

        {/* Price */}
        <p className="text-3xl font-semibold text-[#b9a9ff]">
          {currency} {productData.price}
        </p>

        {/* Description */}
        <p className="text-lg font-medium max-w-lg text-[#c9c3ff] ">
          {productData.description} Stylish, breathable cotton shirt with a modern slim fit. Easy to wash, super comfortable, and designed for effortless style.
        </p>

        {/* Size selection */}
        <div className="flex flex-col gap-2">
          <p className="text-2xl font-semibold text-[#d1c9ff]">Select Size</p>
          <div className="flex gap-2 flex-wrap">
            {productData.sizes.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedSize(item)}
                className={`border rounded-md py-2 px-4 font-semibold
                  ${selectedSize === item
                    ? 'bg-[#6f42c1] text-white text-xl shadow-lg shadow-[#6f42c1]/50'
                    : 'bg-[#2a2a2a] text-[#b9a9ff] hover:bg-[#6f42c1] hover:text-white transition-colors duration-300'}`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* ✅ Updated Button */}
          <button
            disabled={!selectedSize || loading}
            onClick={handleAddToCart}
            className={`mt-4 py-3 px-6 rounded-2xl border font-semibold shadow-md transition-all duration-300
              ${added 
                ? 'bg-green-600 text-white border-green-700 cursor-default' 
                : loading 
                  ? 'opacity-60 cursor-not-allowed bg-[#3c2a6d] border-[#6f42c1]' 
                  : 'bg-[#6f42c1] text-white hover:bg-[#552a99] border-[#6f42c1] cursor-pointer'}`}
          >
            {loading ? <Loading /> : added ? "✅ Added to Cart" : "Add to Cart"}
          </button>
        </div>

        {/* Additional info */}
        <div className="border-t border-[#6f42c1] pt-4 max-w-lg text-sm space-y-1 text-[#b9a9ff]">
          <p>100% Original Product.</p>
          <p>Cash on delivery is available on this product.</p>
          <p>Easy return and exchange policy within 7 days.</p>
        </div>
      </div>

      {/* Description and Reviews */}
      <div className="w-full bg-gradient-to-l from-[#1E1B2C] to-[#3B2A55] mt-20 px-4 py-8">
        <div className="flex gap-4 border-b border-[#6f42c1] mb-4">
          <p className="border-b-2 border-[#b9a9ff] px-4 py-2 cursor-pointer text-[#b9a9ff]">Description</p>
          <p className="px-4 py-2 cursor-pointer text-[#7a6aaf]">Reviews (124)</p>
        </div>
        <div className="max-w-4xl text-[#c9c3ff] text-base md:text-lg px-4 md:px-0">
          <p>
            Upgrade your wardrobe with this stylish slim-fit cotton shirt, available now on OneCart. Crafted from breathable, high-quality fabric, it offers all-day comfort and effortless style. Easy to maintain and perfect for any setting, this shirt is a must-have essential for those who value both fashion and function.
          </p>
        </div>

        {/* Related products */}
        <RelatedProduct
          category={productData.category}
          subCategory={productData.subCategory}
          currentProductId={productData._id}
        />
      </div>
    </div>
  );
}

export default ProductDetail;
