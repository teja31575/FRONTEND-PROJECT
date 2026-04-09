import { AlertTriangle, Home } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * NotFound Component
 * Catch-all for undefined routes
 */
export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center animate-fade-in">
      <AlertTriangle size={64} className="text-destructive mb-6" />
      <h1 className="mb-4">404 - Page Not Found</h1>
      <p className="mb-8 max-w-md">Oops! The page you're looking for doesn't exist or has been moved. Let's get you back on track.</p>
      <Link to="/" className="btn btn-primary">
        <Home size={18} /> Back to Home
      </Link>
    </div>
  );
}
