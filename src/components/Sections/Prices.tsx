export default function Prices() {
  return (
    <section className="container px-4 mx-auto py-20">
      <div className="my-20">
        <span className="text-4xl font-medium">Prices</span>
        <span className="text-gray-600 text-4xl">
          {" "}
          - do you need a freelancer?
        </span>
      </div>
      <table className="w-full max-w-2xl">
        <tbody>
          <tr className="border-b">
            <td className="py-4 text-lg">Estimation & Proposal</td>
            <td className="py-4 text-lg text-right">
              €70<span className="text-gray-600"> /presentation</span>
            </td>
          </tr>
          <tr className="border-b">
            <td className="py-4 text-lg">Consultation</td>
            <td className="py-4 text-lg text-right">
              €40<span className="text-gray-600"> /hour</span>
            </td>
          </tr>
          <tr className="border-b">
            <td className="py-4 text-lg">Design & Prototyping</td>
            <td className="py-4 text-lg text-right">
              €40<span className="text-gray-600"> /hour</span>
            </td>
          </tr>
          <tr className="border-b">
            <td className="py-4 text-lg">Software Development</td>
            <td className="py-4 text-lg text-right">
              €40<span className="text-gray-600"> /hour</span>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
