type ServicesListProps = {
  services: any[];
};

export default function ServicesList({ services }: ServicesListProps) {
  return (
    <>
      {services.map((service) => (
        <li
          key={service.id}
          className="border p-3 rounded flex justify-between w-full transparent2 bg-white/60! border-white/50!
                    transition-transform duration-200 hover:scale-102"
        >
          <span>{service.name}</span>
          <span>
            ${service.price} • {service.duration} mins
          </span>
        </li>
      ))}
    </>
  );
}
