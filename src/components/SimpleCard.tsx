import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";
import DropdownMenu from "./DropdownMenu";
import Button from "./Button";
import Card, { CardContent, CardTitle } from "./Card";

function SimpleCard() {
  return (
    <Card>
      {/* Card Title */}
      <CardTitle>Lorem ipsum</CardTitle>
      {/* Card Content */}
      <CardContent>
        <div className="space-y-3.5">
          <Label showIcon />
          {/* Accordion */}
          <div className="text-blue-500 font-medium flex items-center gap-1.5 text-xs">
            <p>Lorem ipsum</p>
            <ChevronDown className="size-3" />
          </div>
          <Label showIcon />
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <Label className="text-xs text-neutral-400 font-normal" />
            <Label className="text-sm" />
          </div>
          <div>
            <Label className="text-sm" />
            <Label className="text-sm" />
          </div>
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <Label className="text-xs text-neutral-400 font-normal" />
            <Label className="text-sm" />
          </div>
          <div>
            <Label className="text-xs text-neutral-400 font-normal" />
            <Label className="text-sm" />
          </div>
        </div>
        <div className="flex justify-end items-end">
          <div className="flex gap-2">
            <Button className="w-20" />
            <DropdownMenu />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Label({
  showIcon = false,
  text = "Lorem ipsum",
  className = "",
}) {
  return (
    <div className="flex items-center gap-1.5">
      {showIcon && <span className="size-4 bg-blue-900 rounded-full" />}
      {/* Content */}
      <h4 className={cn("font-medium", className)}>{text}</h4>
    </div>
  );
}

export default SimpleCard;
