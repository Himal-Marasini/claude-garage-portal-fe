"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Upload, Trash2, Image as ImageIcon, X } from "lucide-react";
import Link from "next/link";
import { Formik, Form, FieldArray, FormikProvider } from "formik";
import * as Yup from "yup";

interface PartRow {
  id: number;
  image: File | string | null;
  partName: string;
  partBrand: string;
  price: string;
  dimension: string;
  stock: string;
}

interface FormValues {
  selectedBrand: string;
  selectedBikes: string[];
  parts: PartRow[];
}

const validationSchema = Yup.object({
  selectedBrand: Yup.string().required("Brand is required"),
  selectedBikes: Yup.array().min(1, "At least one bike model must be selected"),
  parts: Yup.array().of(
    Yup.object({
      partName: Yup.string().required("Part name is required"),
      partBrand: Yup.string().required("Part brand is required"),
      price: Yup.number().required("Price is required").positive("Price must be positive"),
      dimension: Yup.string().required("Dimension is required"),
      stock: Yup.number().required("Stock is required").min(0, "Stock cannot be negative"),
    })
  ),
});

export default function CreatePartsPage() {
  const bikeModels = [
    "FZ V2 (2023)",
    "FZ V3 (2024)", 
    "FZ V1 (2021)",
    "FZ V2 (2024)",
    "MT-15 (2023)",
    "R15 V4 (2024)"
  ];

  const initialValues: FormValues = {
    selectedBrand: "Yamaha",
    selectedBikes: ["FZ V2 (2023)", "FZ V3 (2024)", "FZ V1 (2021)", "FZ V2 (2024)"],
    parts: [
      { id: 1, image: null, partName: "", partBrand: "", price: "", dimension: "", stock: "" },
      { id: 2, image: null, partName: "Silencer", partBrand: "XYZZ", price: "5000", dimension: "20cm16cm", stock: "20" },
      { id: 3, image: null, partName: "Rotoscope", partBrand: "XYZZ", price: "5000", dimension: "20cm16cm", stock: "20" },
      { id: 4, image: null, partName: "Rotoscope", partBrand: "XYZZ", price: "5000", dimension: "20cm16cm", stock: "20" },
      { id: 5, image: null, partName: "Rotoscope", partBrand: "XYZZ", price: "5000", dimension: "20cm16cm", stock: "20" }
    ]
  };

  const handleBikeSelection = (bikeName: string, selectedBikes: string[], setFieldValue: any) => {
    const newSelection = selectedBikes.includes(bikeName) 
      ? selectedBikes.filter(bike => bike !== bikeName)
      : [...selectedBikes, bikeName];
    setFieldValue('selectedBikes', newSelection);
  };

  const handleImageUpload = (file: File, index: number, setFieldValue: any, parts: PartRow[]) => {
    const updatedParts = [...parts];
    updatedParts[index].image = file;
    setFieldValue('parts', updatedParts);
  };

  const handleImageRemove = (index: number, setFieldValue: any, parts: PartRow[]) => {
    const updatedParts = [...parts];
    updatedParts[index].image = null;
    setFieldValue('parts', updatedParts);
  };

  const handleSubmit = (values: FormValues) => {
    console.log('Form submitted:', values);
    // Handle form submission logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="bg-white shadow-sm border-b border-blue-100">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Create Parts</h1>
              <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                <span>Dashboard</span>
                <span>→</span>
                <span className="text-blue-600 font-medium">Parts</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, setFieldValue }) => (
            <Form>
              <div className="space-y-4">
                {/* Vehicle Details Section */}
                <Card className="shadow-lg border-0 bg-white">
                  <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg py-3">
                    <CardTitle className="text-sm font-medium">Vehicle Details</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-2">
                          Brand
                        </label>
                        <select
                          name="selectedBrand"
                          value={values.selectedBrand}
                          onChange={(e) => setFieldValue('selectedBrand', e.target.value)}
                          className="w-64 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                        >
                          <option value="Yamaha">Yamaha</option>
                          <option value="Honda">Honda</option>
                          <option value="Suzuki">Suzuki</option>
                          <option value="Bajaj">Bajaj</option>
                        </select>
                        {errors.selectedBrand && touched.selectedBrand && (
                          <p className="text-xs text-red-500 mt-1">{errors.selectedBrand}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-2">
                          Bike Names (Select Multiple)
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                          {bikeModels.map((bike) => (
                            <label key={bike} className="flex items-center space-x-2 cursor-pointer p-2 rounded-md hover:bg-blue-50 transition-colors">
                              <input
                                type="checkbox"
                                checked={values.selectedBikes.includes(bike)}
                                onChange={() => handleBikeSelection(bike, values.selectedBikes, setFieldValue)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3 h-3"
                              />
                              <span className="text-xs text-gray-700">{bike}</span>
                            </label>
                          ))}
                        </div>
                        <div className="text-xs text-blue-600 bg-blue-50 p-2 rounded border">
                          <strong>Selected:</strong> {values.selectedBikes.join(", ")}
                        </div>
                        {errors.selectedBikes && touched.selectedBikes && (
                          <p className="text-xs text-red-500 mt-1">{errors.selectedBikes}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Part Details Section */}
                <FieldArray name="parts">
                  {({ push, remove }) => (
                    <Card className="shadow-lg border-0 bg-white">
                      <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg flex flex-row items-center justify-between py-3">
                        <CardTitle className="text-sm font-medium">Part Details</CardTitle>
                        <Button
                          type="button"
                          onClick={() => push({ 
                            id: Date.now(), 
                            image: null, 
                            partName: "", 
                            partBrand: "", 
                            price: "", 
                            dimension: "", 
                            stock: "" 
                          })}
                          variant="outline"
                          size="sm"
                          className="bg-white text-blue-600 border-white hover:bg-blue-50 text-xs px-3 py-1"
                        >
                          <Plus className="w-3 h-3 mr-1" />
                          Add Part
                        </Button>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="overflow-x-auto">
                          <table className="min-w-full">
                            <thead>
                              <tr className="bg-gray-100 border-b">
                                <th className="text-left py-2 px-2 font-medium text-gray-700 text-xs w-8">#</th>
                                <th className="text-left py-2 px-2 font-medium text-gray-700 text-xs w-16">Image</th>
                                <th className="text-left py-2 px-2 font-medium text-gray-700 text-xs">Part Name</th>
                                <th className="text-left py-2 px-2 font-medium text-gray-700 text-xs">Part Brand</th>
                                <th className="text-left py-2 px-2 font-medium text-gray-700 text-xs">Price</th>
                                <th className="text-left py-2 px-2 font-medium text-gray-700 text-xs">Dimension</th>
                                <th className="text-left py-2 px-2 font-medium text-gray-700 text-xs">Stock</th>
                                <th className="text-left py-2 px-2 font-medium text-gray-700 text-xs w-12">Action</th>
                              </tr>
                            </thead>
                            <tbody>
                              {values.parts.map((part, index) => (
                                <tr key={part.id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                                  <td className="py-2 px-2 text-xs text-gray-900">
                                    {index + 1}.
                                  </td>
                                  <td className="py-2 px-2">
                                    <div className="relative">
                                      <div className="w-12 h-12 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 cursor-pointer hover:from-blue-100 hover:to-blue-200 hover:border-blue-300 transition-all">
                                        {part.image ? (
                                          <>
                                            <img
                                              src={typeof part.image === 'string' ? part.image : URL.createObjectURL(part.image)}
                                              alt="Part"
                                              className="w-full h-full object-cover rounded-lg"
                                            />
                                            <button
                                              type="button"
                                              onClick={() => handleImageRemove(index, setFieldValue, values.parts)}
                                              className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
                                            >
                                              <X className="w-2 h-2 text-white" />
                                            </button>
                                          </>
                                        ) : (
                                          <ImageIcon className="w-4 h-4 text-gray-400" />
                                        )}
                                        {!part.image && (
                                          <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => {
                                              const file = e.target.files?.[0];
                                              if (file) handleImageUpload(file, index, setFieldValue, values.parts);
                                            }}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                          />
                                        )}
                                      </div>
                                    </div>
                                  </td>
                                  <td className="py-2 px-2">
                                    <Input
                                      name={`parts.${index}.partName`}
                                      placeholder="Enter Part Name"
                                      value={part.partName}
                                      onChange={(e) => setFieldValue(`parts.${index}.partName`, e.target.value)}
                                      className="w-full h-8 text-xs border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    {errors.parts?.[index]?.partName && touched.parts?.[index]?.partName && (
                                      <p className="text-xs text-red-500 mt-1">{errors.parts[index].partName}</p>
                                    )}
                                  </td>
                                  <td className="py-2 px-2">
                                    <Input
                                      name={`parts.${index}.partBrand`}
                                      placeholder="Enter Part Brand"
                                      value={part.partBrand}
                                      onChange={(e) => setFieldValue(`parts.${index}.partBrand`, e.target.value)}
                                      className="w-full h-8 text-xs border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    {errors.parts?.[index]?.partBrand && touched.parts?.[index]?.partBrand && (
                                      <p className="text-xs text-red-500 mt-1">{errors.parts[index].partBrand}</p>
                                    )}
                                  </td>
                                  <td className="py-2 px-2">
                                    <Input
                                      name={`parts.${index}.price`}
                                      placeholder="Enter Price"
                                      value={part.price}
                                      onChange={(e) => setFieldValue(`parts.${index}.price`, e.target.value)}
                                      className="w-full h-8 text-xs border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    {errors.parts?.[index]?.price && touched.parts?.[index]?.price && (
                                      <p className="text-xs text-red-500 mt-1">{errors.parts[index].price}</p>
                                    )}
                                  </td>
                                  <td className="py-2 px-2">
                                    <Input
                                      name={`parts.${index}.dimension`}
                                      placeholder="Enter Dimension"
                                      value={part.dimension}
                                      onChange={(e) => setFieldValue(`parts.${index}.dimension`, e.target.value)}
                                      className="w-full h-8 text-xs border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    {errors.parts?.[index]?.dimension && touched.parts?.[index]?.dimension && (
                                      <p className="text-xs text-red-500 mt-1">{errors.parts[index].dimension}</p>
                                    )}
                                  </td>
                                  <td className="py-2 px-2">
                                    <Input
                                      name={`parts.${index}.stock`}
                                      placeholder="Enter Stock"
                                      value={part.stock}
                                      onChange={(e) => setFieldValue(`parts.${index}.stock`, e.target.value)}
                                      className="w-full h-8 text-xs border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    {errors.parts?.[index]?.stock && touched.parts?.[index]?.stock && (
                                      <p className="text-xs text-red-500 mt-1">{errors.parts[index].stock}</p>
                                    )}
                                  </td>
                                  <td className="py-2 px-2">
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => remove(index)}
                                      className="h-6 w-6 p-0 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-full"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </Button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </FieldArray>

                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-4">
                  <Link href="/part-management">
                    <Button type="button" variant="outline" className="px-6 py-2 text-xs border-gray-300 hover:bg-gray-100">
                      Cancel
                    </Button>
                  </Link>
                  <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 text-xs shadow-sm">
                    Save Parts
                  </Button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}