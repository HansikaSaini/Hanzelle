
import React, { useContext, useEffect, useState } from 'react';
import { FaChevronRight, FaChevronDown } from "react-icons/fa";
import Title from '../component/Title';
import { shopDataContext } from '../context/ShopContext';
import Card from '../component/Card';

function Collections() {
  const [showFilter, setShowFilter] = useState(false);
  const { products, search, showSearch } = useContext(shopDataContext);
  const [filterProduct, setFilterProduct] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, SetSortType] = useState("relavent");

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      setCategory(prev => [...prev, e.target.value]);
    }
  };

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      setSubCategory(prev => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    let productCopy = products.slice();

    if (showSearch && search) {
      productCopy = productCopy.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      productCopy = productCopy.filter(item => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      productCopy = productCopy.filter(item => subCategory.includes(item.subCategory));
    }

    setFilterProduct(productCopy);
  };

  const sortProducts = () => {
    let fbCopy = filterProduct.slice();

    switch (sortType) {
      case 'low-high':
        setFilterProduct(fbCopy.sort((a, b) => a.price - b.price));
        break;
      case 'high-low':
        setFilterProduct(fbCopy.sort((a, b) => b.price - a.price));
        break;
      default:
        applyFilter();
        break;
    }
  };

  useEffect(() => {
    sortProducts();
   
  }, [sortType]);

  useEffect(() => {
    setFilterProduct(products);
  }, [products]);

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch]);

  return (
    <div className='w-full min-h-[100vh] bg-gradient-to-bl from-[#3B2A55] to-[#1A0E30] text-[#E0D5FF] flex flex-col md:flex-row pt-[70px] pb-[110px] overflow-x-hidden'>

      {/* Sidebar */}
      <div className={`md:w-[30vw] lg:w-[20vw] w-[100vw] ${showFilter ? "h-[45vh]" : "h-[8vh]"} p-5  lg:fixed backdrop-blur-md`}>
        <p
          className='text-[24px] font-semibold flex items-center gap-2 cursor-pointer select-none text-[#D6C9FF]'
          onClick={() => setShowFilter(prev => !prev)}
        >
          FILTERS
          {!showFilter && <FaChevronRight className='md:hidden text-[16px]' />}
          {showFilter && <FaChevronDown className='md:hidden text-[16px]' />}
        </p>

        {/* Categories */}
        <div className={`border border-[#B9A9FF] p-4 mt-5 rounded-lg bg-[#7C3AED33] backdrop-blur-sm ${showFilter ? "" : "hidden"} md:block`}>
          <p className='text-[16px] text-[#D1C9FF] font-medium mb-2'>CATEGORIES</p>
          <div className='flex flex-col gap-2'>
            {['Men', 'Women', 'Kids'].map(cat => (
              <label key={cat} className='flex items-center gap-3 text-[15px] cursor-pointer'>
                <input
                  type="checkbox"
                  value={cat}
                  className='accent-[#B9A9FF]'
                  onChange={toggleCategory}
                  checked={category.includes(cat)}
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* Sub-Categories */}
        <div className={`border border-[#B9A9FF] p-4 mt-5 rounded-lg bg-[#7C3AED33] backdrop-blur-sm ${showFilter ? "" : "hidden"} md:block`}>
          <p className='text-[16px] text-[#D1C9FF] font-medium mb-2'>SUB-CATEGORIES</p>
          <div className='flex flex-col gap-2'>
            {['TopWear', 'BottomWear', 'WinterWear'].map(subCat => (
              <label key={subCat} className='flex items-center gap-3 text-[15px] cursor-pointer'>
                <input
                  type="checkbox"
                  value={subCat}
                  className='accent-[#B9A9FF]'
                  onChange={toggleSubCategory}
                  checked={subCategory.includes(subCat)}
                />
                {subCat}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className='lg:pl-[20vw] px-4 md:px-10 w-full'>
        <div className='flex flex-col lg:flex-row justify-between items-center gap-5'>
          <Title text1={"ALL"} text2={"COLLECTIONS"} />

          <select
            className='bg-[#7C3AED33] text-white border border-[#B9A9FF] rounded-lg px-3 py-2 w-[60%] md:w-[200px] backdrop-blur-md'
            value={sortType}
            onChange={(e) => SetSortType(e.target.value)}
          >
            <option value="relavent">Sort By: Relevant</option>
            <option value="low-high">Sort By: Low to High</option>
            <option value="high-low">Sort By: High to Low</option>
          </select>
        </div>

        <div className='flex flex-wrap justify-center gap-6 mt-10'>
          {filterProduct.map((item, index) => (
            <Card
              key={index}
              id={item._id}
              name={item.name}
              price={item.price}
              image={item.image1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Collections;

//filter()ka kaam hota hai ek array se specific condition ke basis pe nayi array banana.Matlab original array change nahi hota, 
// ek naya array return hota hai jisme sirf wahi elements honge jo condition pass karte hain.
