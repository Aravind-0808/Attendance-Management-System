import React from 'react';
import { Navigate, Route, Outlet } from 'react-router-dom';

function PrivateRoute({ element }) {
   if (sessionStorage.getItem('login') === 'login') {
      return element
    } else {
      return <Navigate to="/" />;
    }
}

export default PrivateRoute;
