
"use server";

import { API_ENDPOINTS } from "@/app/core/constants/api_endpoint";
import authOptions from "@/auth";
import axios from "axios";
import { getServerSession } from "next-auth";

export interface IAnalyticsDistribution {
  label: string;
  count: number;
}

export interface ISuperAdminOverview {
  totalUsers: number;
  totalStudents: number;
  totalFaculty: number;
  totalDepartments: number;
  totalCourses: number;
  totalSemesters: number;
  totalAcademicYears: number;
  totalClassSections: number;

  totalDeletedUsers: number;
  totalDeletedStudents: number;
  totalDeletedFaculty: number;
  totalDeletedDepartments: number;
  totalDeletedCourses: number;
  totalDeletedSemesters: number;
  totalDeletedAcademicYears: number;
  totalDeletedClassSections: number;
}

export interface IUserAnalytics {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  suspendedUsers: number;
  deletedUsers: number;
  verifiedUsers: number;
  unverifiedUsers: number;
  roleDistribution: IAnalyticsDistribution[];
  statusDistribution: IAnalyticsDistribution[];
}

export interface IStudentAnalytics {
  totalStudents: number;
  activeStudents: number;
  graduatedStudents: number;
  transferredStudents: number;
  discontinuedStudents: number;
  deletedStudents: number;
  enrollmentDistribution: IAnalyticsDistribution[];
  departmentDistribution: IAnalyticsDistribution[];
  courseDistribution: IAnalyticsDistribution[];
  semesterDistribution: IAnalyticsDistribution[];
  academicYearDistribution: IAnalyticsDistribution[];
}

export interface IFacultyAnalytics {
  totalFaculty: number;
  activeFaculty: number;
  inactiveFaculty: number;
  resignedFaculty: number;
  deletedFaculty: number;
  employmentDistribution: IAnalyticsDistribution[];
  departmentDistribution: IAnalyticsDistribution[];
}

export interface IDepartmentAnalytics {
  totalDepartments: number;
  activeDepartments: number;
  inactiveDepartments: number;
  deletedDepartments: number;
  statusDistribution: IAnalyticsDistribution[];
  studentStrength: IAnalyticsDistribution[];
  facultyStrength: IAnalyticsDistribution[];
  courseDistribution: IAnalyticsDistribution[];
  sectionDistribution: IAnalyticsDistribution[];
}

export interface ICourseAnalytics {
  totalCourses: number;
  activeCourses: number;
  inactiveCourses: number;
  deletedCourses: number;
  averageDurationYears: number;
  averageTotalSemesters: number;
  statusDistribution: IAnalyticsDistribution[];
  departmentDistribution: IAnalyticsDistribution[];
}

export interface ISemesterAnalytics {
  totalSemesters: number;
  activeSemesters: number;
  inactiveSemesters: number;
  deletedSemesters: number;
  statusDistribution: IAnalyticsDistribution[];
  courseDistribution: IAnalyticsDistribution[];
  academicYearDistribution: IAnalyticsDistribution[];
}

export interface IAcademicYearAnalytics {
  totalAcademicYears: number;
  currentAcademicYears: number;
  previousAcademicYears: number;
  deletedAcademicYears: number;
  studentDistribution: IAnalyticsDistribution[];
  sectionDistribution: IAnalyticsDistribution[];
}

export interface IClassSectionAnalytics {
  totalSections: number;
  activeSections: number;
  inactiveSections: number;
  deletedSections: number;
  statusDistribution: IAnalyticsDistribution[];
  departmentDistribution: IAnalyticsDistribution[];
  courseDistribution: IAnalyticsDistribution[];
  academicYearDistribution: IAnalyticsDistribution[];
}

export interface IAssignmentAnalytics {
  totalAssignments: number;
  activeAssignments: number;
  inactiveAssignments: number;
  deletedAssignments: number;
  statusDistribution: IAnalyticsDistribution[];
  facultyDistribution: IAnalyticsDistribution[];
  subjectDistribution: IAnalyticsDistribution[];
  academicYearDistribution: IAnalyticsDistribution[];
  semesterDistribution: IAnalyticsDistribution[];
  classSectionDistribution: IAnalyticsDistribution[];
}

export interface IAttendanceAnalytics {
  totalAttendanceRecords: number;
  presentCount: number;
  absentCount: number;
  lateCount: number;
  halfDayCount: number;
  excusedCount: number;
  statusDistribution: IAnalyticsDistribution[];
  studentDistribution: IAnalyticsDistribution[];
  subjectDistribution: IAnalyticsDistribution[];
  facultyDistribution: IAnalyticsDistribution[];
  academicYearDistribution: IAnalyticsDistribution[];
  semesterDistribution: IAnalyticsDistribution[];
  classSectionDistribution: IAnalyticsDistribution[];
}

