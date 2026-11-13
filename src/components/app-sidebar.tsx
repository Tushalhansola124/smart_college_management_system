"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,

  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
<<<<<<< HEAD
import { BookA, BookCheck, BookOpen, BuildingComplex, CalendarDays, ClipboardCheck, ContactRound, GalleryVerticalEndIcon, GraduationCap, HomeIcon, NotebookDot, UsersIcon } from "lucide-react"
=======
import { BookA, BookCheck, BookOpen, BuildingComplex, CalendarDays, ContactRound, GalleryVerticalEndIcon, GraduationCap, HomeIcon, NotebookDot, UsersIcon } from "lucide-react"
>>>>>>> f41bbaed765fbaea741dcff8267b18f00f963256

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
   teams: [
    {
      name: "Acme Inc",
      logo: (
        <GalleryVerticalEndIcon/>
        
      ),
      plan: "Enterprise",
    },
  ],
 
 navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <HomeIcon className="h-5 w-5" />,
    },
    {
      title: "Users",
      url: "/user",
      icon: <UsersIcon className="h-5 w-5" />,
    },
     {
  title: "Student",
  url: "/student",
  icon: <BookOpen  className="h-5 w-5" />,
},
{
      title: "Assignment",
      url: "/assignment",
      icon: <BookA  className="h-5 w-5" />,
    },
      {
      title: "Department",
      url: "/department",
      icon: <BuildingComplex className="h-5 w-5" />,
    },
    {
      title: "Courses",
      url: "/course",
      icon: <NotebookDot className="h-5 w-5" />,
    },
    {
  title: "Academic Years",
  url: "/academic-year",
  icon: <CalendarDays className="h-5 w-5" />,
},
 {
      title: "Subject",
      url: "/subject",
      icon: <BookA className="h-5 w-5" />,
    },
 {
      title: "Semesters",
      url: "/semester",
      icon: <GraduationCap className="h-5 w-5" />,
    },
     {
      title: "Course Sections",
      url: "/course-sections",
      icon: <BookCheck  className="h-5 w-5" />,
    },
    {
  title: "Faculty",
  url: "/faculty",
  icon: <ContactRound className="h-5 w-5" />,
},
    {
  title: "Class Section",
  url: "/class-section",
  icon: <GraduationCap className="h-5 w-5" />,
<<<<<<< HEAD
},
{
  title: "Attendance",
  url: "/attendance",
  icon: <ClipboardCheck className="h-5 w-5" />,
=======
>>>>>>> f41bbaed765fbaea741dcff8267b18f00f963256
}
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar className="bg-[#FAFAFA] border-r border-[#E5E7EB]" collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
       
      </SidebarContent>
      {/* <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter> */}
      <SidebarRail />
    </Sidebar>
  )
}
