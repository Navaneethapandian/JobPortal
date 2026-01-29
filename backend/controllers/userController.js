const fs = require("fs")
const path = require("path")
const User = require("../models/User")

exports.updateProfile = async (req, res) => {
  try {
    const { name, avatar, resume, companyName, companyDescription, companyLogo } = req.body
    const user = await User.findById(req.user._id)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    if (name !== undefined) user.name = name

    if (avatar && typeof avatar === 'string' && !avatar) {
      user.avatar = avatar
    }

    if (resume !== undefined) {
      user.resume = resume
    }

    if (user.role === "employer") {
      if (companyName !== undefined) user.companyName = companyName
      if (companyDescription !== undefined) user.companyDescription = companyDescription
      if (companyLogo !== undefined) user.companyLogo = companyLogo
    }

    const updatedUser = await user.save()

    res.status(200).json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      avatar: updatedUser.avatar || null,
      resume: updatedUser.resume || null,
      companyName: updatedUser.companyName || "",
      companyDescription: updatedUser.companyDescription || "",
      companyLogo: updatedUser.companyLogo || ""
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}


exports.deleteResume = async (req, res) => {
  try {
    const { resumeUrl } = req.body
    const user = await User.findById(req.user._id)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    if (user.role !== "jobseeker") {
      return res.status(403).json({ message: "Only jobseekers can delete resume" })
    }

    if (resumeUrl) {
      const fileName = resumeUrl.split("/").pop()
      const filePath = path.join(__dirname, "../uploads", fileName)
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath)
      }
    }

    user.resume = null
    await user.save()

    res.json({ message: "Resume deleted successfully" })
  } catch (error) {
    console.error("DELETE RESUME ERROR:", error)
    res.status(500).json({ message: error.message })
  }
}


exports.getPublicProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password")

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.json(user)
  } catch (error) {
    console.error("GET PUBLIC PROFILE ERROR:", error)
    res.status(500).json({ message: error.message })
  }
}
