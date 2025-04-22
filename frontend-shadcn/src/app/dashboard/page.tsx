"use client";

import { useAuth } from "@/contexts/Auth.context";
import React from "react";

export default function DashboardPage() {
  const { accessToken, user } = useAuth();
  console.log('accessToken', accessToken)
  console.log('user', user)
  return <div>AdminPage</div>;
}
