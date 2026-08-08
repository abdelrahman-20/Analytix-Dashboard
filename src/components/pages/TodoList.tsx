import { useState } from "react";
import { Calendar } from "../ui/calendar";
import { Card } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar1Icon } from "lucide-react";
import { format } from "date-fns";

const items = [
  {
    id: "item-1",
    label: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.",
  },
  {
    id: "item-2",
    label: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.",
  },
  {
    id: "item-3",
    label: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.",
  },
  {
    id: "item-4",
    label: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.",
  },
  {
    id: "item-5",
    label: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.",
  },
  {
    id: "item-6",
    label: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.",
  },
];

const TodoList = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <h2 className="text-lg font-semibold text-center">Your To-Do List</h2>

      {/* CALENDER */}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button variant="secondary" className="min-w-[70%] mx-auto">
              <Calendar1Icon />
              {date ? format(date, "PPP") : <span>Pick A Date</span>}
            </Button>
          }
        />
        <PopoverContent align="center">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
            className="rounded-lg border w-full mx-auto"
          />
        </PopoverContent>
      </Popover>

      <ScrollArea className="max-h-100 overflow-y-auto border-2">
        {items.map((item) => (
          <Card key={item.id} className="rounded-[5px] flex items-center m-2">
            <div className="flex items-center gap-5 p-2">
              <Checkbox
                id={item.id}
                name="terms-checkbox-basic"
                className="border-primary shadow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
              />
              <label htmlFor={item.id}>{item.label}</label>
            </div>
          </Card>
        ))}

        <ScrollBar orientation="vertical" />
      </ScrollArea>
    </div>
  );
};

export default TodoList;
