import { useIdleTimer } from "react-idle-timer";
import { toast } from "react-toastify";

const IdleTimerComponent = () => {
  const onIdle = () => {
    toast.warning("Ви були неактивні понад 10 секунд 💤");
  };

  useIdleTimer({
    timeout: 10000, // 10 секунд
    onIdle,
    debounce: 500, // ✅ залишаємо лише debounce
    // throttle: 500, ❌ видаляємо
  });

  return null;
};

export default IdleTimerComponent;
