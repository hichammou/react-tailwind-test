import ExpandButton from "../components/ExpandButton";
import SimpleCard from "../components/SimpleCard";

function FirstPage() {
  return (
    <>
      <section />
      <section />
      <section />
      <section className="px-5 py-2 space-y-4">
        <div className="flex justify-between items-center">
          <h4 className="font-medium">
            lorem ipsum <span className="text-gray-400">8</span>
          </h4>
          <a href="#shipping-details">
            <ExpandButton />
          </a>
        </div>
        <div className="space-y-2">
          <SimpleCard />
          <SimpleCard />
        </div>
      </section>
    </>
  );
}

export default FirstPage;
