export  const validateEmail = (email) => {
    if (!email.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Please enter a valid email";
    return "";
  };

  
export const validatePassword = (password) => {
    if (!password) return "Password is required";
    // if(password.length < 8) return "Password must be atleast 8 Characters";
    // if(!/(?=.*[a-z])/.test(password))
    //   return "Password must cantain at least one lowercase letter"    
    // if(!/(?=.*[A-Z])/.test(password))
    //   return "Password must cantain at least one uppercase letter"
    // if(!/(?=.*\d)/.test(password))
    //   return "Password must cantain at least one Number"
    return "";
  };

export const validateAvatar = (file) => {
  if(!file) return "";
  const allowedTypes = ["image/jpeg","image/jpg","image/png"];
  if(!allowedTypes.includes(file.type)) {
    return "Avatat must be a JPG or PNG file";
  }
  const maxSize = 5 * 1024 * 1024;
  if(file.size > maxSize){
    return "Avatar must be less than 5MB"
  }

  return "";
}

export const getInitials = (name) => {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);
}