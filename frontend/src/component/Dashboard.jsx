import React from "react";
import { useAuth } from "../hooks/useAuth";
import UserDashboard from "./UserDashboard";
import AdminDashboard from "./AdminDashboard";

const Dashboard = function Dashboard() {
  const { state } = useAuth();

  return <>{state.role === "admin" ? <AdminDashboard /> : <UserDashboard />}</>;
};

export default Dashboard;
