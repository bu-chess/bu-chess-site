export default function Footer() {
  return (
    // Same width as `pageShell` so the divider lines up with the page content
    <footer className="relative z-10 mx-auto w-[calc(100%-2rem)] max-w-[1920px] border-t border-white/10 px-4 py-6 text-center font-monda text-xs tracking-wide text-[#efe3f0]/50 sm:w-[calc(100%-5rem)] sm:px-6 sm:text-sm lg:px-9">
      © {new Date().getFullYear()} BU CheSS. All rights reserved.
    </footer>
  );
}
