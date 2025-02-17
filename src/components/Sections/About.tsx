// create react component for about section

export default function About() {
  return (
    <section id="about" className="container mx-auto px-4 py-20">
      <div className="my-20">
        <span className="text-4xl font-medium">About me</span>
        <span className="text-gray-600 text-4xl"></span>
      </div>
      <div className="md:text-2xl">
        <p>
          I&apos;m a software developer and designer, graduated from{" "}
          <a
            href="https://www.vut.cz/en"
            className="text-blue-400 hover:text-blue-600"
          >
            Brno University of Technology
          </a>{" "}
          with a bachelor project{" "}
          <a
            href="https://stimme.studio"
            className="text-blue-400 hover:text-blue-600"
          >
            Stimme.studio
          </a>
          . In the past I have worked as a prototype developer in{" "}
          <a
            href="https://www.linkedin.com/company/future-center-europe"
            className="text-blue-400 hover:text-blue-600"
          >
            Volkswagen Group Future Center Europe
          </a>
          .
          <br />
          Currently I live in Berlin and work as a freelancer.
        </p>
      </div>
    </section>
  );
}
