
// // "use client";

// // import { useEffect, useState } from "react";
// // import { Button } from "@/components/ui/button";
// // import {
// //   LayoutDashboard,
// //   RefreshCw,
// //   Users,
// //   GraduationCap,
// //   UserCog,
// //   Building2,
// //   BookOpen,
// //   CalendarClock,
// //   CalendarRange,
// //   LayoutGrid,
// //   ClipboardCheck,
// //   ClipboardList,
// //   Library,
// // } from "lucide-react";

// // import {
// //   GetSuperAdminDashboardAnalytics,
// //   type ISuperAdminDashboardData,
// // } from "@/components/Dashboard/dashboard.controller";

// // import { OverviewStats } from "@/components/Dashboard/OverviewStats";
// // import { AnalyticsSection } from "@/components/Dashboard/sections/AnalyticsSection";
// // import { MiniStatRow } from "@/components/Dashboard/charts/MiniStatRow";
// // import { DistributionBarChart } from "@/components/Dashboard/charts/DistributionBarChart";
// // import { DistributionPieChart } from "@/components/Dashboard/charts/DistributionPieChart";
// // import { OverviewStatsSkeleton, SectionSkeleton } from "@/components/Dashboard/DashboardSkeleton";

// // export default function SuperAdminDashboardPage() {
// //   const [data, setData] = useState<ISuperAdminDashboardData | null>(null);
// //   const [isLoading, setIsLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);

// //   const fetchDashboard = async () => {
// //     setIsLoading(true);
// //     setError(null);
// //     try {
// //       const res = await GetSuperAdminDashboardAnalytics();
// //       setData(res.data);
// //     } catch (err) {
// //       setError(err instanceof Error ? err.message : "Failed to load dashboard analytics.");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     let ignore = false;
// //     (async () => {
// //       if (ignore) return;
// //       await fetchDashboard();
// //     })();
// //     return () => {
// //       ignore = true;
// //     };
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, []);

// //   return (
// //     <div className="mx-auto w-full max-w-9xl space-y-8 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
// //       <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5">
// //         <div className="flex items-center gap-3">
// //           <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
// //             <LayoutDashboard className="h-5 w-5" strokeWidth={2.25} />
// //           </div>
// //           <div>
// //             <h1 className="text-2xl font-bold tracking-tight text-slate-900">Super Admin Dashboard</h1>
// //             <p className="text-sm text-slate-500">
// //               Institution-wide analytics across students, faculty and academics.
// //             </p>
// //           </div>
// //         </div>

// //         <Button
// //           variant="outline"
// //           className="h-10 gap-2 rounded-full border-slate-200 px-5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
// //           onClick={fetchDashboard}
// //           disabled={isLoading}
// //         >
// //           <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
// //           Refresh
// //         </Button>
// //       </div>

// //       {error ? (
// //         <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
// //           <p className="text-sm font-medium text-rose-700">{error}</p>
// //           <Button variant="outline" className="mt-3 rounded-full" onClick={fetchDashboard}>
// //             Try Again
// //           </Button>
// //         </div>
// //       ) : isLoading || !data ? (
// //         <div className="space-y-8">
// //           <OverviewStatsSkeleton />
// //           <SectionSkeleton />
// //           <SectionSkeleton />
// //         </div>
// //       ) : (
// //         <>
// //           <OverviewStats overview={data.overview} />

// //           <AnalyticsSection
// //             icon={<Users className="h-4.5 w-4.5" />}
// //             title="User Analytics"
// //             description="Role and account status breakdown"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Active", value: data.userAnalytics.activeUsers, className: "text-emerald-600" },
// //                   { label: "Inactive", value: data.userAnalytics.inactiveUsers, className: "text-slate-500" },
// //                   { label: "Suspended", value: data.userAnalytics.suspendedUsers, className: "text-rose-600" },
// //                   { label: "Verified", value: data.userAnalytics.verifiedUsers, className: "text-[#0D9488]" },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
// //                 <DistributionPieChart title="Role Distribution" data={data.userAnalytics.roleDistribution} />
// //                 <DistributionBarChart title="Status Distribution" data={data.userAnalytics.statusDistribution} />
// //               </div>
// //             </div>
// //           </AnalyticsSection>

