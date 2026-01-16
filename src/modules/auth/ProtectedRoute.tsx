import { Navigate } from 'react-router-dom';
import { PropsWithChildren } from 'react';
import { useAuth } from './AuthContext';

interface ProtectedRouteProps extends PropsWithChildren {
  requireAdmin?: boolean;
}

export const ProtectedRoute = ({
  requireAdmin = false,
  children
}: ProtectedRouteProps) => {
  const { session, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center salon-gradient">
        <div className="card px-8 py-6 text-salon-plum font-medium">
          Checking your session...
        </div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && profile?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

