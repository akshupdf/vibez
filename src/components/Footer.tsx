import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  ["Rewards", "Account", "Help Center", "Support"],
  ["Reviews", "Returns Policy", "Returns Portal"],
  ["Contact", "Careers", "Flagship Store"],
];

const socials = ["Instagram", "YouTube", "TikTok"];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden  bg-black/40 text-white">
      {/* Background */}
      <Image
        src="/images/footer-car.png"
        alt=""
        fill
        priority
        className="object-cover  "
      />

      <div className="relative z-10">
        {/* Hero Text */}
        <div className="px-6 pt-10 lg:px-10 overflow-x-auto">
          <h2 className="whitespace-nowrap text-[14vw] lg:text-[9rem] font-light uppercase leading-[0.9] tracking-tight">
            A MINDSET FOR PURPOSE
          </h2>
        </div>

        {/* Newsletter */}
        <div className="mt-8 border-y border-white/30">
          <div className="grid lg:grid-cols-[180px_240px_1fr]">
            <div className="border-r border-white/30 px-8 py-6">
              <span className="text-3xl font-bold tracking-widest">VBYZ</span>
            </div>

            <div className="border-r border-white/30 px-6 py-6">
              <p className="text-xs uppercase tracking-[0.15em] text-white/80">
                Sign up to our newsletter
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-white/80">
                For tailored offers
              </p>
            </div>

            <form className="flex flex-col gap-4 px-6 py-6 lg:flex-row lg:items-center">
              <span className="text-xs uppercase tracking-[0.15em] text-white/70">
                I'm interested in:
              </span>

              <div className="flex gap-4 text-xs uppercase">
                <label>
                  <input type="checkbox" className="mr-2" />
                  All
                </label>

                <label>
                  <input type="checkbox" className="mr-2" />
                  Mens
                </label>

                <label>
                  <input type="checkbox" className="mr-2" />
                  Womens
                </label>
              </div>

              <input
                placeholder="Email Address"
                className="flex-1 border border-white/30 bg-white/10 px-4 py-3 text-sm placeholder:text-white/60"
              />

              <button className="uppercase tracking-[0.15em]">Submit →</button>
            </form>
          </div>
        </div>

        {/* Footer Content */}
        <div className="grid gap-10 border-b border-white/30 px-6 py-10 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:px-10">
          {/* Links */}
          <div className="grid grid-cols-3 gap-8">
            {footerLinks.map((group, idx) => (
              <div key={idx}>
                <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-white/50">
                  Links
                </p>

                <div className="space-y-3">
                  {group.map((item) => (
                    <Link
                      key={item}
                      href="#"
                      className="block text-xs uppercase tracking-[0.12em]"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Socials */}
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-white/50">
              Socials
            </p>

            <div className="space-y-3">
              {socials.map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="block text-xs uppercase tracking-[0.12em]"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Store */}
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-white/50">
              The Store
            </p>

            <p className="text-sm leading-7">
              103 Commercial St,
              <br />
              London E1 6BG
            </p>

            <p className="mt-6 text-sm leading-7">
              Mon–Fri: 11–7
              <br />
              Sat: 10–7
              <br />
              Sun: 11–5:30
            </p>
          </div>

          {/* App */}
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.15em]">
              Shop via the app for offers and points
            </p>

            <div className="flex gap-3">
              <div className="rounded bg-white px-3 py-2 text-black">
                App Store
              </div>

              <div className="rounded bg-white px-3 py-2 text-black">
                Google Play
              </div>
            </div>

            <div className="mt-8 text-xs uppercase tracking-[0.15em] text-white/70">
              Country: GB (£/GBP)
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