// //           <AnalyticsSection
// //             icon={<GraduationCap className="h-4.5 w-4.5" />}
// //             title="Student Analytics"
// //             description="Enrollment and academic distribution"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Active", value: data.studentAnalytics.activeStudents, className: "text-emerald-600" },
// //                   { label: "Graduated", value: data.studentAnalytics.graduatedStudents, className: "text-[#0D9488]" },
// //                   { label: "Transferred", value: data.studentAnalytics.transferredStudents, className: "text-amber-600" },
// //                   { label: "Discontinued", value: data.studentAnalytics.discontinuedStudents, className: "text-rose-600" },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
// //                 <DistributionBarChart title="By Department" data={data.studentAnalytics.departmentDistribution} />
// //                 <DistributionBarChart title="By Course" data={data.studentAnalytics.courseDistribution} color="#14B8A6" />
// //                 <DistributionPieChart title="Enrollment Status" data={data.studentAnalytics.enrollmentDistribution} />
// //               </div>
// //             </div>
// //           </AnalyticsSection>

// //           <AnalyticsSection
// //             icon={<UserCog className="h-4.5 w-4.5" />}
// //             title="Faculty Analytics"
// //             description="Employment status and department spread"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Active", value: data.facultyAnalytics.activeFaculty, className: "text-emerald-600" },
// //                   { label: "Inactive", value: data.facultyAnalytics.inactiveFaculty, className: "text-slate-500" },
// //                   { label: "Resigned", value: data.facultyAnalytics.resignedFaculty, className: "text-rose-600" },
// //                   { label: "Total", value: data.facultyAnalytics.totalFaculty, className: "text-[#0D9488]" },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
// //                 <DistributionBarChart title="By Department" data={data.facultyAnalytics.departmentDistribution} />
// //                 <DistributionPieChart title="Employment Status" data={data.facultyAnalytics.employmentDistribution} />
// //               </div>
// //             </div>
// //           </AnalyticsSection>

// //           <AnalyticsSection
// //             icon={<Building2 className="h-4.5 w-4.5" />}
// //             title="Department Analytics"
// //             description="Strength and course allocation per department"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Active", value: data.departmentAnalytics.activeDepartments, className: "text-emerald-600" },
// //                   { label: "Inactive", value: data.departmentAnalytics.inactiveDepartments, className: "text-slate-500" },
// //                   { label: "Total", value: data.departmentAnalytics.totalDepartments, className: "text-[#0D9488]" },
// //                   { label: "Deleted", value: data.departmentAnalytics.deletedDepartments, className: "text-rose-600" },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
// //                 <DistributionBarChart title="Student Strength" data={data.departmentAnalytics.studentStrength} />
// //                 <DistributionBarChart
// //                   title="Faculty Strength"
// //                   data={data.departmentAnalytics.facultyStrength}
// //                   color="#14B8A6"
// //                 />
// //               </div>
// //             </div>
// //           </AnalyticsSection>

// //           <AnalyticsSection
// //             icon={<BookOpen className="h-4.5 w-4.5" />}
// //             title="Course Analytics"
// //             description="Active/inactive split and department spread"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Active", value: data.courseAnalytics.activeCourses, className: "text-emerald-600" },
// //                   { label: "Inactive", value: data.courseAnalytics.inactiveCourses, className: "text-slate-500" },
// //                   { label: "Avg. Duration (yrs)", value: data.courseAnalytics.averageDurationYears },
// //                   { label: "Avg. Semesters", value: data.courseAnalytics.averageTotalSemesters },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
// //                 <DistributionBarChart title="By Department" data={data.courseAnalytics.departmentDistribution} />
// //                 <DistributionPieChart title="Status Distribution" data={data.courseAnalytics.statusDistribution} />
// //               </div>
// //             </div>
// //           </AnalyticsSection>

// //           <AnalyticsSection
// //             icon={<CalendarClock className="h-4.5 w-4.5" />}
// //             title="Semester Analytics"
// //             description="Semester allocation by course and academic year"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Active", value: data.semesterAnalytics.activeSemesters, className: "text-emerald-600" },
// //                   { label: "Inactive", value: data.semesterAnalytics.inactiveSemesters, className: "text-slate-500" },
// //                   { label: "Total", value: data.semesterAnalytics.totalSemesters, className: "text-[#0D9488]" },
// //                   { label: "Deleted", value: data.semesterAnalytics.deletedSemesters, className: "text-rose-600" },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
// //                 <DistributionBarChart title="By Course" data={data.semesterAnalytics.courseDistribution} />
// //                 <DistributionBarChart
// //                   title="By Academic Year"
// //                   data={data.semesterAnalytics.academicYearDistribution}
// //                   color="#14B8A6"
// //                 />
// //               </div>
// //             </div>
// //           </AnalyticsSection>

