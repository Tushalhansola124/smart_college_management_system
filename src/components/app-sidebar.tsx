
// "use client";

// import * as React from "react";

// import { NavMain } from "@/components/nav-main";
// import { TeamSwitcher } from "@/components/team-switcher";

// import {
//   Sidebar,
//   SidebarContent,
//   SidebarHeader,
//   SidebarRail,
// } from "@/components/ui/sidebar";

// import {
//   BookA,
//   BookCheck,
//   BookOpen,
//   Building2,
//   CalendarDays,
//   ClipboardCheck,
//   ContactRound,
//   GalleryVerticalEnd,
//   GraduationCap,
//   Home,
//   NotebookDot,
//   Users,
// } from "lucide-react";

// const data = {
//    teams: [
//     {
//       name: "Smart College",
//       logo: <GalleryVerticalEnd className="h-5 w-5" />,
//       plan: "Enterprise",
//     },
//   ],


//   navMain: [
//     {
//       title: "Dashboard",
//       url: "/dashboard",
//       icon: <Home className="h-5 w-5" />,
//     },
//     {
//       title: "Users",
//       url: "/user",
//       icon: <Users className="h-5 w-5" />,
//     },
//     {
//       title: "Student",
//       url: "/student",
//       icon: <BookOpen className="h-5 w-5" />,
//     },
//     {
//       title: "Assignment",
//       url: "/assignment",
//       icon: <BookA className="h-5 w-5" />,
//     },
//     {
//       title: "Department",
//       url: "/department",
//       icon: <Building2 className="h-5 w-5" />,
//     },
//     {
//       title: "Courses",
//       url: "/course",
//       icon: <NotebookDot className="h-5 w-5" />,
//     },
//     {
//       title: "Academic Years",
//       url: "/academic-year",
//       icon: <CalendarDays className="h-5 w-5" />,
//     },
//     {
//       title: "Subject",
//       url: "/subject",
//       icon: <BookA className="h-5 w-5" />,
//     },
//     {
//       title: "Semesters",
//       url: "/semester",
//       icon: <GraduationCap className="h-5 w-5" />,
//     },
//     {
//       title: "Course Sections",
//       url: "/course-sections",
//       icon: <BookCheck className="h-5 w-5" />,
//     },
//     {
//       title: "Faculty",
//       url: "/faculty",
//       icon: <ContactRound className="h-5 w-5" />,
//     },
//     {
//       title: "Class Section",
//       url: "/class-section",
//       icon: <GraduationCap className="h-5 w-5" />,
//     },
//     {
//       title: "Attendance",
//       url: "/attendance",
//       icon: <ClipboardCheck className="h-5 w-5" />,
//     },
//   ],
// };

// export function AppSidebar({
//   ...props
// }: React.ComponentProps<typeof Sidebar>) {
//   return (
//     <Sidebar
//       className="bg-[#FAFAFA] border-r border-[#E5E7EB]"
//       collapsible="icon"
//       {...props}
//     >
//       <SidebarHeader>
//         <TeamSwitcher teams={data.teams} />
//       </SidebarHeader>

//       <SidebarContent>
//         <NavMain items={data.navMain} />
//       </SidebarContent>

//       <SidebarRail />
//     </Sidebar>
//   );
// }

"use client";

import * as React from "react";
import { useSession } from "next-auth/react";

import { NavMain } from "@/components/nav-main";
import { TeamSwitcher } from "@/components/team-switcher";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import {
  BookA,
  BookCheck,
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardCheck,
  ContactRound,
  GalleryVerticalEnd,
  GraduationCap,
  Home,
  NotebookDot,
  Users,
} from "lucide-react";

type UserRole =
  | "SUPER_ADMIN"
  | "PRINCIPAL"
  | "HOD"
  | "FACULTY"
  | "STUDENT"
  | "ACCOUNTANT";

const data = {
  teams: [
    {
      name: "Smart College",
      logo: <GalleryVerticalEnd className="h-5 w-5" />,
      plan: "Enterprise",
    },
  ],

  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <Home className="h-5 w-5" />,
      roles: [
        "SUPER_ADMIN",
        "PRINCIPAL",
        "HOD",
        "FACULTY",
        "STUDENT",
        "ACCOUNTANT",
      ],
    },
    {
      title: "Users",
      url: "/user",
      icon: <Users className="h-5 w-5" />,
      roles: ["SUPER_ADMIN"],
    },
    {
      title: "Student",
      url: "/student",
      icon: <BookOpen className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL", "HOD"],
    },
    {
      title: "Assignment",
      url: "/assignment",
      icon: <BookA className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL", "HOD", "FACULTY", "STUDENT"],
    },
    {
      title: "Department",
      url: "/department",
      icon: <Building2 className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL", "HOD"],
    },
    {
      title: "Courses",
      url: "/course",
      icon: <NotebookDot className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL", "HOD"],
    },
    {
      title: "Academic Years",
      url: "/academic-year",
      icon: <CalendarDays className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL"],
    },
    {
      title: "Subject",
      url: "/subject",
      icon: <BookA className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL", "HOD", "FACULTY", "STUDENT"],
    },
    {
      title: "Semesters",
      url: "/semester",
      icon: <GraduationCap className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL", "HOD", "FACULTY", "STUDENT"],
    },
    {
      title: "Course Sections",
      url: "/course-sections",
      icon: <BookCheck className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL", "HOD", "FACULTY", "STUDENT"],
    },
    {
      title: "Faculty",
      url: "/faculty",
      icon: <ContactRound className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL", "HOD"],
    },
    {
      title: "Class Section",
      url: "/class-section",
      icon: <GraduationCap className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL", "HOD"],
    },
    {
      title: "Attendance",
      url: "/attendance",
      icon: <ClipboardCheck className="h-5 w-5" />,
      roles: ["SUPER_ADMIN", "PRINCIPAL", "HOD", "FACULTY", "STUDENT"],
    },
  ],
};

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {

  const { data: session, status } = useSession();

  const role = session?.user?.role as UserRole | undefined;

const filteredNav = data.navMain
  .filter((item) => role && item.roles.includes(role))
  .map(({ roles, ...item }) => item);

  return (
    <Sidebar
      className="bg-[#FAFAFA] border-r border-[#E5E7EB]"
      collapsible="icon"
      {...props}
    >
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>

      <SidebarContent>
        {status === "authenticated" && (
          <NavMain items={filteredNav} />
        )}
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
