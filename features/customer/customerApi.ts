
import { baseApi } from '@/lib/api/baseApi'
import type { CustomerMeApiResponse, CustomerMeResponse } from './customerTypes'

export const customerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    fetchCustomerMe: builder.query<CustomerMeResponse, void>({
      query: () => ({
        url: '/customer/me',
        method: 'GET',
        // Prevent 304 Not Modified from coming back with no body.
        cache: 'no-store',
      }),
      // Unwrap data.customer so the rest of the app sees { success, customer }.
      transformResponse: (raw: CustomerMeApiResponse): CustomerMeResponse => ({
        success: raw.success,
        message: raw.message,
        customer: raw.data?.customer,
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useFetchCustomerMeQuery,
  useLazyFetchCustomerMeQuery,
} = customerApi
