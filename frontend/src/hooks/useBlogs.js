import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../api/client.js'

export function useBlogs(limit = 20) {
  return useQuery({
    queryKey: ['blogs', limit],
    queryFn: () => api.listBlogs({ limit }),
  })
}

export function useBlog(id) {
  return useQuery({
    queryKey: ['blog', id],
    queryFn: () => api.getBlog(id),
    enabled: Boolean(id),
    retry: (failureCount, error) => error?.status >= 500 && failureCount < 1,
  })
}

export function useCreateBlog() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: api.createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
  })
}
