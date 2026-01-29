import React, { useEffect, useState } from 'react'
import DashBoardLayout from '../../components/layout/DashBoardLayout'
import { useAuth } from '../../context/AuthContext'
import { Building2, Edit3, Mail } from 'lucide-react';
import EditProfileDetails from './EditProfileDetails';
import { uploadImage } from '../../utils/uploadImage';
import api from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPath';
import toast from 'react-hot-toast';

const EmployerProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    avatar: user?.avatar || null,
    companyName: user?.companyName || "",
    companyDescription: user?.companyDescription || "",
    companyLogo: user?.companyLogo || null,
  });

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ ...profileData });
  const [uploading, setUploading] = useState({ avatar: false, logo: false });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      const updatedData = {
        name: user.name || "",
        email: user.email || "",
        avatar: user.avatar || null,
        companyName: user.companyName || "",
        companyDescription: user.companyDescription || "",
        companyLogo: user.companyLogo || null,
      };
      setProfileData(updatedData);
      setFormData(updatedData);
    }
  }, [user]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageUpload = async (file, type) => {
    setUploading((prev) => ({ ...prev, [type]: true }));
    try {
      const res = await uploadImage(file);
      const uploadedUrl = res.data.imageUrl;
      const field = type === "avatar" ? "avatar" : "companyLogo";
      handleInputChange(field, uploadedUrl);
      toast.success("Image uploaded successfully!");
    } catch (error) {
      console.error("Image Upload failed:", error);
      toast.error("Image upload failed.");
    } finally {
      setUploading((prev) => ({ ...prev, [type]: false }));
    }
  };

  const handleImageChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      const field = type === "avatar" ? "avatar" : "companyLogo";
      handleInputChange(field, previewUrl);

      handleImageUpload(file, type);
    }
  };

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await api.put(API_PATHS.USERS.UPDATE_PROFILE, formData);
      if (res.status === 200) {
        toast.success("Profile Details Updated Successfully!!");
        setProfileData({ ...formData });
        updateUser(res.data);
        setEditMode(false);
      }
    } catch (error) {
      console.error("Profile update Failed:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({ ...profileData });
    setEditMode(false);
  }

  if (editMode) {
    return (
      <EditProfileDetails
        formData={formData}
        handleImageChange={handleImageChange}
        handleInputChange={handleInputChange}
        handleSave={handleSave}
        handleCancel={handleCancel}
        saving={saving}
        uploading={uploading}
      />
    );
  }
  return (
    <DashBoardLayout activeMenu='company-profile'>
      <div className='min-h-screen bg-gray-50 py-8 px-4'>
        <div className='max-w-4xl mx-auto'>
          <div className='bg-white rounded-xl shadow-lg overflow-hidden'>
            {/* Header */}
            <div className='bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-6 flex justify-between items-center'>
              <h1 className='text-xl font-medium text-white'>
                Employer Profile
              </h1>
              <button
               onClick={()=>setEditMode(true)}
               className='bg-white/10 hover:bg-opacity-30 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2'
              >
                <Edit3 className='w-4 h-4' />
                <span>Edit Profile</span>
              </button>
            </div>
            <div className='p-8'>
              <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                <div className='space-y-8'>
                  <h2 className='text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2'>
                    Personal Information
                  </h2>
                  {/* Avatar and Name */}
                  <div className='flex items-center space-x-4'>
                    <img
                    src={profileData.avatar}
                    alt='avatar'
                    className='w-20 h-20 rounded-full object-cover border-4 border-blue-50'
                    />
                    <div>
                      <h3 className='text-lg font-semibold text-gray-800'>
                        {profileData.name}
                      </h3>
                      <div className='flex items-center text-sm text-gray-600 mt-1'>
                        <Mail className='w-4 h-4 mr-2' />
                        <span>{profileData.email}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='space-y-6'>
                  <h2 className='text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2'>
                    Company Information
                  </h2>
                  <div className='flex items-center space-x-4'>
                    <img
                    src={profileData.companyLogo}
                    alt='company-logo'
                    className='w-20 h-20 rounded-lg object-cover border-4 border-blue-50'
                    />
                    <div>
                      <h3 className='text-lg font-semibold text-gray-800'>
                        {profileData.companyName}
                      </h3>
                      <div className='flex items-center text-sm text-gray-600 mt-1'>
                        <Building2 className='w-4 h-4 mr-2' />
                        <span>Company</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className='mt-8'>
                <h2 className='text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2 mb-2'>
                  About company
                </h2>
                <p className='text-sm text-gray-700 leading-relaxed bg-gray-50 p-6 rounded-lg'>
                  {profileData.companyDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashBoardLayout>
  )
}

export default EmployerProfilePage