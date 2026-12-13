import { siteConfig } from "@/config/site"

const siteHostname = new URL(siteConfig.url).hostname

export function SiteFooter() {
  return (
    <div className="relative mx-auto w-full text-sm md:px-6">
      <footer className="block py-4">
        <div className="mx-auto">
          <hr className="border-b-1 mb-4 border-gray-200" />
          <div className="flex flex-wrap items-center justify-center md:justify-between">
            <div className="w-full px-4 md:w-auto">
              <div className="mb-2 text-center md:mb-0 md:text-left">
                <span className="text-blueGray-500 py-1 text-center text-sm font-semibold md:text-left">
                  © {new Date().getFullYear()} {siteHostname} All Rights Reserved.
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
