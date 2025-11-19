import { CalendarDateRangeIcon } from "@heroicons/react/16/solid";
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
} from "flowbite-react";
import { ButtonNewEvent } from "./ButtonNewEvent";
import { useAuthStore } from "../../hooks";

export const NavBar = () => {

  const {user, startLogout} = useAuthStore();
 
  return (
    <Navbar 
        rounded
        className="border-b-1 border-b-neutral-200"
    >
      <NavbarBrand>
        <div className="flex gap-2 items-center">
              <h4 className="text-primary-700 font-semibold">CalendarApp</h4>
              <CalendarDateRangeIcon className="size-5"/>
            </div>
      </NavbarBrand>
      <div className="flex gap-4 md:order-2 items-center">
        <ButtonNewEvent/>
        <Dropdown
          arrowIcon={true}
          inline
          label={
            <Avatar rounded alt="User settings" img="https://flowbite.com/docs/images/people/profile-picture-5.jpg" />
          }
          className="p-2 rounded-xl"
        >
          <DropdownHeader>
            <span className="block text-sm">{user.name}</span>
            <span className="block truncate text-sm font-medium">{user.email}</span>
          </DropdownHeader>
          <DropdownDivider />
          <DropdownItem 
            className="rounded-md"
            onClick={startLogout}
          >Sign out</DropdownItem>
        </Dropdown>
      </div>
    </Navbar>
  )
}
