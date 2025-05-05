"use client";

import { AuthContext } from "@/contexts/Auth.context";
import React, { useContext } from "react";

export default function DashboardPage() {
  const { state } = useContext(AuthContext);
  console.log('accessToken', state?.accessToken)
  console.log('user', state?.user)
  return <div>AdminPage</div>;
}
