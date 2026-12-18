const WHATSAPP_NUMBER = "8042755758";
const WHATSAPP_MESSAGE = "Hello Keshavdas & Sons, I would like to know more about your products and services.";

function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Keshavdas & Sons on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.29.6 4.52 1.75 6.49L3 29l6.68-1.75A13 13 0 0 0 16.04 29C23.21 29 29.05 23.17 29.05 16S23.21 3 16.04 3Zm0 23.63c-2.02 0-4-.55-5.72-1.59l-.41-.24-3.96 1.04 1.06-3.86-.27-.43A10.56 10.56 0 0 1 5.45 16c0-5.84 4.75-10.59 10.59-10.59S26.63 10.16 26.63 16s-4.75 10.63-10.59 10.63Zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.15-.15.32-.37.48-.55.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.64s1.13 3.06 1.29 3.27c.16.21 2.23 3.4 5.4 4.77.75.32 1.33.52 1.78.66.75.24 1.43.21 1.97.13.6-.09 1.88-.77 2.14-1.51.26-.74.26-1.37.19-1.51-.08-.13-.29-.21-.61-.37Z" />
      </svg>
    </a>
  );
}

export default WhatsAppButton;
