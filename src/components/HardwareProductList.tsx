/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from 'react';
import { StarIcon } from '@heroicons/react/20/solid';
import { useNavigate } from 'react-router-dom';
import API from '../components/config'

interface ProductImage {
  id: number | null;
  imageData: string | null;
  productid: number | null;
  imagePath: string | null;
}

interface Product {
  prdid: number;
  prdname: string;
  prddesc: string | null;
  crtdate: string | null;
  productImage: ProductImage[];
}

// function classNames(...classes: string[]) {
//   return classes.filter(Boolean).join(' ');
// }

export default function Hardware() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch(API.PRODUCTS.ALL);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading products...</p>;

  return (
    
    <div className="bg-white min-h-screen py-8">
      <div className="mx-auto max-w-7xl overflow-hidden sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Product Management
        </h2>

        <div className="-mx-px grid grid-cols-2 border-l border-gray-200 sm:mx-0 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => {
            // Get the first valid image (if available)
            const matchedImage = product.productImage?.find(
              (img) => img.imageData && img.imageData.trim() !== ''
            );

            let imageSrc = 'https://placehold.co/150x150?text=No+Image';
            if (matchedImage?.imageData) {
              imageSrc = matchedImage.imageData.startsWith('data:image')
                ? matchedImage.imageData
                : `data:image/jpeg;base64,${matchedImage.imageData}`;
            }

            return (
              <div
                key={product.prdid}
                className="group relative border-r border-b border-gray-200 p-4 sm:p-6"
              >
                {/* ✅ Clickable Image */}
                <img
                  src={imageSrc}
                  alt={product.prdname}
                  className="aspect-square rounded-lg bg-gray-200 object-cover group-hover:opacity-75 cursor-pointer"
                  onClick={() => navigate(`/product/${product.prdid}`)}
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/150x150?text=No+Image';
                  }}
                />

                <div className="pt-10 pb-4 text-center">
                  <h3 className="text-sm font-medium text-gray-900">
                    {product.prdname}
                  </h3>
                  <div className="mt-3 flex flex-col items-center">
                    <div className="flex items-center">
                      {[0, 1, 2, 3, 4].map((rating) => (
                        <StarIcon
                          key={rating}
                          aria-hidden="true"
                          className="text-yellow-400 size-5 shrink-0"
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-sm text-gray-500">
                      No reviews yet
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
