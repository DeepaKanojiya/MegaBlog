import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function Protected({ children, authentication = true }) {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(true);
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    // If authStatus is still null (checking), do nothing yet
    if (authStatus === null || authStatus === undefined) return;

    // If user is not authenticated but the route needs auth, redirect to login
    if (authentication && !authStatus) {
      navigate('/login');
    }

    // If route doesn't require auth but user is authenticated, redirect to home
    else if (!authentication && authStatus) {
      navigate('/');
    }

    // In all other cases, allow rendering
    setLoader(false);
  }, [authStatus, navigate, authentication]);

  // Show loader while authStatus is being determined
  if (authStatus === null || authStatus === undefined || loader) {
    return <h1>Loading...</h1>;
  }

  return <>{children}</>;
}
