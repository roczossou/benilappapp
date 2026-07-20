import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

export const useApiQuery = (key, fetchFn, options = {}) => {
  return useQuery({
    queryKey: Array.isArray(key) ? key : [key],
    queryFn: async () => {
      const res = await fetchFn()
      return res.data
    },
    ...options,
  })
}

export const useApiMutation = (mutationFn, options = {}) => {
  const queryClient = useQueryClient()
  const { invalidateKeys = [], onSuccess, onError, successMsg, errorMsg } = options

  return useMutation({
    mutationFn,
    onSuccess: (data) => {
      if (invalidateKeys.length) {
        invalidateKeys.forEach((key) => queryClient.invalidateQueries({ queryKey: [key] }))
      }
      if (successMsg) toast.success(successMsg)
      onSuccess?.(data)
    },
    onError: (error) => {
      const msg = errorMsg || error?.response?.data?.detail || 'Une erreur est survenue'
      toast.error(msg)
      onError?.(error)
    },
  })
}