// //           <AnalyticsSection
// //             icon={<CalendarRange className="h-4.5 w-4.5" />}
// //             title="Academic Year Analytics"
// //             description="Student and section spread across years"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Current", value: data.academicYearAnalytics.currentAcademicYears, className: "text-emerald-600" },
// //                   { label: "Previous", value: data.academicYearAnalytics.previousAcademicYears, className: "text-slate-500" },
// //                   { label: "Total", value: data.academicYearAnalytics.totalAcademicYears, className: "text-[#0D9488]" },
// //                   { label: "Deleted", value: data.academicYearAnalytics.deletedAcademicYears, className: "text-rose-600" },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
// //                 <DistributionBarChart title="Students by Year" data={data.academicYearAnalytics.studentDistribution} />
// //                 <DistributionBarChart
// //                   title="Sections by Year"
// //                   data={data.academicYearAnalytics.sectionDistribution}
// //                   color="#14B8A6"
// //                 />
// //               </div>
// //             </div>
// //           </AnalyticsSection>

// //           <AnalyticsSection
// //             icon={<LayoutGrid className="h-4.5 w-4.5" />}
// //             title="Class Section Analytics"
// //             description="Active sections across departments and courses"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Active", value: data.classSectionAnalytics.activeSections, className: "text-emerald-600" },
// //                   { label: "Inactive", value: data.classSectionAnalytics.inactiveSections, className: "text-slate-500" },
// //                   { label: "Total", value: data.classSectionAnalytics.totalSections, className: "text-[#0D9488]" },
// //                   { label: "Deleted", value: data.classSectionAnalytics.deletedSections, className: "text-rose-600" },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
// //                 <DistributionBarChart title="By Department" data={data.classSectionAnalytics.departmentDistribution} />
// //                 <DistributionBarChart title="By Course" data={data.classSectionAnalytics.courseDistribution} color="#14B8A6" />
// //                 <DistributionPieChart title="Status Distribution" data={data.classSectionAnalytics.statusDistribution} />
// //               </div>
// //             </div>
// //           </AnalyticsSection>

// //           <AnalyticsSection
// //             icon={<ClipboardCheck className="h-4.5 w-4.5" />}
// //             title="Teaching Assignment Analytics"
// //             description="Faculty-subject-section mapping distribution"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Active", value: data.assignmentAnalytics.activeAssignments, className: "text-emerald-600" },
// //                   { label: "Inactive", value: data.assignmentAnalytics.inactiveAssignments, className: "text-slate-500" },
// //                   { label: "Total", value: data.assignmentAnalytics.totalAssignments, className: "text-[#0D9488]" },
// //                   { label: "Deleted", value: data.assignmentAnalytics.deletedAssignments, className: "text-rose-600" },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
// //                 <DistributionBarChart title="By Faculty" data={data.assignmentAnalytics.facultyDistribution} />
// //                 <DistributionBarChart title="By Subject" data={data.assignmentAnalytics.subjectDistribution} color="#14B8A6" />
// //               </div>
// //             </div>
// //           </AnalyticsSection>

// //           <AnalyticsSection
// //             icon={<ClipboardList className="h-4.5 w-4.5" />}
// //             title="Attendance Analytics"
// //             description="Institution-wide attendance health"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Present", value: data.attendanceAnalytics.presentCount, className: "text-emerald-600" },
// //                   { label: "Absent", value: data.attendanceAnalytics.absentCount, className: "text-rose-600" },
// //                   { label: "Late", value: data.attendanceAnalytics.lateCount, className: "text-amber-600" },
// //                   { label: "Half Day", value: data.attendanceAnalytics.halfDayCount, className: "text-[#0D9488]" },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
// //                 <DistributionPieChart title="Status Distribution" data={data.attendanceAnalytics.statusDistribution} />
// //                 <DistributionBarChart title="By Subject" data={data.attendanceAnalytics.subjectDistribution} />
// //                 <DistributionBarChart
// //                   title="By Class Section"
// //                   data={data.attendanceAnalytics.classSectionDistribution}
// //                   color="#14B8A6"
// //                 />
// //               </div>
// //             </div>
// //           </AnalyticsSection>

