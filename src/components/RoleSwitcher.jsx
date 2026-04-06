import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function RoleSwitcher() {
  const { role, setRole } = useContext(AppContext);

  const handleChange = (e) => {
    setRole(e.target.value);
  };

  return (
    <div>
      <select
        value={role}
        onChange={handleChange}
        className="px-3 py-2 border rounded-md text-sm bg-white dark:bg-gray-800 dark:border-gray-700"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}

export default RoleSwitcher;