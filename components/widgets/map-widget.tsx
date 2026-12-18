import { APP_ADDRESS } from "@/constants/APP";

export const MapWidget = () => {
  return (
    <iframe
      title="Our location"
      src={`https://google.com/maps?q=${encodeURIComponent(APP_ADDRESS)}&output=embed`}
      width="100%"
      height="512"
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
};
