"use client";

import { useEffect, useState } from "react";
import { useClerk, useUser } from "@clerk/nextjs";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { useRouter } from "next/navigation";
import LoadingScreen from "@/components/LoadingScreen";
import { getUserRole } from "@/lib/getUserRole";
import ServicesList from "@/components/owner/ServicesList";
import BookingCard from "@/components/owner/BookingCard";
import AddServiceForm from "@/components/owner/AddServiceForm";
import { Button } from "@/components/ui/button";

export default function OwnerDashboard() {
  const { user, isLoaded } = useUser();
  const [signedOut, setSignedOut] = useState(false);
  const { signOut } = useClerk();

  const router = useRouter();

  const [services, setServices] = useState<any[]>([]);
  const [business, setBusiness] = useState<any>(null);

  const [bookings, setBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  const [authorized, setAuthorized] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);

  const handleSignOut = () => {
    setSignedOut(true);

    setTimeout(() => {
      signOut({ redirectUrl: "/" });
    }, 10);
  };
  // 🔥 Fetch business + services
  useEffect(() => {
    if (!isLoaded || !user) return;

    const init = async () => {
      const { role } = await getUserRole(user.id);

      if (role !== "owner") {
        router.replace("/marketplace");
        return;
      }

      setAuthorized(true);

      // 🔥 ONLY fetch if authorized
      const businessQuery = query(
        collection(db, "businesses"),
        where("ownerId", "==", user.id),
      );

      const businessSnap = await getDocs(businessQuery);

      if (!businessSnap.empty) {
        const businessData = {
          id: businessSnap.docs[0].id,
          ...businessSnap.docs[0].data(),
        };

        setBusiness(businessData);

        const serviceQuery = query(
          collection(db, "services"),
          where("businessId", "==", businessData.id),
        );

        const serviceSnap = await getDocs(serviceQuery);

        setServices(
          serviceSnap.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })),
        );

        try {
          setLoadingBookings(true);
          const bookingQuery = query(
            collection(db, "bookings"),
            where("businessId", "==", businessData.id),
            orderBy("startAt", "desc"),
          );

          const bookingSnap = await getDocs(bookingQuery);
          setBookings(
            bookingSnap.docs.map((doc) => ({
              id: doc.id,
              ...doc.data(),
            })),
          );
        } catch (error) {
          console.log(error);
        } finally {
          setLoadingBookings(false);
          setCheckingAccess(false);
        }
      }
    };

    init();
  }, [isLoaded, user?.id]);

  // ➕ Add new service

  if (!isLoaded || checkingAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingScreen />
      </div>
    );
  }
  if (!authorized) {
    return null; // redirect already happening
  }

  const handleServiceCreated = (service: any) => {
    setServices((prev) => [...prev, service]);
  };

  return (
    <div>
      <section className="p-20 flex flex-col gap-10 select-none">
        {/* Business */}
        {business && (
          <div className="mb-6 flex justify-between">
            <div>
              <h2 className="text-4xl font-semibold">{business.name}</h2>
              <p className="text-gray-600">{business.description}</p>
            </div>
            <div>
              <Button
                onClick={handleSignOut}
                className="text-3xs flex items-center gap-2 transition-all duration-300 primary-btn"
              >
                {signedOut ? "Signed out" : "Sign out"}

                <span
                  className={`transition-all duration-300 ${
                    signedOut ? "opacity-100 scale-100" : "opacity-0 scale-50"
                  }`}
                >
                  ✓
                </span>
              </Button>
            </div>
          </div>
        )}

        <div className="flex justify-between gap-20">
          {/* Services */}
          <div className="mb-6 w-full">
            <h2 className="text-xl font-semibold mb-2">Services</h2>

            {services.length === 0 ? (
              <p>No services yet.</p>
            ) : (
              <ul className="space-y-2 ">
                <ServicesList services={services} />
              </ul>
            )}
          </div>

          {/* Add Service */}
          <AddServiceForm
            business={business}
            ownerId={user?.id || ""} //Fix this part
            onServiceCreated={handleServiceCreated}
          />
        </div>

        {/* Bookings */}
        <div className="my-10">
          <h2 className="text-xl font-semibold mb-2">Bookings</h2>
          {loadingBookings ? (
            <p>Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <p>No bookings yet.</p>
          ) : (
            <ul className="grid grid-cols-4 gap-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  onClick={() => router.push("/owner/calendar")}
                >
                  <BookingCard key={booking.id} booking={booking} />
                </div>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
