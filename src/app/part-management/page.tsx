"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Search, Edit, Trash2, Image as ImageIcon, X } from "lucide-react";
import Link from "next/link";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Modal, ModalFooter } from "@/components/ui/modal";

interface Part {
  id: number;
  image: string;
  name: string;
  brand: string;
  bikeModel: string;
  stock: number;
  price: number;
}

interface EditPartFormData {
  name: string;
  brand: string;
  bikeModel: string;
  stock: number;
  price: number;
  image?: File | string;
}

const editPartValidationSchema = Yup.object({
  name: Yup.string().required("Part name is required"),
  brand: Yup.string().required("Brand is required"),
  bikeModel: Yup.string().required("Bike model is required"),
  stock: Yup.number().required("Stock is required").min(0, "Stock cannot be negative"),
  price: Yup.number().required("Price is required").positive("Price must be positive"),
});

const mockParts: Part[] = [
  { id: 1, image: "/api/placeholder/40/40", name: "Rotor Brake", brand: "Yamaha OEM", bikeModel: "FZ V2 / 2023,2024", stock: 8, price: 1200 },
  { id: 2, image: "/api/placeholder/40/40", name: "Rotor Brake", brand: "Yamaha OEM", bikeModel: "FZ V2 / 2023,2024", stock: 8, price: 1200 },
  { id: 3, image: "/api/placeholder/40/40", name: "Rotor Brake", brand: "Yamaha OEM", bikeModel: "FZ V2 / 2023,2024", stock: 8, price: 1200 },
  { id: 4, image: "/api/placeholder/40/40", name: "Rotor Brake", brand: "Yamaha OEM", bikeModel: "FZ V2 / 2023,2024", stock: 8, price: 1200 },
  { id: 5, image: "/api/placeholder/40/40", name: "Rotor Brake", brand: "Yamaha OEM", bikeModel: "FZ V2 / 2023,2024", stock: 8, price: 1200 },
  { id: 6, image: "/api/placeholder/40/40", name: "Rotor Brake", brand: "Yamaha OEM", bikeModel: "FZ V2 / 2023,2024", stock: 0, price: 1200 },
  { id: 7, image: "/api/placeholder/40/40", name: "Rotor Brake", brand: "Yamaha OEM", bikeModel: "FZ V2 / 2023,2024", stock: 8, price: 1200 },
  { id: 8, image: "/api/placeholder/40/40", name: "Rotor Brake", brand: "Yamaha OEM", bikeModel: "FZ V2 / 2023,2024", stock: 8, price: 1200 },
  { id: 9, image: "/api/placeholder/40/40", name: "Rotor Brake", brand: "Yamaha OEM", bikeModel: "FZ V2 / 2023,2024", stock: 8, price: 1200 },
  { id: 10, image: "/api/placeholder/40/40", name: "Rotor Brake", brand: "Yamaha OEM", bikeModel: "FZ V2 / 2023,2024", stock: 8, price: 1200 },
];

