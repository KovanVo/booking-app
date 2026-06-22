import { links } from "@/lib/constants";
import { usePathname, useRouter } from "next/navigation";

export default function OwnerSidebar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 border-r border-brand/15 bg-white flex flex-col items-center py-6 gap-6 linear-gradient">
      <div
        className="font-bold cursor-pointer"
        onClick={() => router.push("/owner")}
      >
        KTT
      </div>

      {links.map((link) => {
        const Icon = link.icon;

        return (
          <button
            key={link.url}
            onClick={() => router.push(link.url)}
            className={`p-3 rounded-xl transition ${
              pathname === link.url
                ? "bg-brand text-white"
                : "hover:bg-gray-100 transition duration-300"
            }`}
          >
            <Icon size={22} />
          </button>
        );
      })}

      {/* Create sign out button here */}
      <div className="mt-auto">Sign Out button</div>
    </aside>
  );
}
