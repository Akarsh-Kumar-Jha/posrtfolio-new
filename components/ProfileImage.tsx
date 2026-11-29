"use client";
import { profile } from "@/lib/site-profile";
import React from "react";
import { motion } from "framer-motion";
import TechShow from "./TechShow";
import {
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
} from "react-icons/si";
import { IoIosSend } from "react-icons/io";
import { PiReadCvLogo } from "react-icons/pi";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { CiTwitter } from "react-icons/ci";
import { MdOutlineMail } from "react-icons/md";
import { Button } from "./ui/button";
import Link from "next/link";

function ProfileImage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 1, ease: "easeInOut" }}
      className="w-full flex flex-col justify-center items-center md:items-start gap-y-3.5 md:gap-y-4 desktop:gap-y-6"
    >
      <div className="size-24 sm:size-28 md:size-32 desktop:size-44 wide-desktop:size-56 rounded-full object-cover border-2 desktop:border-3 border-border md:mr-auto md:ml-0 shadow-sm">
        <img
          className="w-full h-full object-cover rounded-full"
          src={profile.image}
          alt="Portrait of Akarsh Jha"
        />
      </div>

      <div className="w-full flex flex-col justify-center items-center md:items-start gap-y-2 desktop:gap-y-3 mt-1">
        <div className="text-xl sm:text-2xl md:text-3xl desktop:text-[clamp(1.875rem,2vw,2.25rem)] text-foreground font-bold text-center md:text-left md:mr-auto font-sans leading-tight">
          <h1 className="text-balance max-sm:text-2xl max-sm:leading-snug wide-desktop:text-[clamp(2.375rem,2vw,2.5rem)]">
            Hi, I'm Akarsh Jha<span className="max-sm:hidden"> —{" "}</span>
            <span className="text-foreground/60 max-sm:block max-sm:mt-1 max-sm:text-[1.0625rem] max-sm:leading-relaxed">
              A Full Stack web developer.
            </span>
          </h1>
        </div>

        <div className="text-center md:text-left mt-1 desktop:mt-2 tracking-normal leading-relaxed selection:text-foreground">
          <p className="text-sm sm:text-base md:text-base desktop:text-[clamp(1.125rem,1.15vw,1.25rem)] wide-desktop:text-[1.375rem] text-foreground/75 font-normal max-sm:text-base max-sm:leading-relaxed max-sm:flex max-sm:flex-wrap max-sm:items-center max-sm:justify-center max-sm:gap-1.5">
            <span className="max-sm:basis-full">I develop interactive web apps with{" "}</span>
            <span className="inline-flex align-middle">
              <TechShow
                icon={SiTypescript}
                iconColor="#007acc"
                name="TypeScript"
                link="https://www.typescriptlang.org/"
              />
            </span>
            <span className="max-sm:hidden">,{" "}</span>
            <span className="inline-flex align-middle">
              <TechShow
                icon={SiReact}
                iconColor="#007acc"
                name="React"
                link="https://react.dev/"
              />
            </span>{" "}
            <span className="max-sm:hidden">,{" "}</span>
            <span className="inline-flex align-middle">
              <TechShow
                icon={SiNextdotjs}
                iconColor="#EEEEEE"
                name="Next.js"
                link="https://nextjs.org/"
              />
            </span>{" "}
            <span className="inline-flex align-middle">
              <TechShow
                icon={SiMongodb}
                iconColor="#13aa52"
                name="MongoDB"
                link="https://www.mongodb.com/docs/"
              />
            </span>{" "}
            <span className="max-sm:hidden">,{" "}</span>
            <span className="inline-flex align-middle">
              <TechShow
                icon={SiPostgresql}
                iconColor="#007acc"
                name="PostgreSQL"
                link="https://www.postgresql.org/docs/"
              />
            </span>{" "}
            <span className="max-sm:basis-full max-sm:mt-1">focusing on clean and intuitive interfaces.</span>
          </p>
        </div>
      </div>

      <div className="w-full md:mr-auto mt-2 sm:mt-3 desktop:mt-5 flex flex-wrap justify-center md:justify-start items-center gap-3 max-sm:gap-2 desktop:gap-4">
        <Button 
          onClick={() => window.open('https://drive.google.com/file/d/1kH9rMNOrtXTIoBkWWBmSU4ELEZjYCUZh/view?usp=sharing', "_blank")} 
          className="bg-primary border-2 border-border hover:bg-accent text-black font-semibold text-xs sm:text-sm desktop:text-base px-4 max-sm:px-2.5 max-sm:min-h-11 py-2 sm:py-2.5 desktop:px-6 desktop:py-3.5 wide-desktop:h-11 rounded-xl desktop:rounded-2xl cursor-pointer flex items-center gap-2"
        >
          <PiReadCvLogo className="text-sm sm:text-base desktop:text-lg" /> Resume/CV
        </Button>
        <Link href={'/contact'} className="inline-block">
          <Button className="bg-secondary border-2 border-border hover:bg-accent text-black font-semibold text-xs sm:text-sm desktop:text-base px-4 max-sm:px-2.5 max-sm:min-h-11 py-2 sm:py-2.5 desktop:px-6 desktop:py-3.5 wide-desktop:h-11 rounded-xl desktop:rounded-2xl cursor-pointer flex items-center gap-2">
            <IoIosSend className="text-sm sm:text-base desktop:text-lg" /> Get In Touch
          </Button>
        </Link>
      </div>

      <div className="mt-2.5 sm:mt-3 desktop:mt-4 w-full md:mr-auto flex flex-wrap justify-center md:justify-start items-center gap-2 sm:gap-2.5 desktop:gap-3.5">
        {[
          {
            name: "Github",
            link: profile.profiles.GitHub,
            icon: FaGithub,
          },
          {
            name: "Linkedin",
            link: profile.profiles.LinkedIn,
            icon: FaLinkedin,
          },
          {
            name: "Instagram",
            link: "https://www.instagram.com/akarsh_jha.83/",
            icon: FaInstagram,
          },
          {
            name: "X",
            link: profile.profiles.X,
            icon: CiTwitter,
          },
          {
            name: "Email",
            link: "https://mail.google.com/mail/?view=cm&fs=1&to=akarshdbg@gmail.com",
            icon: MdOutlineMail,
          },
        ].map((item, index) => {
          return (
            <div key={index}>
              <Button
                aria-label={item.name}
                onClick={() => window.open(item.link, "_blank")}
                className="bg-card cursor-pointer group relative hover:bg-accent text-foreground border-2 border-border p-2 max-sm:size-11 max-sm:p-0 sm:p-2.5 desktop:p-3.5 wide-desktop:h-11 wide-desktop:min-w-11 rounded-xl desktop:rounded-2xl"
              >
                <item.icon className="text-sm sm:text-base desktop:text-xl" />
                <span className="hidden md:block absolute group-hover:scale-100 scale-0 -top-full -translate-y-2 left-1/2 -translate-x-1/2 bg-card p-1.5 desktop:p-2 rounded-lg desktop:rounded-xl text-xs desktop:text-sm text-foreground transition-all shadow-md">
                  {item.name}
                </span>
              </Button>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default ProfileImage;
