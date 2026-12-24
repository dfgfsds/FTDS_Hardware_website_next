'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaStar, FaHeart } from 'react-icons/fa';
import { useProducts } from '@/context/ProductsContext';
import { useCartItem } from '@/context/CartItemContext';
import { useVendor } from '@/context/VendorContext';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { deleteCartitemsApi, postCartitemApi, updateCartitemsApi } from '@/api-endpoints/CartsApi';
import LoginModal from './LoginModel';
import { ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import { slugConvert } from '../../lib/utils';
import Image from 'next/image';
import { addToGuestCart, updateGuestCartQty, removeFromGuestCart } from '@/lib/cartUtils';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
  rating: {
    rate: number;
    count: number;
  };
}

export default function ProductDetail({ productId, productDetails: currentProduct, relatedProducts, }: { productId?: string; productDetails?: any; relatedProducts?: any[] }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<'description' | 'spec' | 'review'>('description');
  const router = useRouter();
  const { products, isAuthenticated, isLoading }: any = useProducts();
  const { cartItem }: any = useCartItem();
  const { vendorId } = useVendor();
  const [getUserId, setUserId] = useState<string | null>(null);
  const [getCartId, setCartId] = useState<string | null>(null);
  const [getUserName, setUserName] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const [signInmodal, setSignInModal] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const productImages: string[] = (() => {
    const urls = Array.isArray(currentProduct?.image_urls)
      ? currentProduct.image_urls.filter((url: unknown): url is string => typeof url === 'string' && url.trim().length > 0)
      : [];
    if (urls.length > 0) return urls;
    if (typeof currentProduct?.image === 'string' && currentProduct.image.trim().length > 0) {
      return [currentProduct.image];
    }
    return ['/assets/lap.webp'];
  })();

  useEffect(() => {
    setSelectedImageIndex(0);
  }, [currentProduct?.id]);

  const activeImage = productImages[selectedImageIndex] || productImages[0];
  const productAlt = currentProduct?.title || currentProduct?.name || 'Product Image';

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? productImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev === productImages.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedCartId = localStorage.getItem('cartId');
    const storedUserName = localStorage.getItem('userName');

    setUserId(storedUserId);
    setCartId(storedCartId);
    setUserName(storedUserName);
  }, []);


  const handleAddCart = async (id: any, qty: any) => {
    const payload = {
      cart: getCartId,
      product: id,
      user: getUserId,
      vendor: vendorId,
      quantity: qty,
      created_by: getUserName ? getUserName : 'user'
    }
    try {
      const response = await postCartitemApi(``, payload)
      if (response) {
        queryClient.invalidateQueries(['getCartitemsData'] as InvalidateQueryFilters);
      }
    } catch (error) {

    }
  }

  const handleUpdateCart = async (id: any, type: any, qty: any) => {
    const isGuest = String(id).startsWith('guest_') || !getUserId || !getCartId;
    if (isGuest) {
      if (qty === 1 && type === 'decrease') {
        removeFromGuestCart(currentProduct.id);
      } else {
        updateGuestCartQty(currentProduct.id, type);
      }
      return;
    }

    try {
      if (qty === 1) {
        const updateApi = await deleteCartitemsApi(`${id}`)
        if (updateApi) {
          queryClient.invalidateQueries(['getCartitemsData'] as InvalidateQueryFilters);
        }
      } else {
        const response = await updateCartitemsApi(`${id}/${type}/`)
        if (response) {
          queryClient.invalidateQueries(['getCartitemsData'] as InvalidateQueryFilters);
        }
      }

    } catch (error) {

    }
  }

  function formatPrice(price: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(price);
  }

  const mergedProducts = products?.data?.map((product: any) => {
    const matchingCartItem = cartItem?.data?.find(
      (item: any) => item.product === product.id
    );

    return {
      ...product,
      cartQty: matchingCartItem?.quantity || 0,
      cartId: matchingCartItem?.id || null,
    };
  });

  const testt = mergedProducts?.find(
    (item: any) => item.id === currentProduct.id
  );

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Product Images */}
          <div className="h-fit rounded">
            <div className="relative bg-white border rounded-xl overflow-hidden">
              <Image
                src={activeImage}
                alt={`${productAlt} - ${selectedImageIndex + 1}`}
                width={600}
                height={600}
                priority
                className="w-full h-96 object-contain p-4"
              />

              {productImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-gray-200 shadow flex items-center justify-center text-gray-700 hover:text-orange-600 transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-gray-200 shadow flex items-center justify-center text-gray-700 hover:text-orange-600 transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {productImages.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {productImages.map((imgUrl, idx) => {
                  const isActive = idx === selectedImageIndex;
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      aria-label={`View image ${idx + 1}`}
                      className={`relative w-20 h-20 rounded-lg border bg-white overflow-hidden p-1 transition-all ${
                        isActive
                          ? 'border-orange-500 ring-2 ring-orange-200'
                          : 'border-gray-200 hover:border-gray-400 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={imgUrl}
                        alt={`${productAlt} thumbnail ${idx + 1}`}
                        width={80}
                        height={80}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="">
            <h2 className="text-2xl mt-2 md:mt-3 font-semibold">{currentProduct.name}</h2>

            <div className="space-y-1">
              <div className='flex mt-2 md:mt-3 gap-3'>
                <p className="text-xl py-5 font-bold">{formatPrice(Number(currentProduct.price))}</p>
                <p className="text-xl py-5 line-through text-gray-500">{formatPrice(Number(currentProduct.discount))}</p>
              </div>
              <p className="text-sm py-3">
                <span className="font-semibold">Category:</span> {currentProduct.category_name}
              </p>
              <p className="text-sm py-2">
                <span className="font-semibold">Availability:</span> In Stock
              </p>
            </div>

            <div className="flex items-center mt-2 md:mt-3 gap-4">

              {testt?.cartQty > 0 ? (
                <div className="flex items-center justify-center mt-4 mb-4 space-x-4">
                  <button
                    onClick={() =>
                      handleUpdateCart(testt?.cartId, 'decrease', testt?.cartQty)
                    }
                    disabled={testt.cartQty <= 1}
                    className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600 disabled:opacity-50"
                  >
                    −
                  </button>
                  <span className="text-gray-800 font-semibold text-lg">{testt.cartQty}</span>
                  <button
                    onClick={() => handleUpdateCart(testt?.cartId, 'increase', '')}
                    className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600"
                  >
                    +
                  </button>
                </div>
              ) : (
                <div className=" pt-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (getUserId && getCartId) {
                        handleAddCart(currentProduct.id, 1);
                      } else {
                        addToGuestCart(currentProduct.id, 1);
                      }
                    }}
                    className="w-full bg-orange-500 hover:bg-orange-600 hover:text-white text-white py-2 px-4 rounded-md font-medium shadow-sm transition-all duration-200"
                  >
                    <span className='flex justify-center'>Add to cart <span className='ml-2 mt-1 align-middle'><ShoppingCart size={16} /></span> </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-10 border-t pt-6">
          <div className="flex gap-6 text-sm font-medium">
            {['description'].map((key) => (
              <button
                key={key}
                className={`pb-2 border-b-2 capitalize ${tab === key ? 'border-black' : 'border-transparent'
                  }`}
                onClick={() => setTab(key as typeof tab)}
              >
                {key === 'review' ? 'Reviews (1)' : key}
              </button>
            ))}
          </div>

          <div className="mt-4 text-sm text-gray-700">
            {tab === 'description' && <div dangerouslySetInnerHTML={{ __html: currentProduct.description }} />}

          </div>
        </div>
        {signInmodal && (
          <LoginModal open={signInmodal} handleClose={() => setSignInModal(false)} vendorId={vendorId} />
        )}
      </div>
    </>
  );
}