export interface ISubjectAnalytics {
  totalSubjects: number;
  activeSubjects: number;
  inactiveSubjects: number;
  deletedSubjects: number;
  statusDistribution: IAnalyticsDistribution[];
  typeDistribution: IAnalyticsDistribution[];
  departmentDistribution: IAnalyticsDistribution[];
  semesterDistribution: IAnalyticsDistribution[];
}

export interface ISuperAdminDashboardData {
  overview: ISuperAdminOverview;
  userAnalytics: IUserAnalytics;
  studentAnalytics: IStudentAnalytics;
  facultyAnalytics: IFacultyAnalytics;
  departmentAnalytics: IDepartmentAnalytics;
  courseAnalytics: ICourseAnalytics;
  semesterAnalytics: ISemesterAnalytics;
  academicYearAnalytics: IAcademicYearAnalytics;
  classSectionAnalytics: IClassSectionAnalytics;
  assignmentAnalytics: IAssignmentAnalytics;
  attendanceAnalytics: IAttendanceAnalytics;
  subjectAnalytics: ISubjectAnalytics;
}

export interface ISuperAdminDashboardResponse {
  success: boolean;
  status: string;
  message: string;
  data: ISuperAdminDashboardData;
}

const axiosInstance = axios.create({
  baseURL: process.env.SERVER_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15000,
});

interface IAuthUser {
  accessToken?: string;
}

const getAuthHeaders = async () => {
  const session = await getServerSession(authOptions);
  const user = session?.user as IAuthUser | undefined;
  const token = user?.accessToken;

  if (!token) {
    throw new Error("Unauthorized. Please login again.");
  }

  return {
    Authorization: `Bearer ${token}`,
  };
};

const getErrorMessage = (error: unknown, fallback: string) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message || fallback;
  }

  return error instanceof Error ? error.message : fallback;
};

// Get Super Admin Dashboard Analytics
export const GetSuperAdminDashboardAnalytics =
  async (): Promise<ISuperAdminDashboardResponse> => {
    try {
      const headers = await getAuthHeaders();

      const response = await axiosInstance.get<ISuperAdminDashboardResponse>(
        API_ENDPOINTS.dashboard.superAdminAnalytics,
        { headers }
      );

      return response.data;
    } catch (error) {
      throw new Error(
        getErrorMessage(error, "Failed to fetch dashboard analytics.")
      );
    }
  };
// ===============================
// ROLE DASHBOARD RESPONSE
// ===============================

export interface IRoleDashboardResponse<T = Record<string, unknown>> {
  success: boolean;
  status: string;
  message: string;
  data: T;
}

// ===============================
// PRINCIPAL DASHBOARD
// ===============================

export interface IPrincipalDashboard {
  [key: string]: unknown;
}

// ===============================
// HOD DASHBOARD
// ===============================

export interface IHODDashboard {
  [key: string]: unknown;
}

// ===============================
// FACULTY DASHBOARD
// ===============================

export interface IFacultyDashboard {
  [key: string]: unknown;
}

// ===============================
// STUDENT DASHBOARD
// ===============================

export interface IStudentDashboard {
  [key: string]: unknown;
}

// ===============================
// COMMON API CALL
// ===============================

const getDashboardAnalytics = async <T,>(
  endpoint: string
): Promise<IRoleDashboardResponse<T>> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.get<IRoleDashboardResponse<T>>(
      endpoint,
      { headers }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to fetch dashboard analytics.")
    );
  }
};

// ===============================
// PRINCIPAL
// ===============================

export const GetPrincipalDashboardAnalytics = async () => {
  return getDashboardAnalytics<IPrincipalDashboard>(
    API_ENDPOINTS.dashboard.principalAnalytics
  );
};

// ===============================
// HOD
// ===============================

export const GetHODDashboardAnalytics = async () => {
  return getDashboardAnalytics<IHODDashboard>(
    API_ENDPOINTS.dashboard.hodAnalytics
  );
};

// ===============================
// FACULTY
// ===============================

export const GetFacultyDashboardAnalytics = async () => {
  return getDashboardAnalytics<IFacultyDashboard>(
    API_ENDPOINTS.dashboard.facultyAnalytics
  );
};

// ===============================
// STUDENT
// ===============================

export const GetStudentDashboardAnalytics = async () => {
  return getDashboardAnalytics<IStudentDashboard>(
    API_ENDPOINTS.dashboard.studentAnalytics
  );
};