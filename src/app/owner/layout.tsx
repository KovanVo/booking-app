"use client";

import OwnerSidebar from "@/components/owner/OwnerSidebar";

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
