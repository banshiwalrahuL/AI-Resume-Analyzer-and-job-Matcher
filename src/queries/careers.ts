import { useQuery } from '@tanstack/react-query'
import { careersService } from '@/services/careers.service'
import { queryKeys } from './keys'

export const useCareersQuery = () => useQuery({ queryKey: queryKeys.careers, queryFn: careersService.recommendations })
