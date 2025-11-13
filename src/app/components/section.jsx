"use client";
import React, { useState } from "react";
import Image from "next/image";
import drawers from "../../images/drawers.jpg";
import michelle from "../../images/michelle.jpg";
import share from "../../images/share.svg";
import shareIc from "../../images/share.png";

import facebook from "../../images/facebook.svg";
import pinterest from "../../images/pinterest.svg";
import twitter from "../../images/twitter.svg";

const Section = (props) => {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-[#ecf2f8ff] text-[#48556aff] flex justify-center items-center min-h-screen px-10 py-16">
      <div className="md:flex flex-row justify-center max-w-4xl">
        <Image
          src={drawers}
          alt=""
          className="rounded-t-xl md:max-w-sm md:rounded-l-xl md:rounded-t-none"
        />
        <div className="bg-white text-xl rounded-b-xl md:rounded-b-none md:rounded-br-xl md:rounded-tr-xl">
          <h2 className="font-semibold mx-16 text-2xl text- py-6 md:text-md">
            Shift the overall look and feel by adding these wonderful touches to
            furniture in your home
          </h2>
          <p className="mb-7 mx-16 font-normal text-[#6d7f97ff] text-b md:text-sm">
            Even better in a room and felt like something was missing? Perhaps
            it felt slightly bare and uninviting. I've got some simple tips to
            help you make any room feel complete.
          </p>
          {show ? (
            <div
              onClick={() => setShow(false)}
              className="bg-[#48556aff] rounded-b-xl py-7 flex justify-between px-16 items-center text-[#9eafc2ff]"
            >
              <p>S H A R E</p>
              <div className="flex gap-5">
                <Image src={facebook} alt="" className="h-6 w-6" />
                <Image src={twitter} alt="" className="h-6 w-6" />
                <Image src={pinterest} alt="" className="h-6 w-6" />
              </div>
              <Image
                src={shareIc}
                alt=""
                className="bg-[#6d7f97ff] p-2 rounded-full h-10 w-10"
              />
            </div>
          ) : (
            <div className="flex justify-between relative rounded-br-xl px-16">
              <div className="flex items-center w-fit gap-4 pb-10">
                <Image src={michelle} alt="" className="w-15 rounded-full" />
                <div className="flex flex-col">
                  <h3 className="font-semibold text-md md:text-sm">
                    Michelle Appleton
                  </h3>
                  <h4 className="text-sm md:text-xs text-[#9eafc2ff] font-light my-1">
                    28 June 2020
                  </h4>
                </div>
              </div>

              <div
                className={`absolute ${
                  open ? "block" : "hidden"
                } -top-11 right-0 bg-[#48556a] text-white rounded-xl py-3 px-6 flex items-center gap-4 shadow-lg`}
              >
                <span className="uppercase tracking-[0.3em] text-gray-400 text-xs">
                  Share
                </span>
                <Image src={facebook} alt="" className="h-5 w-5" />
                <Image src={twitter} alt="" className="h-5 w-5" />
                <Image src={pinterest} alt="" className="h-5 w-5" />
                <div className="absolute -bottom-1 right-18 w-3 h-3 bg-[#48556a] rotate-45"></div>
              </div>

              <Image
                src={share}
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                alt=""
                onClick={() => setShow(true)}
                className="bg-[#ecf2f8ff] mt-2 md:mt-3 text-white p-3 md:p-2 max- md:h-8 md:w-8 h-12 w-12 rounded-full"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Section;

/* 

<div className="absolute -top-14 right-0 bg-[#48556a] text-white rounded-xl py-3 px-6 flex items-center gap-4 shadow-lg">
            <span className="uppercase tracking-[0.3em] text-gray-400 text-xs">
              Share
            </span>
            <Image src={facebook} alt="" className="h-6 w-6" />
            <Image src={twitter} alt="" className="h-6 w-6" />
            <Image src={pinterest} alt="" className="h-6 w-6" />

           
            <div className="absolute -bottom-2 right-8 w-3 h-3 bg-[#48556a] rotate-45"></div>
            </div>
           */
