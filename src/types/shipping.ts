export interface ShippingCardData {
  id: string;
  type: string;
  company: string;
  shippingType: string;
  departure: {
    location: string;
    date: string;
  };
  destination: {
    location: string;
  };
  stops: number;
  booking: {
    id: string;
    product: string;
    containers: {
      count: number;
      size: string;
      type: string;
    };
  };
  vessel: {
    name: string;
    service: string;
  };
  modificationRequests: number;
}