// //           <AnalyticsSection
// //             icon={<Library className="h-4.5 w-4.5" />}
// //             title="Subject Analytics"
// //             description="Subjects across departments and semesters"
// //           >
// //             <div className="space-y-4">
// //               <MiniStatRow
// //                 stats={[
// //                   { label: "Active", value: data.subjectAnalytics.activeSubjects, className: "text-emerald-600" },
// //                   { label: "Inactive", value: data.subjectAnalytics.inactiveSubjects, className: "text-slate-500" },
// //                   { label: "Total", value: data.subjectAnalytics.totalSubjects, className: "text-[#0D9488]" },
// //                   { label: "Deleted", value: data.subjectAnalytics.deletedSubjects, className: "text-rose-600" },
// //                 ]}
// //               />
// //               <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
// //                 <DistributionBarChart title="By Department" data={data.subjectAnalytics.departmentDistribution} />
// //                 <DistributionBarChart title="By Semester" data={data.subjectAnalytics.semesterDistribution} color="#14B8A6" />
// //                 <DistributionPieChart title="Type Distribution" data={data.subjectAnalytics.typeDistribution} />
// //               </div>
// //             </div>
// //           </AnalyticsSection>
// //         </>
// //       )}
// //     </div>
// //   );
// // }


// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import { Button } from "@/components/ui/button";
// import {
//   Tabs,
//   TabsContent,
//   TabsList,
//   TabsTrigger,
// } from "@/components/ui/tabs";
// import {
//   LayoutDashboard,
//   RefreshCw,
//   Users,
//   GraduationCap,
//   UserCog,
//   Building2,
//   BookOpen,
//   CalendarClock,
//   CalendarRange,
//   LayoutGrid,
//   ClipboardCheck,
//   ClipboardList,
//   Library,
//   LayoutPanelTop,
//   ShieldAlert,
// } from "lucide-react";

// import {
//   GetSuperAdminDashboardAnalytics,
//   type ISuperAdminDashboardData,
// } from "@/components/Dashboard/dashboard.controller";

// import { OverviewStats } from "@/components/Dashboard/OverviewStats";
// import { MiniStatRow } from "@/components/Dashboard/charts/MiniStatRow";
// import { DistributionBarChart } from "@/components/Dashboard/charts/DistributionBarChart";
// import { DistributionPieChart } from "@/components/Dashboard/charts/DistributionPieChart";
// import { OverviewStatsSkeleton, SectionSkeleton } from "@/components/Dashboard/DashboardSkeleton";

// type UserRole =
//   | "SUPER_ADMIN"
//   | "PRINCIPAL"
//   | "HOD"
//   | "FACULTY"
//   | "STUDENT"
//   | "ACCOUNTANT";

// const TABS = [
//   { value: "overview", label: "Overview", icon: LayoutPanelTop },
//   { value: "users", label: "Users", icon: Users },
//   { value: "students", label: "Students", icon: GraduationCap },
//   { value: "faculty", label: "Faculty", icon: UserCog },
//   { value: "departments", label: "Departments", icon: Building2 },
//   { value: "courses", label: "Courses", icon: BookOpen },
//   { value: "semesters", label: "Semesters", icon: CalendarClock },
//   { value: "academicYears", label: "Academic Years", icon: CalendarRange },
//   { value: "classSections", label: "Class Sections", icon: LayoutGrid },
//   { value: "assignments", label: "Assignments", icon: ClipboardCheck },
//   { value: "attendance", label: "Attendance", icon: ClipboardList },
//   { value: "subjects", label: "Subjects", icon: Library },
// ] as const;

// export default function DashboardPage() {
//   const { data: session, status } = useSession();
//   const role = session?.user?.role as UserRole | undefined;

//   // Session not resolved yet — avoid flashing the wrong view.
//   if (status === "loading") {
//     return (
//       <div className="mx-auto w-full max-w-9xl space-y-6 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
//         <OverviewStatsSkeleton />
//         <SectionSkeleton />
//       </div>
//     );
//   }

//   if (role === "SUPER_ADMIN") {
//     return <SuperAdminDashboard />;
//   }

//   // No dedicated analytics API exists yet for other roles — show a clear,
//   // honest placeholder instead of calling an endpoint this role isn't
//   // authorized for.
//   return <RoleDashboardPlaceholder role={role} />;
// }

// function RoleDashboardPlaceholder({ role }: { role?: UserRole }) {
//   return (
//     <div className="mx-auto w-full max-w-9xl space-y-6 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
//       <div className="flex items-center gap-3 border-b border-slate-200 pb-5">
//         <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
//           <LayoutDashboard className="h-5 w-5" strokeWidth={2.25} />
//         </div>
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
//           <p className="text-sm text-slate-500">
//             Welcome{role ? `, ${role.replace("_", " ").toLowerCase()}` : ""}.
//           </p>
//         </div>
//       </div>

