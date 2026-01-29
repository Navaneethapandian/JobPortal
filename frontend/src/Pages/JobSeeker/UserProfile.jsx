import { useState, useEffect } from "react"
import { Save, Trash2, X } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import api from "../../utils/axiosInstance"
import { API_PATHS } from "../../utils/apiPath"
import toast from "react-hot-toast"
import { uploadImage } from "../../utils/uploadImage"
import Navbar from "../../components/layout/Navbar"
import { Link } from "react-router-dom"

const UserProfile = () => {
  const { user, updateUser } = useAuth()

  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    avatar: null,
    resume: null,
  })

  const [formData, setFormData] = useState(profileData)
  const [uploading, setUploading] = useState({ avatar: false, resume: false })
  const [saving, setSaving] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleFileUpload = async (file, field) => {
    setUploading(prev => ({ ...prev, [field]: true }))
    try {
      const res = await uploadImage(file)
      if (res?.imageUrl) {
        setFormData(prev => ({
          ...prev,
          [field]: res.imageUrl,
        }))
      }
    } catch {
      toast.error("Upload failed")
    } finally {
      setUploading(prev => ({ ...prev, [field]: false }))
    }
  }

  const handleFileChange = (e, field) => {
    const file = e.target.files[0]
    if (!file) return

    if (field === "avatar") {
      const previewUrl = URL.createObjectURL(file)
      setFormData(prev => ({
        ...prev,
        avatar: previewUrl,
      }))
    }

    handleFileUpload(file, field)
  }

const handleSave = async () => {
  setSaving(true)
  try {
    const payload = {
      ...formData,
      avatar: formData.avatar?.startsWith("blob:")
        ? user.avatar
        : formData.avatar
    }

    const res = await api.put(API_PATHS.USERS.UPDATE_PROFILE, payload)
    if (res.status === 200) {
      toast.success("Profile Details updated Successfully!")
      setProfileData(res.data)
      setFormData(res.data)
      updateUser(res.data)
    }
  } catch {
    toast.error("Profile update failed")
  } finally {
    setSaving(false)
  }
}


  const handleCancel = () => {
    setFormData(profileData)
  }

  const DeleteResume = async () => {
    setSaving(true)
    try {
      const res = await api.post(API_PATHS.USERS.DELETE_RESUME, {
        resumeUrl: formData.resume,
      })
      if (res.status === 200) {
        toast.success("Resume Deleted Successfully")
        const updated = { ...formData, resume: null }
        setProfileData(updated)
        setFormData(updated)
        updateUser(updated)
      }
    } catch {
      toast.error("Resume delete failed")
    } finally {
      setSaving(false)
    }
  }

  useEffect(() => {
    if (user) {
      const data = {
        name: user.name || "",
        email: user.email || "",
        avatar: user.avatar || null,
        resume: user.resume || null,
      }
      setProfileData(data)
      setFormData(data)
    }
  }, [user])

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8 px-4 mt-16 lg:m-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 px-8 py-6 flex justify-between items-center">
              <h1 className="text-xl font-medium text-white">Profile</h1>
            </div>
            <div className="p-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src={formData.avatar || null}
                      alt="Avatar"
                      className="w-20 h-20 rounded-full object-cover border-4 border-gray-200"
                    />
                    {uploading.avatar && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block">
                      <span className="sr-only">Choose avatar</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, "avatar")}
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      handleInputChange("name", e.target.value)
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter Your Full Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                  />
                </div>

                {formData.resume ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Resume
                    </label>
                    <div className="flex items-center gap-2">
                      <a
                        href={formData.resume}
                        target="_blank"
                        className="text-blue-500 underline"
                      >
                        {formData.resume}
                      </a>
                      <button onClick={DeleteResume}>
                        <Trash2 className="w-5 h-5 text-red-500" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block">
                      <span className="sr-only">Choose file</span>
                      <input
                        type="file"
                        onChange={(e) => handleFileChange(e, "resume")}
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors"
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="flex justify-end space-x-4 mt-8 pt-6 border-t">
                <Link
                  onClick={handleCancel}
                  to="/find-jobs"
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
                >
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </Link>
                <button
                  onClick={handleSave}
                  disabled={saving || uploading.avatar || uploading.resume}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>{saving ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
