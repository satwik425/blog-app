import {jwtDecode} from "jwt-decode";

const getCurrentUserName = () => {
  const token = document.cookie
    .split("; ")
    .find((row) => row.startsWith("token="))
    ?.split("=")[1];

  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    return decoded.userName;   // because you included userName in payload
  } catch (err) {
    console.error("Error decoding token:", err);
    return null;
  }
};
export default  getCurrentUserName 