//       <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center">
//         <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-100">
//           <ShieldAlert className="h-5 w-5" strokeWidth={2.25} />
//         </div>
//         <p className="text-sm font-semibold text-slate-900">
//           Analytics dashboard not available for this role
//         </p>
//         <p className="max-w-sm text-sm text-slate-500">
//           Institution-wide analytics are currently available to Super Admins only. Use the sidebar to
//           access the modules available to your role.
//         </p>
//       </div>
//     </div>
//   );
// }

// function SuperAdminDashboard() {
//   const [data, setData] = useState<ISuperAdminDashboardData | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const fetchDashboard = async () => {
//     setIsLoading(true);
//     setError(null);
//     try {
//       const res = await GetSuperAdminDashboardAnalytics();
//       setData(res.data);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Failed to load dashboard analytics.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     let ignore = false;
//     (async () => {
//       if (ignore) return;
//       await fetchDashboard();
//     })();
//     return () => {
//       ignore = true;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   return (
//     <div className="mx-auto w-full max-w-9xl space-y-6 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
//       <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5">
//         <div className="flex items-center gap-3">
//           <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
//             <LayoutDashboard className="h-5 w-5" strokeWidth={2.25} />
//           </div>
//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-slate-900">Super Admin Dashboard</h1>
//             <p className="text-sm text-slate-500">
//               Institution-wide analytics across students, faculty and academics.
//             </p>
//           </div>
//         </div>

//         <Button
//           variant="outline"
//           className="h-10 gap-2 rounded-full border-slate-200 px-5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
//           onClick={fetchDashboard}
//           disabled={isLoading}
//         >
//           <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
//           Refresh
//         </Button>
//       </div>

//       {error ? (
//         <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
//           <p className="text-sm font-medium text-rose-700">{error}</p>
//           <Button variant="outline" className="mt-3 rounded-full" onClick={fetchDashboard}>
//             Try Again
//           </Button>
//         </div>
//       ) : isLoading || !data ? (
//         <div className="space-y-8">
//           <OverviewStatsSkeleton />
//           <SectionSkeleton />
//         </div>
//       ) : (
//         <Tabs defaultValue="overview" className="space-y-6">
//           <TabsList className="h-auto w-full flex-wrap justify-start gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm">
//             {TABS.map((tab) => (
//               <TabsTrigger
//                 key={tab.value}
//                 value={tab.value}
//                 className="gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-500 data-[state=active]:bg-[#0D9488] data-[state=active]:text-white data-[state=active]:shadow-sm sm:text-sm"
//               >
//                 <tab.icon className="h-3.5 w-3.5" />
//                 {tab.label}
//               </TabsTrigger>
//             ))}
//           </TabsList>

//           {/* ===================== OVERVIEW ===================== */}
//           <TabsContent value="overview" className="space-y-6">
//             <OverviewStats overview={data.overview} />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               <DistributionBarChart
//                 title="Deleted Records Overview"
//                 data={[
//                   { label: "Users", count: data.overview.totalDeletedUsers },
//                   { label: "Students", count: data.overview.totalDeletedStudents },
//                   { label: "Faculty", count: data.overview.totalDeletedFaculty },
//                   { label: "Departments", count: data.overview.totalDeletedDepartments },
//                   { label: "Courses", count: data.overview.totalDeletedCourses },
//                   { label: "Semesters", count: data.overview.totalDeletedSemesters },
//                   { label: "Academic Years", count: data.overview.totalDeletedAcademicYears },
//                   { label: "Sections", count: data.overview.totalDeletedClassSections },
//                 ]}
//                 color="#F43F5E"
//               />
//               <DistributionPieChart
//                 title="Institution Composition"
//                 data={[
//                   { label: "Students", count: data.overview.totalStudents },
//                   { label: "Faculty", count: data.overview.totalFaculty },
//                   {
//                     label: "Other Users",
//                     count: Math.max(
//                       data.overview.totalUsers - data.overview.totalStudents - data.overview.totalFaculty,
//                       0
//                     ),
//                   },
//                 ]}
//               />
//             </div>
//           </TabsContent>

//           {/* ===================== USERS ===================== */}
//           <TabsContent value="users" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Active", value: data.userAnalytics.activeUsers, className: "text-emerald-600" },
//                 { label: "Inactive", value: data.userAnalytics.inactiveUsers, className: "text-slate-500" },
//                 { label: "Suspended", value: data.userAnalytics.suspendedUsers, className: "text-rose-600" },
//                 { label: "Verified", value: data.userAnalytics.verifiedUsers, className: "text-[#0D9488]" },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               <DistributionPieChart title="Role Distribution" data={data.userAnalytics.roleDistribution} />
//               <DistributionBarChart title="Status Distribution" data={data.userAnalytics.statusDistribution} />
//             </div>
//           </TabsContent>

