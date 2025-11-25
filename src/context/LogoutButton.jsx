import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function LogoutButton() {
  const handleLogout = () => {
    signOut(auth);
  };

  return <button onClick={handleLogout}>Logout</button>;
}
