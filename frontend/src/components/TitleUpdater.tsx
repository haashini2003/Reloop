import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function TitleUpdater() {
  const location = useLocation();

  useEffect(() => {
    let title = "RELOOP 🔄";

    switch (location.pathname) {
      case "/":
      case "/login":
        title = "RELOOP - Login";
        break;

      case "/register":
        title = "RELOOP - Register";
        break;

      case "/dashboard":
        title = "RELOOP - User Dashboard";
        break;

      case "/admin/dashboard":
        title = "RELOOP - Admin Dashboard";
        break;

      default:
        title = "RELOOP 🔄";
    }

    document.title = title;
  }, [location]);

  return null;
}