//           {/* ===================== STUDENTS ===================== */}
//           <TabsContent value="students" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Active", value: data.studentAnalytics.activeStudents, className: "text-emerald-600" },
//                 { label: "Graduated", value: data.studentAnalytics.graduatedStudents, className: "text-[#0D9488]" },
//                 { label: "Transferred", value: data.studentAnalytics.transferredStudents, className: "text-amber-600" },
//                 { label: "Discontinued", value: data.studentAnalytics.discontinuedStudents, className: "text-rose-600" },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
//               <DistributionBarChart title="By Department" data={data.studentAnalytics.departmentDistribution} />
//               <DistributionBarChart title="By Course" data={data.studentAnalytics.courseDistribution} color="#14B8A6" />
//               <DistributionPieChart title="Enrollment Status" data={data.studentAnalytics.enrollmentDistribution} />
//             </div>
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               <DistributionBarChart title="By Semester" data={data.studentAnalytics.semesterDistribution} color="#0F766E" />
//               <DistributionBarChart
//                 title="By Academic Year"
//                 data={data.studentAnalytics.academicYearDistribution}
//                 color="#2DD4BF"
//               />
//             </div>
//           </TabsContent>

//           {/* ===================== FACULTY ===================== */}
//           <TabsContent value="faculty" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Active", value: data.facultyAnalytics.activeFaculty, className: "text-emerald-600" },
//                 { label: "Inactive", value: data.facultyAnalytics.inactiveFaculty, className: "text-slate-500" },
//                 { label: "Resigned", value: data.facultyAnalytics.resignedFaculty, className: "text-rose-600" },
//                 { label: "Total", value: data.facultyAnalytics.totalFaculty, className: "text-[#0D9488]" },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               <DistributionBarChart title="By Department" data={data.facultyAnalytics.departmentDistribution} />
//               <DistributionPieChart title="Employment Status" data={data.facultyAnalytics.employmentDistribution} />
//             </div>
//           </TabsContent>

//           {/* ===================== DEPARTMENTS ===================== */}
//           <TabsContent value="departments" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Active", value: data.departmentAnalytics.activeDepartments, className: "text-emerald-600" },
//                 { label: "Inactive", value: data.departmentAnalytics.inactiveDepartments, className: "text-slate-500" },
//                 { label: "Total", value: data.departmentAnalytics.totalDepartments, className: "text-[#0D9488]" },
//                 { label: "Deleted", value: data.departmentAnalytics.deletedDepartments, className: "text-rose-600" },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               <DistributionBarChart title="Student Strength" data={data.departmentAnalytics.studentStrength} />
//               <DistributionBarChart
//                 title="Faculty Strength"
//                 data={data.departmentAnalytics.facultyStrength}
//                 color="#14B8A6"
//               />
//             </div>
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               <DistributionBarChart
//                 title="Course Distribution"
//                 data={data.departmentAnalytics.courseDistribution}
//                 color="#0F766E"
//               />
//               <DistributionBarChart
//                 title="Section Distribution"
//                 data={data.departmentAnalytics.sectionDistribution}
//                 color="#2DD4BF"
//               />
//             </div>
//           </TabsContent>

//           {/* ===================== COURSES ===================== */}
//           <TabsContent value="courses" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Active", value: data.courseAnalytics.activeCourses, className: "text-emerald-600" },
//                 { label: "Inactive", value: data.courseAnalytics.inactiveCourses, className: "text-slate-500" },
//                 { label: "Avg. Duration (yrs)", value: data.courseAnalytics.averageDurationYears },
//                 { label: "Avg. Semesters", value: data.courseAnalytics.averageTotalSemesters },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               <DistributionBarChart title="By Department" data={data.courseAnalytics.departmentDistribution} />
//               <DistributionPieChart title="Status Distribution" data={data.courseAnalytics.statusDistribution} />
//             </div>
//           </TabsContent>

//           {/* ===================== SEMESTERS ===================== */}
//           <TabsContent value="semesters" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Active", value: data.semesterAnalytics.activeSemesters, className: "text-emerald-600" },
//                 { label: "Inactive", value: data.semesterAnalytics.inactiveSemesters, className: "text-slate-500" },
//                 { label: "Total", value: data.semesterAnalytics.totalSemesters, className: "text-[#0D9488]" },
//                 { label: "Deleted", value: data.semesterAnalytics.deletedSemesters, className: "text-rose-600" },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               <DistributionBarChart title="By Course" data={data.semesterAnalytics.courseDistribution} />
//               <DistributionBarChart
//                 title="By Academic Year"
//                 data={data.semesterAnalytics.academicYearDistribution}
//                 color="#14B8A6"
//               />
//             </div>
//           </TabsContent>

