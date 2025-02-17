import Image from "next/image";
import { Text } from "@radix-ui/themes";

export default function Contact() {
  return (
    <section id="contact" className="container mx-auto py-20">
      <div className="my-20">
        <span className="text-4xl font-medium">Contact</span>
        <span className="text-gray-600 text-4xl"> - Let&apos;s talk</span>
      </div>
      <div className="flex flex-col md:flex-row justify-between max-w-4xl">
        <div className="-">
          <table className="w-full max-w-2xl px-4">
            <tbody>
              <tr className="align-top">
                <td className="pb-8 pr-8">
                  <Text weight="medium" color="gray">
                    EMAIL:
                  </Text>
                </td>
                <td className="pb-16">
                  <Text size="5">hi@simonbarak.de</Text>
                </td>
              </tr>
              <tr className="align-top">
                <td className="pb-8 pr-8">
                  <span className="font-semibold text-gray-500">
                    <Text weight="medium" color="gray">
                      ADDRESS:
                    </Text>
                  </span>
                </td>
                <td className="pb-16">
                  <p>
                    <Text size="5">Strallauer Allee 17b</Text>
                  </p>
                  <p>
                    <Text size="5">Berlin, Germany</Text>
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="flex flex-wrap items-baseline">
            <a
              className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-700 hover:bg-gray-900 items-center rounded-lg py-2 px-4 ml-2 mb-2"
              href="https://www.linkedin.com/in/simon-barak/"
            >
              <Image
                alt="LinkedIn Icon"
                loading="lazy"
                width="24"
                height="24"
                decoding="async"
                data-nimg="1"
                className="w-6 h-6 rounded-full mr-2"
                style={{ color: "transparent" }}
                src="/ico/icon-linkedin.svg"
              />
              <div>
                <div className="leading-none">LinkedIn</div>
              </div>
            </a>
            <a
              className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-700 hover:bg-gray-900 items-center rounded-lg py-2 px-4 ml-2 mb-2"
              href="https://github.com/simonbarak"
            >
              <Image
                alt="GitHub Icon"
                loading="lazy"
                width="24"
                height="24"
                decoding="async"
                data-nimg="1"
                className="w-6 h-6 rounded-full mr-2"
                style={{ color: "transparent" }}
                src="/ico/icon-github.svg"
              />
              <div>
                <div className="leading-none">GitHub</div>
              </div>
            </a>
            {/* <a
              className="flex cursor-pointer border-2 border-gray-700 hover:border-blue-700 hover:bg-gray-900 items-center rounded-lg py-2 px-4 ml-2 mb-2"
              href="mailto:hi@simon-barak.link"
            >
              <Image
                alt="Email Icon"
                loading="lazy"
                width="24"
                height="24"
                decoding="async"
                data-nimg="1"
                className="w-6 h-6 rounded-full mr-2"
                style={{ color: "transparent" }}
                src="/ico/icon-mail.svg"
              />
              <div>
                <div className="leading-none">hi@simon-barak.link</div>
              </div>
            </a> */}
          </div>
        </div>
        {/* <div>
          <Image
            className="w-full h-full object-cover rounded-lg"
            src="/images/contact.jpg"
            alt="Contact"
            width={500}
            height={500}
          />
        </div> */}
      </div>
    </section>
  );
}
