import { Container, MapPin, Ship } from "lucide-react";
import Card, { CardContent, CardHeader, CardTitle } from "./Card";

import ChevronDown from "../assets/icons/chevron-circle-down.svg";
import Users from "../assets/icons/users.svg";
import Company from "../assets/icons/company.svg";
import Transit from "../assets/icons/transit.svg";
import Logo from "../assets/cma-cgm-logo.svg";

import { ChevronDown as LuChevronDown } from "lucide-react";

import Label from "./Label";
import Button from "./Button";
import type { ShippingCardData } from "../types/shipping";

interface ShippingCardProps {
  data: ShippingCardData;
}

function ShippingCard({ data }: ShippingCardProps) {
  return (
    <Card>
      {/* Card Header */}
      <CardHeader>
        <CardTitle className="font-bold flex items-center gap-3">
          <div className="flex items-center gap-1.5 uppercase text-xs">
            <Ship className="size-4" />
            {data.id}
          </div>
          <p className="text-xs">{data.type}</p>
        </CardTitle>
        <div className="flex items-center gap-3 font-medium">
          <div className="flex text-sm gap-1.5">
            <img src={Company} className="size-6" />
            <span className="text-gray-500">{data.company}</span>
          </div>
          <div className="flex items-center text-sm gap-1.5">
            <img src={Transit} className="size-6" />
            <span className="text-gray-500">{data.shippingType}</span>
          </div>
          <div>
            <img src={Users} className="size-6" />
          </div>
          <div>
            <img src={Logo} className="size-6" />
          </div>
        </div>
      </CardHeader>

      {/* Card Content */}
      <CardContent className="gap-3 *:whitespace-nowrap">
        <div className="grid gap-3.5">
          <div className="flex gap-3">
            <div className="flex items-center gap-1">
              <img src={ChevronDown} alt="chevron down" className="size-5" />
              <span className="uppercase font-semibold text-sm">
                {data.departure.location}
              </span>
              <span className="text-neutral-400 text-sm">
                {data.departure.date}
              </span>
            </div>
          </div>

          {/* Accordion */}
          <div className="text-cyan-500 flex items-center gap-1.5 text-sm">
            <p>Stops {data.stops}</p>
            <LuChevronDown className="size-5" />
          </div>

          <div className="flex gap-3">
            <div className="flex items-center gap-1">
              <MapPin className="size-5 text-orange-400" />
              <span className="uppercase font-semibold text-sm">
                {data.destination.location}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 justify-between">
          <div>
            <Label className="text-xs text-neutral-400 font-normal">
              Booking
            </Label>
            <Label className="text-sm">{data.booking.id}</Label>
          </div>
          <div>
            <Label className="text-sm">{data.booking.product}</Label>
            <div className="flex items-center gap-1.5">
              <Container className="text-neutral-500" />
              <Label className="text-sm">
                {data.booking.containers.count} x {data.booking.containers.size}{" "}
                {data.booking.containers.type}
              </Label>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 justify-between">
          <div>
            <Label className="text-xs text-neutral-400 font-normal">
              Vessel
            </Label>
            <Label className="text-sm">{data.vessel.name}</Label>
          </div>
          <div>
            <Label className="text-xs text-neutral-400 font-normal">
              Service
            </Label>
            <Label className="text-sm">{data.vessel.service}</Label>
          </div>
        </div>

        <div className="flex justify-end items-end">
          <div className="space-y-2">
            <p className="flex gap-1 text-sm">
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent">
                {data.modificationRequests}
              </span>
              <span className="text-neutral-500">modification requests</span>
            </p>
            <Button className="text-sm">Manage</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ShippingCard;