//           {/* ===================== ACADEMIC YEARS ===================== */}
//           <TabsContent value="academicYears" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Current", value: data.academicYearAnalytics.currentAcademicYears, className: "text-emerald-600" },
//                 { label: "Previous", value: data.academicYearAnalytics.previousAcademicYears, className: "text-slate-500" },
//                 { label: "Total", value: data.academicYearAnalytics.totalAcademicYears, className: "text-[#0D9488]" },
//                 { label: "Deleted", value: data.academicYearAnalytics.deletedAcademicYears, className: "text-rose-600" },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               <DistributionBarChart title="Students by Year" data={data.academicYearAnalytics.studentDistribution} />
//               <DistributionBarChart
//                 title="Sections by Year"
//                 data={data.academicYearAnalytics.sectionDistribution}
//                 color="#14B8A6"
//               />
//             </div>
//           </TabsContent>

//           {/* ===================== CLASS SECTIONS ===================== */}
//           <TabsContent value="classSections" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Active", value: data.classSectionAnalytics.activeSections, className: "text-emerald-600" },
//                 { label: "Inactive", value: data.classSectionAnalytics.inactiveSections, className: "text-slate-500" },
//                 { label: "Total", value: data.classSectionAnalytics.totalSections, className: "text-[#0D9488]" },
//                 { label: "Deleted", value: data.classSectionAnalytics.deletedSections, className: "text-rose-600" },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
//               <DistributionBarChart title="By Department" data={data.classSectionAnalytics.departmentDistribution} />
//               <DistributionBarChart
//                 title="By Course"
//                 data={data.classSectionAnalytics.courseDistribution}
//                 color="#14B8A6"
//               />
//               <DistributionPieChart title="Status Distribution" data={data.classSectionAnalytics.statusDistribution} />
//             </div>
//             <DistributionBarChart
//               title="By Academic Year"
//               data={data.classSectionAnalytics.academicYearDistribution}
//               color="#0F766E"
//             />
//           </TabsContent>

//           {/* ===================== ASSIGNMENTS ===================== */}
//           <TabsContent value="assignments" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Active", value: data.assignmentAnalytics.activeAssignments, className: "text-emerald-600" },
//                 { label: "Inactive", value: data.assignmentAnalytics.inactiveAssignments, className: "text-slate-500" },
//                 { label: "Total", value: data.assignmentAnalytics.totalAssignments, className: "text-[#0D9488]" },
//                 { label: "Deleted", value: data.assignmentAnalytics.deletedAssignments, className: "text-rose-600" },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               <DistributionBarChart title="By Faculty" data={data.assignmentAnalytics.facultyDistribution} />
//               <DistributionBarChart
//                 title="By Subject"
//                 data={data.assignmentAnalytics.subjectDistribution}
//                 color="#14B8A6"
//               />
//             </div>
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
//               <DistributionBarChart
//                 title="By Academic Year"
//                 data={data.assignmentAnalytics.academicYearDistribution}
//                 color="#0F766E"
//               />
//               <DistributionBarChart
//                 title="By Semester"
//                 data={data.assignmentAnalytics.semesterDistribution}
//                 color="#2DD4BF"
//               />
//               <DistributionBarChart
//                 title="By Class Section"
//                 data={data.assignmentAnalytics.classSectionDistribution}
//                 color="#5EEAD4"
//               />
//             </div>
//           </TabsContent>

//           {/* ===================== ATTENDANCE ===================== */}
//           <TabsContent value="attendance" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Present", value: data.attendanceAnalytics.presentCount, className: "text-emerald-600" },
//                 { label: "Absent", value: data.attendanceAnalytics.absentCount, className: "text-rose-600" },
//                 { label: "Late", value: data.attendanceAnalytics.lateCount, className: "text-amber-600" },
//                 { label: "Half Day", value: data.attendanceAnalytics.halfDayCount, className: "text-[#0D9488]" },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
//               <DistributionPieChart title="Status Distribution" data={data.attendanceAnalytics.statusDistribution} />
//               <DistributionBarChart title="By Subject" data={data.attendanceAnalytics.subjectDistribution} />
//               <DistributionBarChart
//                 title="By Class Section"
//                 data={data.attendanceAnalytics.classSectionDistribution}
//                 color="#14B8A6"
//               />
//             </div>
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
//               <DistributionBarChart
//                 title="By Faculty"
//                 data={data.attendanceAnalytics.facultyDistribution}
//                 color="#0F766E"
//               />
//               <DistributionBarChart
//                 title="By Academic Year"
//                 data={data.attendanceAnalytics.academicYearDistribution}
//                 color="#2DD4BF"
//               />
//               <DistributionBarChart
//                 title="By Semester"
//                 data={data.attendanceAnalytics.semesterDistribution}
//                 color="#5EEAD4"
//               />
//             </div>
//           </TabsContent>

