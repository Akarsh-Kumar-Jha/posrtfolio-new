"use client";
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
      className="w-full flex flex-col justify-start items-center gap-y-6 md:gap-y-6 lg:gap-y-8"
    >
      <div className="size-28 md:size-36 lg:size-44 xl:size-48 rounded-full object-cover border-2 md:border-3 border-border md:mr-auto md:ml-0 mt-2 md:mt-0 shadow-md">
        <img
          className="w-full h-full object-cover rounded-full"
          src="https://res.cloudinary.com/dlnzbkyit/image/upload/v1765542527/wmremove-transformed_hr1m9s.jpg"
          alt="Akarsh Jha"
        />
      </div>
      <div className="w-full flex flex-col justify-center items-center gap-y-3 md:gap-y-3 lg:gap-y-4 mt-1 md:mt-0">
        <div className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-foreground font-bold text-center md:text-left md:mr-auto font-sans leading-tight">
          <h2>
            Hi, I'm Akarsh Jha —{" "}
            <span className="text-foreground/60">
              A Full Stack web developer.
            </span>
          </h2>
        </div>

        <div className="text-center md:text-left mt-2 md:mt-2 lg:mt-3 tracking-wide leading-relaxed selection:text-foreground">
          <p className="text-lg md:text-xl lg:text-2xl xl:text-[1.55rem] text-foreground/70 font-normal">
            I develop interactive web apps with{" "}
            <span className="inline-flex align-middle">
              <TechShow
                icon={SiTypescript}
                iconColor="#007acc"
                name="TypeScript"
                link="https://www.typescriptlang.org/"
              />
            </span>
            ,{" "}
            <span className="inline-flex align-middle">
              <TechShow
                icon={SiReact}
                iconColor="#007acc"
                name="React"
                link="https://react.dev/"
              />
            </span>{" "}
            ,{" "}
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
            ,{" "}
            <span className="inline-flex align-middle">
              <TechShow
                icon={SiPostgresql}
                iconColor="#007acc"
                name="PostgreSQL"
                link="https://www.postgresql.org/docs/"
              />
            </span>{" "}
             focusing on clean and intuitive interfaces.
          </p>
        </div>
      </div>
      <div className="w-full md:mr-auto md:ml-0 mt-3.5 md:mt-4 lg:mt-6 flex flex-wrap justify-center md:justify-start items-center gap-3.5 md:gap-4 lg:gap-5">
        <Button onClick={() => window.open('https://drive.google.com/file/d/1kH9rMNOrtXTIoBkWWBmSU4ELEZjYCUZh/view?usp=sharing',"_blank")} className="bg-primary border-2 border-border hover:bg-accent text-black font-semibold flex-1 md:flex-none text-sm md:text-base lg:text-lg px-4 md:px-6 lg:px-7 py-2.5 md:py-5 lg:py-6 rounded-xl cursor-pointer">
          <PiReadCvLogo className="text-base md:text-lg lg:text-xl" /> Resume/CV
        </Button>
       <Link href={'/contact'} className="flex-1 md:flex-none">
        <Button className="w-full bg-secondary border-2 border-border hover:bg-accent text-black font-semibold text-sm md:text-base lg:text-lg px-4 md:px-6 lg:px-7 py-2.5 md:py-5 lg:py-6 rounded-xl cursor-pointer">
          <IoIosSend className="text-base md:text-lg lg:text-xl" /> Get In Touch
        </Button>
       </Link>
      </div>

      <div className="mt-4 md:mt-3 lg:mt-4 w-full md:mr-auto md:ml-0 flex flex-wrap justify-center md:justify-start items-center gap-2.5 md:gap-3 lg:gap-3.5">
        {[
          {
            name: "Github",
            link: "https://github.com/Akarsh-Kumar-Jha",
            icon: FaGithub,
          },
          {
            name: "Linkedin",
            link: "https://www.linkedin.com/in/akarsh-kumar-jha-178b19297/",
            icon: FaLinkedin,
          },
          {
            name: "Instagram",
            link: "https://www.instagram.com/akarsh_jha.83/",
            icon: FaInstagram,
          },
          {
            name: "X",
            link: "https://x.com/AkarshJha_",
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
                onClick={() => window.open(item.link, "_blank")}
                className="bg-card cursor-pointer group relative hover:bg-accent text-foreground text-sm border-2 border-border p-2 md:p-3 lg:p-3.5 rounded-xl"
              >
                <item.icon className="text-base md:text-lg lg:text-xl" />
                <span className="hidden md:block absolute group-hover:scale-100 scale-0 -top-full -translate-y-2 left-1/2 -translate-x-1/2 bg-card p-2 rounded-2xl text-xs lg:text-sm text-foreground transition-all">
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
