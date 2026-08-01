import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams, Link } from 'react-router-dom';
import AdminLayout from '../../components/layout/AdminLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import workspaceService from '../../services/workspaceService';
import uploadService from '../../services/uploadService';
import toast from 'react-hot-toast';
import { ArrowLeft, Upload, Sparkles, SlidersHorizontal } from 'lucide-react';

const CATEGORIES = [
  { value: 'OPEN_DESK', label: 'Open Desk' },
  { value: 'PRIVATE_CABIN', label: 'Private Cabin' },
  { value: 'CONFERENCE_HALL', label: 'Conference Hall' },
  { value: 'MEETING_ROOM', label: 'Meeting Room' },
  { value: 'EVENT_SPACE', label: 'Event Space' },
  { value: 'PREMIUM_LOUNGE', label: 'Premium Lounge' }
];

export default function AdminWorkspaceFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (isEdit) {
      const fetchWorkspace = async () => {
        try {
          const data = await workspaceService.getById(id);
          reset({
            name: data.name,
            description: data.description,
            address: data.address,
            city: data.city,
            country: data.country,
            latitude: data.latitude,
            longitude: data.longitude,
            category: data.category,
            capacity: data.capacity,
            pricePerHour: data.pricePerHour,
            pricePerDay: data.pricePerDay
          });
          setImages(data.images || []);
        } catch (error) {
          toast.error('Failed to load workspace details');
        }
      };
      fetchWorkspace();
    }
  }, [id, isEdit, reset]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadService.uploadImage(file);
      setImages(prev => [...prev, url]);
      toast.success('Image uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (indexToRemove) => {
    setImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const onSubmit = async (data) => {
    if (images.length === 0) {
      toast.error('Please upload at least one image');
      return;
    }

    setSubmitting(true);
    const workspaceData = {
      ...data,
      images,
      amenities: ['High-Speed Wi-Fi', 'AC', 'Comfortable Chairs', 'Coffee Setup'], // Default mockup amenities
      active: true
    };

    try {
      if (isEdit) {
        await workspaceService.update(id, workspaceData);
        toast.success('Workspace updated successfully');
      } else {
        await workspaceService.create(workspaceData);
        toast.success('Workspace created successfully');
      }
      navigate('/admin/workspaces');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save workspace');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout>
      <div className="flex flex-col gap-6 max-w-3xl mx-auto font-semibold">
        <Link to="/admin/workspaces" className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary-650 mb-2">
          <ArrowLeft size={14} />
          <span>Back to catalog</span>
        </Link>

        <div>
          <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white">
            {isEdit ? 'Edit Workspace' : 'Create Workspace'}
          </h1>
          <p className="text-xs text-gray-500 mt-1 font-medium">Add specifications, prices, capacities, and mock galleries for this property.</p>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <Input
              label="Workspace Name"
              placeholder="e.g. Executive Glass Cabin Suite"
              error={errors.name}
              {...register("name", { required: "Name is required" })}
            />

            <div className="flex flex-col gap-1.5">
              <label className="form-label">Description</label>
              <textarea
                placeholder="Details concerning chairs, screens and views..."
                rows={4}
                className="input-base"
                {...register("description", { required: "Description is required" })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="form-label">Category</label>
                <select
                  className="input-base appearance-none cursor-pointer"
                  {...register("category", { required: "Category is required" })}
                >
                  <option value="">Select Category</option>
                  {CATEGORIES.map(cat => <option key={cat.value} value={cat.value}>{cat.label}</option>)}
                </select>
              </div>

              <Input
                label="Accommodates Capacity"
                type="number"
                placeholder="e.g. 5 guests"
                error={errors.capacity}
                {...register("capacity", { required: "Required", min: 1 })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Price Per Hour (INR)"
                type="number"
                placeholder="300"
                error={errors.pricePerHour}
                {...register("pricePerHour", { required: "Required" })}
              />
              <Input
                label="Price Per Day (INR)"
                type="number"
                placeholder="2000"
                error={errors.pricePerDay}
                {...register("pricePerDay", { required: "Required" })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Address"
                placeholder="Bandra Kurla Complex"
                error={errors.address}
                {...register("address", { required: "Required" })}
              />
              <Input
                label="City"
                placeholder="Mumbai"
                error={errors.city}
                {...register("city", { required: "Required" })}
              />
              <Input
                label="Country"
                defaultValue="India"
                error={errors.country}
                {...register("country", { required: "Required" })}
              />
            </div>

            {/* Images upload */}
            <div className="flex flex-col gap-3 mt-2">
              <label className="form-label">Gallery Images</label>
              <div className="flex items-center justify-center border-2 border-dashed border-gray-150 dark:border-gray-800 rounded-2xl p-6 bg-gray-50/50 dark:bg-gray-850/10">
                <label className="flex flex-col items-center gap-2 cursor-pointer text-gray-500">
                  <Upload size={24} className="text-gray-400" />
                  <span className="text-xs">Click to upload workspace photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              </div>

              {/* Uploaded thumbnails list */}
              {images.length > 0 && (
                <div className="grid grid-cols-4 gap-4 mt-2">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative h-20 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800 group">
                      <img src={img} alt="Uploaded thumbnail" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute inset-0 bg-red-650/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity font-bold text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button
              type="submit"
              isLoading={submitting}
              className="py-3 mt-4"
            >
              {isEdit ? 'Save Changes' : 'Create Workspace'}
            </Button>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}
