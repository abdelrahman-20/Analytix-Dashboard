import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const formSchema = z.object({
  username: z
    .string()
    .min(5, "Username must be at least 5 characters.")
    .max(20, "Username must be at most 20 characters."),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .min(10, "Phone must be at least 10 digits.")
    .max(15, "Phone must be at most 15 digits."),
  location: z.string().min(2, "Location is required."),
  role: z.enum(["admin", "user"], "Role must be one of: admin, user."),
});

const EditUser = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "John Doe",
      email: "john.doe@gmail.com",
      phone: "+1 234 567 890",
      location: "Australia, Sydney, AU",
      role: "user",
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    // Do something with the form values.
    console.log(data);
  }

  return (
    <div>
      <Sheet>
        <SheetTrigger render={<Button>Edit Profile</Button>} />
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </SheetDescription>
          </SheetHeader>

          {/* Content */}
          <form onSubmit={() => form.handleSubmit(onSubmit)}></form>

          <SheetFooter>
            <Button type="submit">Save changes</Button>
            <SheetClose render={<Button variant="outline">Close</Button>} />
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default EditUser;
