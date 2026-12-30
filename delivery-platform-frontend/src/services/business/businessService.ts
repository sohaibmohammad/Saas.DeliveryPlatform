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

const businessService = {
  async getMyBusinesses(
    pageNumber = 1,
    pageSize = 10
  ): Promise<BusinessResponse[]> {
    const response = await axiosInstance.get<PagedBusinessResponse>(
      "/Business/my",
      { params: { pageNumber, pageSize } }
    );
    return response.data.items;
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
