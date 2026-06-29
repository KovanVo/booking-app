"use client";

import LoadingScreen from "@/components/LoadingScreen";
import OwnerSidebar from "@/components/owner/OwnerSidebar";
import { useUser } from "@clerk/nextjs";

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  
  return (
    
    <div className="flex min-h-screen">
      <OwnerSidebar />
      

      <main className="flex-1 ml-20">{children}</main>
    </div>
  );
}
