
import { baseApi } from '@/lib/api/baseApi'
import type {
  CustomerDashboardResponse,
  CustomerDashboardApiResponse,
} from './dashboardTypes'

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    fetchCustomerDashboardSummary: builder.query<
      CustomerDashboardResponse,
      void
    >({
      query: () => ({
        url: '/customer/dashboard/summary',
        method: 'GET',
        // Prevent 304 Not Modified from coming back with no body.
        cache: 'no-store',
      }),
      // Backend wraps under data: { customer, summary, accounts }
      transformResponse: (
        raw: CustomerDashboardApiResponse,
      ): CustomerDashboardResponse => ({
        success: raw.success,
        customer: raw.data?.customer,
        summary: raw.data?.summary,
        accounts: raw.data?.accounts ?? [],
      }),
      providesTags: ['Customer'],
    }),
  }),
})

export const {
  useFetchCustomerDashboardSummaryQuery,
} = dashboardApi