export default function PartsManagementPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);
  const [parts, setParts] = useState<Part[]>(mockParts);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedPart, setSelectedPart] = useState<Part | null>(null);

  const filteredParts = parts.filter(part =>
    part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    part.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    part.bikeModel.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredParts.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const displayedParts = filteredParts.slice(startIndex, startIndex + entriesPerPage);

  const handleDeleteClick = (part: Part) => {
    setSelectedPart(part);
    setDeleteModalOpen(true);
  };

  const handleEditClick = (part: Part) => {
    setSelectedPart(part);
    setEditModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedPart) {
      setParts(parts.filter(part => part.id !== selectedPart.id));
      setDeleteModalOpen(false);
      setSelectedPart(null);
    }
  };

  const handleEditSubmit = (values: EditPartFormData) => {
    if (selectedPart) {
      setParts(parts.map(part => 
        part.id === selectedPart.id 
          ? { ...part, ...values }
          : part
      ));
      setEditModalOpen(false);
      setSelectedPart(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="bg-white shadow-sm border-b border-blue-100">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Manage Parts</h1>
              <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                <span>Dashboard</span>
                <span>→</span>
                <span className="text-blue-600 font-medium">Parts</span>
              </div>
            </div>
            <Link href="/part-management/create">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm">
                <Plus className="w-4 h-4 mr-2" />
                Create Part
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <Card className="shadow-lg border-0 bg-white">
          <CardContent className="p-0">
            <div className="flex justify-between items-center px-6 py-4 bg-gray-50 border-b">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <select
                    value={entriesPerPage}
                    onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                    className="border border-gray-300 rounded-md px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                  </select>
                  <span className="text-xs text-gray-600">Entries Per Page</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3" />
                  <Input
                    type="text"
                    placeholder="Search parts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-56 h-8 text-xs border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-blue-600 text-white">
                    <th className="text-left py-2 px-3 font-medium text-xs">No.</th>
                    <th className="text-left py-2 px-3 font-medium text-xs">Image</th>
                    <th className="text-left py-2 px-3 font-medium text-xs">Name</th>
                    <th className="text-left py-2 px-3 font-medium text-xs">Brand</th>
                    <th className="text-left py-2 px-3 font-medium text-xs">Bike (series/model)</th>
                    <th className="text-left py-2 px-3 font-medium text-xs">Stock</th>
                    <th className="text-left py-2 px-3 font-medium text-xs">Price</th>
                    <th className="text-left py-2 px-3 font-medium text-xs">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedParts.map((part, index) => (
                    <tr key={part.id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                      <td className="py-2 px-3 text-xs text-gray-900">
                        {startIndex + index + 1}.
                      </td>
                      <td className="py-2 px-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-gray-200 to-gray-300 rounded-md flex items-center justify-center shadow-sm">
                          <ImageIcon className="w-4 h-4 text-gray-500" />
                        </div>
                      </td>
                      <td className="py-2 px-3 text-xs font-medium text-gray-900">
                        {part.name}
                      </td>
                      <td className="py-2 px-3 text-xs text-gray-700">
                        {part.brand}
                      </td>
                      <td className="py-2 px-3 text-xs text-gray-700">
                        {part.bikeModel}
                      </td>
                      <td className="py-2 px-3 text-xs">
                        {part.stock === 0 ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 border border-red-200">
                            out of stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                            {part.stock} in stock
                          </span>
                        )}
                      </td>
                      <td className="py-2 px-3 text-xs font-semibold text-green-600">
                        ₹{part.price}
                      </td>
                      <td className="py-2 px-3">
                        <div className="flex items-center space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditClick(part)}
                            className="h-7 w-7 p-0 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-full"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteClick(part)}
                            className="h-7 w-7 p-0 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-full"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between px-6 py-3 bg-gray-50 border-t">
              <div className="text-xs text-gray-600">
                Showing {startIndex + 1} to {Math.min(startIndex + entriesPerPage, filteredParts.length)} of {filteredParts.length} entries
              </div>
              
              <div className="flex items-center space-x-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="h-7 w-7 p-0 text-xs border-gray-300"
                >
                  ←
                </Button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className={`h-7 w-7 p-0 text-xs ${
                      currentPage === page 
                        ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600" 
                        : "border-gray-300 hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </Button>
                ))}
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="h-7 w-7 p-0 text-xs border-gray-300"
                >
                  →
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Delete"
        size="sm"
      >
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete "{selectedPart?.name}"? This action cannot be undone.
        </p>
        <ModalFooter>
          <Button
            variant="outline"
            onClick={() => setDeleteModalOpen(false)}
            className="px-4 py-2 text-sm"
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-sm"
          >
            Delete
          </Button>
        </ModalFooter>
      </Modal>

      {/* Edit Part Modal */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        title="Edit Part"
        size="lg"
      >
        {selectedPart && (
          <Formik
            initialValues={{
              name: selectedPart.name,
              brand: selectedPart.brand,
              bikeModel: selectedPart.bikeModel,
              stock: selectedPart.stock,
              price: selectedPart.price,
              image: selectedPart.image
            }}
            validationSchema={editPartValidationSchema}
            onSubmit={handleEditSubmit}
          >
            {({ values, errors, touched, setFieldValue }) => (
              <Form>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Part Name
                    </label>
                    <Input
                      name="name"
                      value={values.name}
                      onChange={(e) => setFieldValue('name', e.target.value)}
                      className="w-full"
                      placeholder="Enter part name"
                    />
                    {errors.name && touched.name && (
                      <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Brand
                    </label>
                    <Input
                      name="brand"
                      value={values.brand}
                      onChange={(e) => setFieldValue('brand', e.target.value)}
                      className="w-full"
                      placeholder="Enter brand"
                    />
                    {errors.brand && touched.brand && (
                      <p className="text-xs text-red-500 mt-1">{errors.brand}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bike Model
                    </label>
                    <Input
                      name="bikeModel"
                      value={values.bikeModel}
                      onChange={(e) => setFieldValue('bikeModel', e.target.value)}
                      className="w-full"
                      placeholder="Enter bike model"
                    />
                    {errors.bikeModel && touched.bikeModel && (
                      <p className="text-xs text-red-500 mt-1">{errors.bikeModel}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stock
                    </label>
                    <Input
                      name="stock"
                      type="number"
                      value={values.stock}
                      onChange={(e) => setFieldValue('stock', parseInt(e.target.value) || 0)}
                      className="w-full"
                      placeholder="Enter stock quantity"
                    />
                    {errors.stock && touched.stock && (
                      <p className="text-xs text-red-500 mt-1">{errors.stock}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price (₹)
                    </label>
                    <Input
                      name="price"
                      type="number"
                      value={values.price}
                      onChange={(e) => setFieldValue('price', parseFloat(e.target.value) || 0)}
                      className="w-full"
                      placeholder="Enter price"
                    />
                    {errors.price && touched.price && (
                      <p className="text-xs text-red-500 mt-1">{errors.price}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Image
                    </label>
                    <div className="relative">
                      <div className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 cursor-pointer hover:bg-gray-100">
                        {values.image ? (
                          <>
                            <img
                              src={typeof values.image === 'string' ? values.image : URL.createObjectURL(values.image)}
                              alt="Part"
                              className="w-full h-full object-cover rounded-lg"
                            />
                            <button
                              type="button"
                              onClick={() => setFieldValue('image', '')}
                              className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
                            >
                              <X className="w-3 h-3 text-white" />
                            </button>
                          </>
                        ) : (
                          <ImageIcon className="w-8 h-8 text-gray-400" />
                        )}
                        {!values.image && (
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) setFieldValue('image', file);
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <ModalFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEditModalOpen(false)}
                    className="px-6 py-2"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2"
                  >
                    Update Part
                  </Button>
                </ModalFooter>
              </Form>
            )}
          </Formik>
        )}
      </Modal>
    </div>
  );
}