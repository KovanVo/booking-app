import { useState } from "react";
import { Button } from "../ui/button";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";

type Props = {
  business: any;
  ownerId: string;
  onServiceCreated: (service: any) => void;
};

export default function AddServiceForm({
  business,
  ownerId,
  onServiceCreated,
}: Props) {
  const [loading, setLoading] = useState(false);

  const [newService, setNewService] = useState({
    name: "",
    price: "",
    duration: "",
  });

  const handleAddService = async (e: any) => {
    e.preventDefault();
    if (!ownerId || !business) return;

    setLoading(true);

    try {
      const docRef = await addDoc(collection(db, "services"), {
        businessId: business.id,
        ownerId: ownerId,
        name: newService.name,
        price: Number(newService.price),
        duration: Number(newService.duration),
        createdAt: new Date(),
      });

      // update UI instantly
      onServiceCreated((prev: any) => [...prev, { id: docRef.id, ...newService }]);

      setNewService({ name: "", price: "", duration: "" });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleAddService} className="space-y-2 flex flex-col ">
      <h3 className="text-xl font-semibold mb-2">Add Service</h3>

      <input
        type="text"
        placeholder="Service name"
        value={newService.name}
        onChange={(e) => setNewService({ ...newService, name: e.target.value })}
        className="primary-input border-2 transparent-border"
        required
      />

      <input
        type="number"
        placeholder="Price"
        value={newService.price}
        onChange={(e) =>
          setNewService({ ...newService, price: e.target.value })
        }
        className="primary-input border-2 transparent-border"
        required
      />

      <input
        type="number"
        placeholder="Duration (mins)"
        value={newService.duration}
        onChange={(e) =>
          setNewService({ ...newService, duration: e.target.value })
        }
        className="primary-input border-2 transparent-border"
        required
      />

      <Button type="submit" disabled={loading} className="primary-btn">
        {loading ? "Adding..." : "Add Service"}
      </Button>
    </form>
  );
}
