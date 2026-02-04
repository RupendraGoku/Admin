// src/pages/Unauthorized.jsx
import { useUI } from "../providers/UIProvider";


export default function Unauthorized() {

    const { setDarkMode } = useUI();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-lg font-semibold">
          Access Denied
        </h1>
        <p className="text-sm text-gray-600 mt-2">
          You do not have permission to view this page.
        </p>
      </div>
       <button onClick={() => setDarkMode(true)}>
      Enable Dark
    </button>
    </div>
  );
}
