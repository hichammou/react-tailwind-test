import ShippingCard from "./components/ShippingCard";
import type { ShippingCardData } from "./types/shipping";
import FirstPage from "./pages/FirstPage";
import DetailsPage from "./pages/DetailsPage";

const shippingData: ShippingCardData[] = [
  {
    id: "25JA3404",
    type: "CIF",

    company: "Copag",
    shippingType: "Avion",
    departure: {
      location: "AGADIR",
      date: "15 Juin",
    },
    destination: {
      location: "SAINT PETERSBURG",
    },
    stops: 1,
    booking: {
      id: "CSA0383988",
      product: "Tomate cerise",
      containers: {
        count: 3,
        size: "40'",
        type: "Refrigerated",
      },
    },
    vessel: {
      name: "FREDERICH",
      service: "EUROMAR",
    },
    modificationRequests: 3,
  },
  {
    id: "18FB2105",
    type: "FOB",
    company: "Duroc",
    shippingType: "Transit",
    departure: {
      location: "CASABLANCA",
      date: "22 Juin",
    },
    destination: {
      location: "MARSEILLE",
    },
    stops: 2,
    booking: {
      id: "MSC0294756",
      product: "Huile d'olive",
      containers: {
        count: 2,
        size: "20'",
        type: "Standard",
      },
    },
    vessel: {
      name: "ATLANTIC STAR",
      service: "MEDLINK",
    },
    modificationRequests: 1,
  },
  {
    id: "09MR4567",
    type: "EXW",
    company: "Copag",
    shippingType: "Transit",
    departure: {
      location: "TANGIER",
      date: "28 Juin",
    },
    destination: {
      location: "BARCELONA",
    },
    stops: 0,
    booking: {
      id: "CMA0156789",
      product: "Agrumes mixtes",
      containers: {
        count: 5,
        size: "40'",
        type: "Refrigerated",
      },
    },
    vessel: {
      name: "MEDITERRANEAN",
      service: "WESTMED",
    },
    modificationRequests: 0,
  },
];

function App() {
  // no need for memoization (react compailer)
  const shippers = shippingData.reduce((acc, curr) => {
    // try to find if the array has already the current company
    const company = acc.find((c) => c.company === curr.company);

    // if it exists increment its count
    if (company) {
      company.count++;
      return acc;
    }

    // else create new one
    return [...acc, { company: curr.company, count: 1 }];
  }, [] as { company: string; count: number }[]);

  console.log(shippers);

  return (
    <main>
      <div
        id="start"
        className="min-h-screen w-full grid gap-5 lg:grid-cols-2 
    grid-rows-2
     *:size-full"
      >
        <FirstPage />
      </div>
      <div
        className="h-screen w-full grid gap-5 lg:grid-cols-2 
    grid-rows-2
     *:size-full"
      >
        <section className="px-5 py-2 space-y-4">
          <div className="flex gap-5 items-center">
            <h4 className="font-medium">Shipper</h4>
            <div className="flex gap-3">
              {shippers.map((s) => (
                <p className="text-blue-700 font-medium" key={s.company}>
                  {s.company} {s.count}
                </p>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {shippingData.map((d) => (
              <ShippingCard data={d} key={d.id} />
            ))}
          </div>
        </section>
      </div>
      <DetailsPage />
    </main>
  );
}

export default App;
