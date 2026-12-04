import type { AxiosResponse } from 'axios'
import { apiClient } from '../client'
import { API_ENDPOINTS } from '../endpoints'
import type {
  ApiListResponse,
  ApiMutationResponse,
  MachineDropdownApiRow,
  MasterApiPayload,
  MasterApiRow,
} from '../apiTypes'

export type MasterKey =
  | 'mc-type'
  | 'mc-make'
  | 'organisation'
  | 'location'
  | 'specialization'
  | 'details'
  | 'reason'
  | 'tasks'
  | 'users'

interface MasterEndpoints {
  GET_ALL: string
  CREATE: string
  UPDATE: (id: string) => string
  DELETE: (id: string) => string
}

export interface MasterApiFns {
  getAll: () => Promise<AxiosResponse<ApiListResponse<MasterApiRow>>>
  create: (payload: MasterApiPayload) => Promise<AxiosResponse<ApiMutationResponse>>
  update?: (id: string, payload: MasterApiPayload) => Promise<AxiosResponse<ApiMutationResponse>>
  remove?: (id: string) => Promise<AxiosResponse<ApiMutationResponse>>
  logout?: (userId: number) => Promise<AxiosResponse<ApiMutationResponse>>
}

function createMasterService<Row = MasterApiRow>(endpoints: MasterEndpoints) {
  return {
    getAll: () => apiClient.get<ApiListResponse<Row>>(endpoints.GET_ALL),
    create: (payload: MasterApiPayload) =>
      apiClient.post<ApiMutationResponse>(endpoints.CREATE, payload),
    update: (id: string, payload: MasterApiPayload) =>
      apiClient.put<ApiMutationResponse>(endpoints.UPDATE(id), payload),
    remove: (id: string) => apiClient.delete<ApiMutationResponse>(endpoints.DELETE(id)),
  }
}

export const {
  getAll: getMachineTypesAPI,
  create: createMachineTypeAPI,
  update: updateMachineTypeAPI,
  remove: deleteMachineTypeAPI,
} = createMasterService<MachineDropdownApiRow>(API_ENDPOINTS.MASTER.MACHINE_TYPE)

export const {
  getAll: getMachineMakesAPI,
  create: createMachineMakeAPI,
  update: updateMachineMakeAPI,
  remove: deleteMachineMakeAPI,
} = createMasterService(API_ENDPOINTS.MASTER.MACHINE_MAKE)

export const {
  getAll: getOrganisationsAPI,
  create: createOrganisationAPI,
  update: updateOrganisationAPI,
  remove: deleteOrganisationAPI,
} = createMasterService<MachineDropdownApiRow>(API_ENDPOINTS.MASTER.ORGANISATION)

export const {
  getAll: getSpecializationsAPI,
  create: createSpecializationAPI,
  update: updateSpecializationAPI,
  remove: deleteSpecializationAPI,
} = createMasterService<MachineDropdownApiRow>(API_ENDPOINTS.MASTER.SPECIALIZATION)

export const {
  getAll: getLocationsAPI,
  create: createLocationAPI,
  update: updateLocationAPI,
  remove: deleteLocationAPI,
} = createMasterService<MachineDropdownApiRow>(API_ENDPOINTS.MASTER.LOCATION)

export const {
  getAll: getReasonsAPI,
  create: createReasonAPI,
  update: updateReasonAPI,
  remove: deleteReasonAPI,
} = createMasterService(API_ENDPOINTS.MASTER.REASON)

export const {
  getAll: getDetailsAPI,
  create: createDetailAPI,
  update: updateDetailAPI,
  remove: deleteDetailAPI,
} = createMasterService(API_ENDPOINTS.MASTER.DETAILS)

export const {
  getAll: getTasksAPI,
  create: createTaskAPI,
  update: updateTaskAPI,
  remove: deleteTaskAPI,
} = createMasterService(API_ENDPOINTS.MASTER.TASKS)

export const getUsersAPI = () =>
  apiClient.get<ApiListResponse<MasterApiRow>>(API_ENDPOINTS.MASTER.USER.GET_ALL)

export const createUserAPI = (payload: MasterApiPayload) =>
  apiClient.post<ApiMutationResponse>(API_ENDPOINTS.MASTER.USER.CREATE, payload)

export const updateUserAPI = (id: string, payload: MasterApiPayload) =>
  apiClient.put<ApiMutationResponse>(API_ENDPOINTS.MASTER.USER.UPDATE(id), payload)

export const logoutUserAPI = (userId: number) =>
  apiClient.post<ApiMutationResponse>(API_ENDPOINTS.MASTER.USER.LOGOUT, { userId })

export const masterApiMap: Record<MasterKey, MasterApiFns> = {
  'mc-type': {
    getAll: getMachineTypesAPI,
    create: createMachineTypeAPI,
    update: updateMachineTypeAPI,
    remove: deleteMachineTypeAPI,
  },
  'mc-make': {
    getAll: getMachineMakesAPI,
    create: createMachineMakeAPI,
    update: updateMachineMakeAPI,
    remove: deleteMachineMakeAPI,
  },
  organisation: {
    getAll: getOrganisationsAPI,
    create: createOrganisationAPI,
    update: updateOrganisationAPI,
    remove: deleteOrganisationAPI,
  },
  location: {
    getAll: getLocationsAPI,
    create: createLocationAPI,
    update: updateLocationAPI,
    remove: deleteLocationAPI,
  },
  specialization: {
    getAll: getSpecializationsAPI,
    create: createSpecializationAPI,
    update: updateSpecializationAPI,
    remove: deleteSpecializationAPI,
  },
  details: {
    getAll: getDetailsAPI,
    create: createDetailAPI,
    update: updateDetailAPI,
    remove: deleteDetailAPI,
  },
  reason: {
    getAll: getReasonsAPI,
    create: createReasonAPI,
    update: updateReasonAPI,
    remove: deleteReasonAPI,
  },
  tasks: {
    getAll: getTasksAPI,
    create: createTaskAPI,
    update: updateTaskAPI,
    remove: deleteTaskAPI,
  },
  users: {
    getAll: getUsersAPI,
    create: createUserAPI,
    update: updateUserAPI,
    logout: logoutUserAPI,
  },
}
