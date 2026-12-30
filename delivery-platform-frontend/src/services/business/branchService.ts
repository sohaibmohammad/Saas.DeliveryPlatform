import axiosInstance from "../api/axiosInstance";

export interface BranchResponse {
  id: string;
  businessId: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  isActive: boolean;
}

export interface PagedBranchResponse {
  items: BranchResponse[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

export interface CreateBranchRequest {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}

export interface UpdateBranchRequest extends CreateBranchRequest {
  isActive: boolean;
}

export interface BranchIdResponse {
  id: string;
}

const branchService = {
  async getBranches(
    businessId: string,
    pageNumber = 1,
    pageSize = 10
  ): Promise<PagedBranchResponse> {
    const response = await axiosInstance.get<PagedBranchResponse>(
      `/businesses/${businessId}/branches`,
      { params: { pageNumber, pageSize } }
    );
    return response.data;
  },

  async createBranch(
    businessId: string,
    data: CreateBranchRequest
  ): Promise<BranchIdResponse> {
    const response = await axiosInstance.post<BranchIdResponse>(
      `/businesses/${businessId}/branches`,
      data
    );
    return response.data;
  },

  async updateBranch(
    businessId: string,
    branchId: string,
    data: UpdateBranchRequest
  ): Promise<BranchIdResponse> {
    const response = await axiosInstance.put<BranchIdResponse>(
      `/businesses/${businessId}/branches/${branchId}`,
      data
    );
    return response.data;
  },
};

export default branchService;
