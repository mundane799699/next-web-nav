"use client"

import Image from "next/image"
import Link from "next/link"

import { HoverEffect } from "@/components/ui/card-hover-effect"
import { navCategories, siteConfig } from "@/config/site"

export function LinkContent() {
  return (
    <div className="w-full pb-96 pt-4">
      <div id="main" className="mx-auto w-full px-4 md:px-6">
        {navCategories.map((category) => (
          <section
            id={category.id}
            data-nav-category={category.id}
            key={category.id}
            className="mb-12 scroll-mt-[99px]"
          >
            <div className="my-4">
              <h1 className="mb-2 text-2xl font-bold text-primary/80 sm:text-3xl">{category.title}</h1>
            </div>
            <HoverEffect items={category.items} />
          </section>
        ))}
        <section id="contact" className="mb-12 scroll-mt-[99px]">
          <div className="my-4">
            <h1 className="mb-2 text-2xl font-bold text-primary/80 sm:text-3xl">联系我</h1>
          </div>
          <div>
            你可以通过
            <Link href={`mailto:${siteConfig.contact.email}`} target="_blank" rel="noreferrer">
              <span className="px-3 underline hover:text-purple-500">Email</span>
            </Link>
            或者
            <span className="px-3 hover:text-purple-500">添加我的微信</span>
            联系我
          </div>
          <div>
            <Image
              src={siteConfig.contact.wechatQr}
              className="float-left md:w-1/4"
              alt={siteConfig.contact.wechatAlt}
              width={318}
              height={318}
              unoptimized
            />
          </div>
        </section>
      </div>
    </div>
  )
}
