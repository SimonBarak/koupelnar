import ContactButtons from "../Groups/ContactButtons";

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 py-20">
      <div className="my-20">
        <p className="text-4xl font-medium mb-8">Contact</p>

        <p className="text-lg max-w-2xl">
          I&apos;m always open to new opportunities and collaborations.
        </p>
        <p className="text-lg max-w-2xl">
          The easiest way to get in touch is by sending me a message on
          LinkedIn.
        </p>
      </div>
      <div className="flex flex-wrap items-baseline">
        <ContactButtons />
      </div>
    </section>
  );
}
