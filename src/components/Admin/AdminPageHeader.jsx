import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function AdminPageHeader({ title, description, backTo, backLabel }) {
  return (
    <div>
      {backTo && (
        <Link
          to={backTo}
          className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          {backLabel}
        </Link>
      )}

      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  );
}

export default AdminPageHeader;