//           {/* ===================== SUBJECTS ===================== */}
//           <TabsContent value="subjects" className="space-y-4">
//             <MiniStatRow
//               stats={[
//                 { label: "Active", value: data.subjectAnalytics.activeSubjects, className: "text-emerald-600" },
//                 { label: "Inactive", value: data.subjectAnalytics.inactiveSubjects, className: "text-slate-500" },
//                 { label: "Total", value: data.subjectAnalytics.totalSubjects, className: "text-[#0D9488]" },
//                 { label: "Deleted", value: data.subjectAnalytics.deletedSubjects, className: "text-rose-600" },
//               ]}
//             />
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
//               <DistributionBarChart title="By Department" data={data.subjectAnalytics.departmentDistribution} />
//               <DistributionBarChart title="By Semester" data={data.subjectAnalytics.semesterDistribution} color="#14B8A6" />
//               <DistributionPieChart title="Type Distribution" data={data.subjectAnalytics.typeDistribution} />
//             </div>
//           </TabsContent>
//         </Tabs>
//       )}
//     </div>
//   );
// }
"use client";

import { useSession } from "next-auth/react";
import { LayoutDashboard, ShieldAlert } from "lucide-react";

import { OverviewStatsSkeleton, SectionSkeleton } from "@/components/Dashboard/DashboardSkeleton";
import { SuperAdminDashboard } from "@/components/Dashboard/roles/SuperAdminDashboard";

import { FacultyDashboard } from "@/components/Dashboard/roles/FacultyDashboard";
import { StudentDashboard } from "@/components/Dashboard/roles/StudentDashboard";
import { AccountantDashboard } from "@/components/Dashboard/roles/AccountantDashboard";
import { PrincipalDashboard } from '@/components/Dashboard/roles/PrincipalDashboard';
import { HODDashboard } from '@/components/Dashboard/roles/HODDashboard';


type UserRole = "SUPER_ADMIN" | "PRINCIPAL" | "HOD" | "FACULTY" | "STUDENT" | "ACCOUNTANT";

const VALID_ROLES: UserRole[] = [
  "SUPER_ADMIN",
  "PRINCIPAL",
  "HOD",
  "FACULTY",
  "STUDENT",
  "ACCOUNTANT",
];

function normalizeRole(role: unknown): UserRole | undefined {
  if (typeof role !== "string") return undefined;
  const upper = role.trim().toUpperCase();
  return VALID_ROLES.includes(upper as UserRole) ? (upper as UserRole) : undefined;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();

  // Session not resolved yet — avoid flashing the wrong dashboard.
  if (status === "loading") {
    return (
      <div className="mx-auto w-full max-w-9xl space-y-6 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
        <OverviewStatsSkeleton />
        <SectionSkeleton />
      </div>
    );
  }

  const role = normalizeRole(session?.user?.role);

  switch (role) {
    case "SUPER_ADMIN":
      return <SuperAdminDashboard />;
    case "PRINCIPAL":
      return <PrincipalDashboard />;
    case "HOD":
      return <HODDashboard />;
    case "FACULTY":
      return <FacultyDashboard />;
    case "STUDENT":
      return <StudentDashboard />;
    case "ACCOUNTANT":
      return <AccountantDashboard />;
    default:
      return <UnrecognizedRolePlaceholder rawRole={session?.user?.role as string | undefined} />;
  }
}

function UnrecognizedRolePlaceholder({ rawRole }: { rawRole?: string }) {
  return (
    <div className="mx-auto w-full max-w-9xl space-y-6 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
          <LayoutDashboard className="h-5 w-5" strokeWidth={2.25} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500">
            {rawRole ? `Role "${rawRole}" is not recognized.` : "No role found on your session."}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-100">
          <ShieldAlert className="h-5 w-5" strokeWidth={2.25} />
        </div>
        <p className="text-sm font-semibold text-slate-900">No dashboard configured for this role</p>
        <p className="max-w-sm text-sm text-slate-500">
          Please contact your administrator if you believe this is a mistake.
        </p>
      </div>
    </div>
  );
}