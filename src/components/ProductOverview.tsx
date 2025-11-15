/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
} from "@headlessui/react";

import { StarIcon } from "@heroicons/react/20/solid";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../components/config";

interface ProductImage {
  id: number | null;
  imageData: string | null;
}

interface Product {
  prdid: number;
  prdname: string;
  prddesc: string | null;
  productImage: ProductImage[];
}

interface Carpenter {
  empid: number;
  firstname: string;
  lastname: string;
  mobile: string;
  destination: string;
  profileimg: string | null;
}

export default function ProductDetails() {
  const { prdid } = useParams<{ prdid: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const [carpenterList, setCarpenterList] = useState<Carpenter[]>([]);
  const [selectedCarpenter, setSelectedCarpenter] = useState<Carpenter | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [loadingCarpenters, setLoadingCarpenters] = useState(false);

  // USER DETAILS
  const [customerName, setCustomerName] = useState("");
  const [customerMobile, setCustomerMobile] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  // Fetch Product
  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`${API.PRODUCTS.BYID}/${prdid}`);
        const data = await res.json();
        setProduct(data);
      } catch {
        console.error("Error fetching product");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [prdid]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!product) return <p>Product not found.</p>;

  // Product Images – FIXED
  const productImages =
    product.productImage?.length > 0
      ? product.productImage.map((img, index) => ({
          id: img.id ?? index,
          src: img.imageData?.startsWith("data:image")
            ? img.imageData
            : `data:image/jpeg;base64,${img.imageData}`,
        }))
      : [
          {
            id: 0,
            src: "https://placehold.co/300x300?text=No+Image",
          },
        ];

  // Fetch Carpenters
  const fetchCarpenters = async () => {
    setLoadingCarpenters(true);
    setModalOpen(true);

    try {
      const res = await fetch(API.EMP.getAll, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appid: 1 }),
      });

      const data = await res.json();
      setCarpenterList(data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoadingCarpenters(false);
    }
  };

  // BOOK EMPLOYEE API
  const bookEmployee = async () => {
    if (!selectedCarpenter) return;

    if (!customerName.trim()) return alert("Enter your name.");
    if (!customerMobile.trim()) return alert("Enter your mobile.");
    if (!customerEmail.trim()) return alert("Enter your email.");

    setLoadingCarpenters(true);

    try {
      await fetch(API.EMP.bookEmp, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          empid: selectedCarpenter.empid,
          prdid: product.prdid,
          employeeType: selectedCarpenter.destination, // ADDED
          customerName,
          customerMobile,
          customerEmail,
        }),
      });

      alert("Your request has been sent. Admin will contact you.");
      setModalOpen(false);
      setSelectedCarpenter(null);

      setCustomerName("");
      setCustomerMobile("");
      setCustomerEmail("");
    } catch {
      alert("Failed. Try again.");
    } finally {
      setLoadingCarpenters(false);
    }
  };

  return (
    <div className="bg-white">
      {/* MAIN PAGE CONTENT */}
      <div className="mx-auto w-full max-w-screen-xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LEFT SIDE IMAGES */}
          <div>
            <TabGroup>
              <TabPanels>
                {productImages.map((image) => (
                  <TabPanel key={image.id}>
                    <img
                      src={image.src}
                      className="w-full h-[450px] object-cover rounded-xl"
                    />
                  </TabPanel>
                ))}
              </TabPanels>

              <TabList className="hidden sm:grid grid-cols-5 gap-4 mt-4">
                {productImages.map((image) => (
                  <Tab key={image.id} className="focus:outline-none">
                    {({ selected }) => (
                      <img
                        src={image.src}
                        className={`h-24 w-full object-cover rounded-lg cursor-pointer ${
                          selected
                            ? "ring-2 ring-indigo-600"
                            : "opacity-60 hover:opacity-100"
                        }`}
                      />
                    )}
                  </Tab>
                ))}
              </TabList>

              {/* MOBILE THUMBNAILS */}
              <div className="sm:hidden mt-4 flex gap-3 overflow-x-auto">
                {productImages.map((img) => (
                  <img
                    key={img.id}
                    src={img.src}
                    className="h-20 w-20 object-cover rounded-lg"
                  />
                ))}
              </div>
            </TabGroup>
          </div>

          {/* RIGHT PRODUCT INFO */}
          <div>
            <h1 className="text-3xl font-bold">{product.prdname}</h1>
            <p className="text-gray-600 mt-3">{product.prddesc}</p>

            <button
              onClick={fetchCarpenters}
              className="mt-8 w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700"
            >
              View Carpenters
            </button>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-end sm:items-center p-4">
          <div className="bg-white w-full sm:max-w-md rounded-lg p-5 max-h-[80vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-center mb-4">
              {selectedCarpenter ? "Book a Call" : "Select a Carpenter"}
            </h2>

            {/* Employee list */}
            {!loadingCarpenters && !selectedCarpenter && (
              <div className="space-y-3">
                {carpenterList.map((emp) => (
                  <div
                    key={emp.empid}
                    onClick={() => setSelectedCarpenter(emp)}
                    className="flex items-center gap-4 p-3 border rounded-lg cursor-pointer hover:bg-gray-100"
                  >
                    <img
                      src={
                        emp.profileimg
                          ? `data:image/jpeg;base64,${emp.profileimg}`
                          : "https://placehold.co/60x60"
                      }
                      className="w-14 h-14 rounded-full object-cover"
                    />

                    <p className="font-semibold">
                      {emp.firstname} {emp.lastname}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* BOOKING FORM */}
            {selectedCarpenter && (
              <div className="text-center">
                <img
                  src={
                    selectedCarpenter.profileimg
                      ? `data:image/jpeg;base64,${selectedCarpenter.profileimg}`
                      : "https://placehold.co/100x100"
                  }
                  className="w-24 h-24 mx-auto rounded-full object-cover"
                />

                <h3 className="text-xl mt-3 font-bold">
                  {selectedCarpenter.firstname} {selectedCarpenter.lastname}
                </h3>

                <p className="text-gray-600 capitalize">
                  {selectedCarpenter.destination}
                </p>

                <div className="mt-5 space-y-3 text-left">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full p-2 border rounded"
                  />

                  <input
                    type="text"
                    placeholder="Your Mobile Number"
                    value={customerMobile}
                    onChange={(e) => setCustomerMobile(e.target.value)}
                    className="w-full p-2 border rounded"
                  />

                  <input
                    type="email"
                    placeholder="Your Email Address"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full p-2 border rounded"
                  />
                </div>

                <button
                  onClick={bookEmployee}
                  disabled={loadingCarpenters}
                  className="w-full mt-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg"
                >
                  Book Call
                </button>

                <button
                  onClick={() => setSelectedCarpenter(null)}
                  className="w-full mt-3 py-2 text-gray-600"
                >
                  Back
                </button>
              </div>
            )}

            <button
              onClick={() => setModalOpen(false)}
              className="w-full mt-4 py-3 text-red-500"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
