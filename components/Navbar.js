// Navbar.jsx içinde: masaüstü menüdeki Hizmetler öğesini değiştirin
function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const hideDelay = useRef(null);

  const openNow = () => {
    if (hideDelay.current) clearTimeout(hideDelay.current);
    setOpen(true);
  };
  const closeLater = () => {
    // minik gecikme flicker'ı engeller
    hideDelay.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeLater}
      onFocusCapture={openNow}
      onBlurCapture={closeLater}
    >
      {/* Tetikleyici */}
      <button
        type="button"
        className={[
          "text-sm font-medium transition px-1 py-2 rounded",
          open ? "text-[#815be0]" : "text-neutral-800",
          "hover:text-[#815be0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#815be0]/30"
        ].join(" ")}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        Hizmetler
      </button>

      {/* Panel */}
      {open && (
        <div
          role="menu"
          className="absolute left-0 mt-2 w-56 rounded-lg border border-neutral-200 bg-white shadow-lg overflow-hidden"
        >
          <ul className="py-1">
            <li>
              <Link href="/podyum-kiralama" className="block px-4 py-2 hover:bg-neutral-50">Podyum Kiralama</Link>
            </li>
            <li>
              <Link href="/led-ekran-kiralama" className="block px-4 py-2 hover:bg-neutral-50">LED Ekran Kiralama</Link>
            </li>
            <li>
              <Link href="/cadir-kiralama" className="block px-4 py-2 hover:bg-neutral-50">Çadır Kiralama</Link>
            </li>
            <li>
              <Link href="/masa-sandalye-kiralama" className="block px-4 py-2 hover:bg-neutral-50">
                Masa Sandalye Kiralama
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
