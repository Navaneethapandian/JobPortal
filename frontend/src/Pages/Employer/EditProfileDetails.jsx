import React from 'react'
import DashBoardLayout from '../../components/layout/DashBoardLayout'
import { Edit3, Mail, Building2, Upload, Save, X, Loader2 } from 'lucide-react'

const EditProfileDetails = ({
  formData,
  handleInputChange,
  handleImageChange,
  handleSave,
  handleCancel,
  saving,
  uploading
}) => {
  return (
    <DashBoardLayout activeMenu='company-profile'>
      {formData && (
        <div className='min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-8'>
          <div className='max-w-6xl mx-auto bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden'>
            <div className='bg-blue-600 px-8 py-10 text-white'>
              <h1 className='text-3xl font-bold tracking-tight'>Edit Profile</h1>
            </div>

            <div className='p-8 lg:p-12'>
              <div className='grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12'>                
                <div className='space-y-8'>
                  <h2 className='text-xl font-bold text-gray-800 border-b-2 border-gray-100 pb-4'>
                    Personal Information
                  </h2>
                  
                  <div className='flex items-center gap-6'>
                    <div className='relative'>
                      <div className='w-24 h-24 rounded-full border-2 border-gray-200 overflow-hidden bg-gray-50 flex items-center justify-center shadow-inner'>
                        {formData?.avatar ? (
                          <img src={formData.avatar} alt='avatar' className='w-full h-full object-cover' />
                        ) : (
                          <div className='text-gray-400 text-[10px] font-bold text-center leading-tight'>
                            Avatar<br/>Image
                          </div>
                        )}
                      </div>
                      {uploading?.avatar && (
                        <div className='absolute inset-0 bg-black/40 rounded-full flex items-center justify-center'>
                          <Loader2 className='w-6 h-6 text-white animate-spin' />
                        </div>
                      )}
                    </div>
                    
                    <div className='flex items-center gap-3'>
                      <label className='flex items-center gap-2 bg-blue-50 text-blue-600 px-5 py-2.5 rounded-xl font-bold hover:bg-blue-100 cursor-pointer transition-all text-sm shadow-sm'>
                        Choose file
                        <input type='file' accept='image/*' className='hidden' onChange={(e) => handleImageChange(e, "avatar")} />
                      </label>
                      <span className='text-sm text-gray-400 font-medium'>No file chosen</span>
                    </div>
                  </div>

                  <div className='space-y-6'>
                    <div>
                      <label className='block text-sm font-bold text-gray-700 mb-2 ml-1'>Full Name</label>
                      <input
                        type='text'
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className='w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50/30'
                        placeholder='Enter your full name'
                      />
                    </div>
                    <div>
                      <label className='block text-sm font-bold text-gray-700 mb-2 ml-1'>Email Address</label>
                      <input
                        type='email'
                        value={formData.email}
                        disabled
                        className='w-full px-5 py-3.5 border border-gray-200 rounded-xl bg-gray-100 text-gray-400 cursor-not-allowed font-medium'
                      />
                    </div>
                  </div>
                </div>
                <div className='space-y-8'>
                  <h2 className='text-xl font-bold text-gray-800 border-b-2 border-gray-100 pb-4'>
                    Company Information
                  </h2>
                  
                  <div className='flex items-center gap-6'>
                    <div className='relative'>
                      <div className='w-24 h-24 rounded-2xl border-2 border-gray-200 overflow-hidden bg-gray-50 flex items-center justify-center shadow-inner'>
                        {formData.companyLogo ? (
                          <img src={formData.companyLogo} alt='Logo' className='w-full h-full object-contain p-2' />
                        ) : (
                          <div className='text-gray-400 text-[10px] font-bold text-center leading-tight'>
                             Company<br/>Logo
                          </div>
                        )}
                      </div>
                      {uploading?.logo && (
                        <div className='absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center'>
                          <Loader2 className='w-6 h-6 text-white animate-spin' />
                        </div>
                      )}
                    </div>

                    <div className='flex items-center gap-3'>
                      <label className='flex items-center gap-2 bg-emerald-50 text-emerald-600 px-5 py-2.5 rounded-xl font-bold hover:bg-emerald-100 cursor-pointer transition-all text-sm shadow-sm'>
                        Choose file
                        <input type='file' accept='image/*' className='hidden' onChange={(e) => handleImageChange(e, "logo")} />
                      </label>
                      <span className='text-sm text-gray-400 font-medium'>No file chosen</span>
                    </div>
                  </div>

                  <div className='space-y-6'>
                    <div>
                      <label className='block text-sm font-bold text-gray-700 mb-2 ml-1'>Company Name</label>
                      <input
                        type='text'
                        value={formData.companyName}
                        onChange={(e) => handleInputChange("companyName", e.target.value)}
                        className='w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50/30'
                        placeholder='Enter company name'
                      />
                    </div>
                    <div>
                      <label className='block text-sm font-bold text-gray-700 mb-2 ml-1'>Company Description</label>
                      <textarea
                        value={formData.companyDescription}
                        onChange={(e) => handleInputChange("companyDescription", e.target.value)}
                        rows={4}
                        className='w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50/30 resize-none'
                        placeholder='Describe your company...'
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className='mt-16 pt-8 border-t border-gray-100 flex justify-end items-center gap-4'>
                <button 
                  onClick={handleCancel}
                  className='px-8 py-3 bg-white border border-gray-300 rounded-xl font-bold text-gray-600 hover:bg-gray-50 flex items-center gap-2 transition-all active:scale-95 shadow-sm'
                >
                  <X className='w-4 h-4' /> Cancel
                </button>
                <button 
                  onClick={handleSave}
                  disabled={saving || uploading.avatar || uploading.logo} 
                  className='px-10 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed'
                >
                  {saving ? (
                    <Loader2 className='w-5 h-5 animate-spin' />
                  ) : (
                    <Save className='w-5 h-5' />
                  )}
                  <span>{saving ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashBoardLayout>
  )
}

export default EditProfileDetails