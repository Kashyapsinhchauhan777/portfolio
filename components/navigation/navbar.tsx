import Container from "@/components/layout/container";
import Button from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full">
      <Container>
        <div className="mt-6 flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
          <h1 className="font-heading text-xl font-bold">
            Kashyap
          </h1>

          <nav className="hidden gap-8 md:flex">
            <a href="#">About</a>
            <a href="#">Projects</a>
            <a href="#">Services</a>
            <a href="#">Contact</a>
          </nav>

          <Button>Hire Me</Button>
        </div>
      </Container>
    </header>
  );
}