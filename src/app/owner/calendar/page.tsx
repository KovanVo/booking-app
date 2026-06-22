"use client";

import LoadingScreen from "@/components/LoadingScreen";
import Calendar from "@/components/owner/Calendar";
import { db } from "@/lib/firebase";
import { getUserRole } from "@/lib/getUserRole";
import { useUser } from "@clerk/nextjs";
import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function CalendarPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  const [bookings, setBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [business, setBusiness] = useState<any>(null);

  const [authorized, setAuthorized] = useState(false);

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
        }
      }
    };

    init();
  }, [isLoaded, user?.id]);

  if (!isLoaded) return <LoadingScreen />;



  return (
    <div className="">
      <Calendar bookings={bookings}/>
    </div>
  );
}
