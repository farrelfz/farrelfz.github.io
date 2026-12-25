import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <section className="container-max flex min-h-[70vh] flex-col items-center justify-center gap-4 pt-28 text-center">
    <h1 className="h-display text-4xl text-foreground sm:text-5xl">Halaman ini tidak ada</h1>
    <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
      Alamat mungkin berubah. Coba cari lewat Ctrl K atau kembali ke beranda.
    </p>
    <Button asChild className="mt-2 rounded-xl">
      <Link to="/">Kembali ke beranda</Link>
    </Button>
  </section>
);

export default NotFound;
