import Link from "next/link";
import Image from "next/image";
import { APP } from "@/constants/APP";
import { PATH } from "@/constants/PATH";

export function HeroAboutUs() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2">
      <div className="bg-brand-soft relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lg">
        <Image
          src="/images/banner-3.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <p className="text-muted_ mt-6 text-2xl leading-[40px]">
          At {APP.name}, we believe that aging and receiving daily support should never mean giving
          up independence, comfort, or dignity. Based in the heart of the
          Kitchener-Waterloo-Cambridge (KWC) region, we provide compassionate, individualized home
          care services designed to support seniors and individuals with disabilities right where
          they feel safest: in the comfort of their own homes.
        </p>
        <Link
          href={PATH.contactUs}
          className="bg-brand hover:bg-brand-dark mt-8 inline-flex items-center rounded-full px-8 py-4 font-semibold text-white transition"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
