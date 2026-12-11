
import { baseApi } from '@/lib/api/baseApi'

import type {
  AccountListResponse,
  AccountListApiResponse,
  AccountDetailsResponse,
  AccountDetailsApiResponse,
  AccountPaymentsResponse,
  AccountPaymentsApiResponse,
} from './paymentsTypes'

export const paymentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Fetch all customer accounts
    fetchCustomerAccounts: builder.query<AccountListResponse, void>({
      query: () => ({
        url: '/customer/accounts',
        method: 'GET',
        cache: 'no-store',
      }),
      // Backend wraps under data: { customer, accounts }
      transformResponse: (raw: AccountListApiResponse): AccountListResponse => ({
        success: raw.success,
        customer: raw.data?.customer,
        accounts: raw.data?.accounts ?? [],
      }),
    }),

    // Fetch details for a single customer account
    fetchCustomerAccountDetails: builder.query<AccountDetailsResponse, string>({
      query: (accountId) => ({
        url: `/customer/accounts/${encodeURIComponent(accountId)}`,
        method: 'GET',
        cache: 'no-store',
      }),
      // Backend wraps under data: { customer, account, summary }
      transformResponse: (raw: AccountDetailsApiResponse): AccountDetailsResponse => ({
        success: raw.success,
        customer: raw.data?.customer,
        account: raw.data?.account,
        summary: raw.data?.summary,
      }),
    }),

    // Fetch payments for a specific account
    fetchCustomerAccountPayments: builder.query<AccountPaymentsResponse, string>({
      query: (accountId) => ({
        url: `/customer/accounts/${encodeURIComponent(accountId)}/payments`,
        method: 'GET',
        cache: 'no-store',
      }),
      // Backend wraps under data: { account, count, payments }
      transformResponse: (raw: AccountPaymentsApiResponse): AccountPaymentsResponse => ({
        success: raw.success,
        account: raw.data?.account,
        count: raw.data?.count ?? 0,
        payments: raw.data?.payments ?? [],
      }),
    }),
  }),

  overrideExisting: false,
})

export const {
  useFetchCustomerAccountsQuery,
  useFetchCustomerAccountDetailsQuery,
  useFetchCustomerAccountPaymentsQuery,
} = paymentsApi
