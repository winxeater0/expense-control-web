import { http } from './http'
import type { PeopleReportResponse } from '../types'

export async function getPeopleReport(): Promise<PeopleReportResponse> {
  const response = await http.get<PeopleReportResponse>('/reports/people')
  return response.data
}