import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function useSessionTimeout(timeout = 5 * 60 * 1000) {
  const navigate = useNavigate();
  const [warning, setWarning] = useState(false);
  const timer = useRef<any>(null);
  const warningTimer = useRef<any>(null);

  const resetTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    if (warningTimer.current) clearTimeout(warningTimer.current);

    setWarning(false);

    // ⚠️ show warning 1 min before logout
    warningTimer.current = setTimeout(() => {
      setWarning(true);
    }, timeout - 60 * 1000);

    // 🚪 auto logout
    timer.current = setTimeout(() => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    }, timeout);
  };

  useEffect(() => {
    const events = ["mousemove", "keydown", "click", "scroll"];

    events.forEach((event) =>
      window.addEventListener(event, resetTimer)
    );

    resetTimer();

    return () => {
      events.forEach((event) =>
        window.removeEventListener(event, resetTimer)
      );
    };
  }, []);

  return { warning };
}