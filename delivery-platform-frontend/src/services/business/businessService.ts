import axiosInstance from "../api/axiosInstance";

export const BUSINESS_TYPE = {
  Restaurant: 1,
} as const;

export interface BusinessResponse {
  id: string;
  name: string;
  description: string | null;
  businessType: number;
  isActive: boolean;
  createdAt: string;
}

export interface PagedBusinessResponse {
  items: BusinessResponse[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

export interface CreateBusinessRequest {
  name: string;
  description: string | null;
  businessType: number;
}

export interface UpdateBusinessRequest {
  name: string;
  description: string | null;
  businessType: number;
  isActive: boolean;
}

export interface BusinessIdResponse {
  id: string;
}

function isBusinessRecord(value: unknown): value is BusinessResponse {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    (candidate.description === null || typeof candidate.description === "string") &&
    typeof candidate.businessType === "number" &&
    typeof candidate.isActive === "boolean" &&
    typeof candidate.createdAt === "string"
  );
}

function normalizeBusinessList(data: unknown): BusinessResponse[] {
  if (Array.isArray(data)) {
    return data.filter(isBusinessRecord);
  }
  if (typeof data === "object" && data !== null) {
    const payload = data as Record<string, unknown>;
    if (Array.isArray(payload.items)) {
      return payload.items.filter(isBusinessRecord);
    }
    if (isBusinessRecord(payload)) {
      return [payload];
    }
  }
  return [];
}

const businessService = {
  async getMyBusinesses(
    pageNumber = 1,
    pageSize = 10
  ): Promise<BusinessResponse[]> {
    const response = await axiosInstance.get<unknown>("/Business/my", {
      params: { pageNumber, pageSize },
    });
    return normalizeBusinessList(response.data);
  },

  async createBusiness(
    data: CreateBusinessRequest
  ): Promise<BusinessIdResponse> {
    const response = await axiosInstance.post<BusinessIdResponse>(
      "/Business",
      data
    );
    return response.data;
  },

  async updateBusiness(
    businessId: string,
    data: UpdateBusinessRequest
  ): Promise<BusinessIdResponse> {
    const response = await axiosInstance.put<BusinessIdResponse>(
      `/Business/${businessId}`,
      data
    );
    return response.data;
  },
};

export default businessService;
