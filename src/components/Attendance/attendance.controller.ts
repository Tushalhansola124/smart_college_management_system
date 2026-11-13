
"use server";

import { API_ENDPOINTS } from "@/app/core/constants/api_endpoint";
import authOptions from "@/auth";
import axios from "axios";
import { getServerSession } from "next-auth";

// ================= TYPES =================

export type AttendanceStatus =
  | "PRESENT"
  | "ABSENT"
  | "LATE"
  | "HALF_DAY";

export interface IAttendance {
  id: string;
  studentId: string;
  studentName: string;
  assignmentId: string;
  facultyId: string;
  facultyName: string;
  subject: {
    id: string;
    name: string;
  };
  academicYear: {
    id: string;
    name: string;
  };
  semester: {
    id: string;
    name: string;
  };
  classSection: {
    id: string;
    name: string;
  };
  attendanceDate: string;
  attendanceStatus: AttendanceStatus;
  remarks: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface IAttendanceResponse {
  success: boolean;
  status: string;
  message: string;
  data: {
    content: IAttendance[];
    pageable: {
      pageNumber: number;
      pageSize: number;
      offset: number;
      paged: boolean;
      unpaged: boolean;
    };
    last: boolean;
    totalPages: number;
    totalElements: number;
    first: boolean;
    size: number;
    number: number;
    numberOfElements: number;
    empty: boolean;
  };
}

export interface ISingleAttendanceResponse {
  success: boolean;
  status: string;
  message: string;
  data: IAttendance;
}

export interface IAttendanceMessageResponse {
  success: boolean;
  status: string;
  message: string;
}

export interface ICreateAttendancePayload {
  studentId: string;
  assignmentId: string;
  attendanceDate: string;
  attendanceStatus: AttendanceStatus;
  remarks?: string;
}

export interface IAttendanceRecord {
  studentId: string;
  attendanceStatus: AttendanceStatus;
  remarks?: string;
}

export interface IBulkAttendancePayload {
  assignmentId: string;
  attendanceDate: string;
  attendanceRecords: IAttendanceRecord[];
}

export interface IUpdateAttendancePayload {
  attendanceStatus?: AttendanceStatus;
  remarks?: string;
}

export interface IAttendancePagination {
  page?: number;
  size?: number;
}

// ================= AXIOS INSTANCE =================

const axiosInstance = axios.create({
  baseURL: process.env.SERVER_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15000,
});

// ================= AUTH HEADERS =================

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

// ================= ERROR HANDLER =================

const getErrorMessage = (error: unknown, fallback: string) => {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      error.message ||
      fallback
    );
  }

  return error instanceof Error ? error.message : fallback;
};

// ================= GET ALL ATTENDANCE =================

export const GetAttendances = async (
  page = 0,
  size = 10
): Promise<IAttendanceResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.get(
      API_ENDPOINTS.attendance.getAll,
      {
        headers,
        params: { page, size },
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to fetch attendance records")
    );
  }
};

// ================= CREATE SINGLE ATTENDANCE =================

export const CreateAttendance = async (
  data: ICreateAttendancePayload
): Promise<IAttendanceMessageResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.post(
      API_ENDPOINTS.attendance.create,
      data,
      { headers }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to mark attendance")
    );
  }
};

// ================= BULK CREATE ATTENDANCE =================

export const CreateBulkAttendance = async (
  data: IBulkAttendancePayload
): Promise<IAttendanceMessageResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.post(
      API_ENDPOINTS.attendance.bulkCreate,
      data,
      { headers }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to mark bulk attendance")
    );
  }
};

// ================= GET ATTENDANCE BY ID =================

export const GetAttendanceById = async (
  id: string
): Promise<ISingleAttendanceResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.get(
      `${API_ENDPOINTS.attendance.getById}${id}`,
      { headers }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to fetch attendance")
    );
  }
};

// ================= GET BY STUDENT =================

export const GetAttendanceByStudent = async (
  studentId: string,
  page = 0,
  size = 10
): Promise<IAttendanceResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.get(
      `${API_ENDPOINTS.attendance.byStudent}${studentId}`,
      {
        headers,
        params: { page, size },
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to fetch student attendance")
    );
  }
};

// ================= GET BY FACULTY =================

export const GetAttendanceByFaculty = async (
  facultyId: string,
  page = 0,
  size = 10
): Promise<IAttendanceResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.get(
      `${API_ENDPOINTS.attendance.byFaculty}${facultyId}`,
      {
        headers,
        params: { page, size },
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to fetch faculty attendance")
    );
  }
};

// ================= GET BY SUBJECT =================

export const GetAttendanceBySubject = async (
  subjectId: string,
  page = 0,
  size = 10
): Promise<IAttendanceResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.get(
      `${API_ENDPOINTS.attendance.bySubject}${subjectId}`,
      {
        headers,
        params: { page, size },
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to fetch subject attendance")
    );
  }
};

// ================= GET BY SECTION =================

export const GetAttendanceBySection = async (
  sectionId: string,
  page = 0,
  size = 10
): Promise<IAttendanceResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.get(
      `${API_ENDPOINTS.attendance.bySection}${sectionId}`,
      {
        headers,
        params: { page, size },
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to fetch section attendance")
    );
  }
};

// ================= GET BY ASSIGNMENT =================

export const GetAttendanceByAssignment = async (
  assignmentId: string,
  page = 0,
  size = 10
): Promise<IAttendanceResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.get(
      `${API_ENDPOINTS.attendance.byAssignment}${assignmentId}`,
      {
        headers,
        params: { page, size },
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to fetch assignment attendance")
    );
  }
};

// ================= GET BY DATE =================

export const GetAttendanceByDate = async (
  date: string,
  page = 0,
  size = 10
): Promise<IAttendanceResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.get(
      `${API_ENDPOINTS.attendance.byDate}${date}`,
      {
        headers,
        params: { page, size },
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to fetch daily attendance")
    );
  }
};

// ================= GET BY DATE RANGE =================

export const GetAttendanceByDateRange = async (
  fromDate: string,
  toDate: string,
  page = 0,
  size = 10
): Promise<IAttendanceResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.get(
      API_ENDPOINTS.attendance.byDateRange,
      {
        headers,
        params: {
          fromDate,
          toDate,
          page,
          size,
        },
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to fetch attendance by date range")
    );
  }
};

// ================= UPDATE ATTENDANCE =================

// PUT method is assumed here; verify it against your Postman request.

export const UpdateAttendance = async (
  id: string,
  data: IUpdateAttendancePayload
): Promise<IAttendanceMessageResponse> => {
  try {
    const headers = await getAuthHeaders();

    const response = await axiosInstance.put(
      `${API_ENDPOINTS.attendance.update}${id}`,
      data,
      { headers }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error, "Failed to update attendance")
    );
  }
};
