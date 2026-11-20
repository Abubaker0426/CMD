import type { AxiosResponse } from 'axios';
import { apiClient } from './client';
import { API_ENDPOINTS } from './endpoints';
import type { LoginRequest, LoginResponse } from '../types/authService';

// ---------------------------------------------------------------------------
// Master Key type — one entry per master entity in masterTypes.ts
// ---------------------------------------------------------------------------

export type MasterKey =
  | 'mc-type'
  | 'mc-make'
  | 'organisation'
  | 'location'
  | 'specialization'
  | 'details'
  | 'reason'
  | 'tasks'
  | 'users';

// Each entry maps a MasterKey to the CRUD functions for that entity.
// Functions that do not exist for a given entity are omitted (e.g. users has no delete).
export interface MasterApiFns {
  getAll: () => Promise<AxiosResponse>;
  create: (payload: Record<string, unknown>) => Promise<AxiosResponse>;
  update?: (id: string, payload: Record<string, unknown>) => Promise<AxiosResponse>;
  remove?: (id: string) => Promise<AxiosResponse>;
  logout?: (userId: number) => Promise<AxiosResponse>;
}

// Populated after the individual API functions are defined below.
export const masterApiMap: Record<MasterKey, MasterApiFns> = {} as Record<MasterKey, MasterApiFns>;

// ---------------------------------------------------------------------------
// Payload types
// ---------------------------------------------------------------------------

export interface CreateMachinePayload {
  machine_name: string;
  machine_type: string;
  machine_model: string;
  machine_make: string;
  manufactured_date: string;
  organization_name: string;
  location: string;
  specialization: string;
  barcode: string;
}

export interface UpdateMachinePayload {
  machine_name: string;
  machine_type: string;
  machine_model: string;
  machine_make: string;
  manufactured_date: string;
  organization_name: string;
  location: string;
  specialization: string;
}

export interface AssignTicketRequest {
  ticket_id: number;
  assigned_to: number;
  assignment_type: 'pending' | 'not_attended';
}

// ---------------------------------------------------------------------------
// Authentication
// ---------------------------------------------------------------------------

// POST /authentication/auths/login
export async function loginAPI(
  credentials: LoginRequest,
): Promise<AxiosResponse<LoginResponse>> {
  return apiClient.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials);
}

// ---------------------------------------------------------------------------
// Machine Data
// ---------------------------------------------------------------------------

// GET /machinesdata/addmachine/getaddmachine
export async function getAllMachinesAPI(): Promise<AxiosResponse<{ data: unknown[] }>> {
  return apiClient.get<{ data: unknown[] }>(API_ENDPOINTS.MACHINE_DATA.GET_ALL);
}

// POST /machinesdata/addmachine/cerate/machine
export async function createMachineAPI(
  body: CreateMachinePayload,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MACHINE_DATA.CREATE, body);
}

// PUT /machinesdata/addmachine/addmachine/:id
export async function updateMachineAPI(
  id: string,
  body: UpdateMachinePayload,
): Promise<AxiosResponse> {
  return apiClient.put(API_ENDPOINTS.MACHINE_DATA.UPDATE(id), body);
}

// DELETE /machinesdata/addmachine/del/addmachine/:id
export async function deleteMachineAPI(id: string): Promise<AxiosResponse> {
  return apiClient.delete(API_ENDPOINTS.MACHINE_DATA.DELETE(id));
}

// POST /machinesdata/addmachine/multipl/emachine
export async function getMachinesByIdsAPI(ids: string[]): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MACHINE_DATA.GET_BY_ID, ids);
}

// ---------------------------------------------------------------------------
// CMD / View Data
// ---------------------------------------------------------------------------

// GET /machinesdata/data/get/historymachines
export async function getViewDataAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.CMD.VIEW_DATA);
}

// GET /machinesdata/data/machineinouthistory
export async function getWarehouseAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.CMD.WAREHOUSE);
}

// ---------------------------------------------------------------------------
// Master Data — Machine Type
// ---------------------------------------------------------------------------

export async function getMachineTypesAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.MASTER.MACHINE_TYPE.GET_ALL);
}

export async function createMachineTypeAPI(
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MASTER.MACHINE_TYPE.CREATE, payload);
}

export async function updateMachineTypeAPI(
  id: string,
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.put(API_ENDPOINTS.MASTER.MACHINE_TYPE.UPDATE(id), payload);
}

export async function deleteMachineTypeAPI(id: string): Promise<AxiosResponse> {
  return apiClient.delete(API_ENDPOINTS.MASTER.MACHINE_TYPE.DELETE(id));
}

// ---------------------------------------------------------------------------
// Master Data — Machine Make
// ---------------------------------------------------------------------------

export async function getMachineMakesAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.MASTER.MACHINE_MAKE.GET_ALL);
}

export async function createMachineMakeAPI(
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MASTER.MACHINE_MAKE.CREATE, payload);
}

export async function updateMachineMakeAPI(
  id: string,
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.put(API_ENDPOINTS.MASTER.MACHINE_MAKE.UPDATE(id), payload);
}

export async function deleteMachineMakeAPI(id: string): Promise<AxiosResponse> {
  return apiClient.delete(API_ENDPOINTS.MASTER.MACHINE_MAKE.DELETE(id));
}

// ---------------------------------------------------------------------------
// Master Data — Organisation
// ---------------------------------------------------------------------------

export async function getOrganisationsAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.MASTER.ORGANISATION.GET_ALL);
}

export async function createOrganisationAPI(
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MASTER.ORGANISATION.CREATE, payload);
}

export async function updateOrganisationAPI(
  id: string,
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.put(API_ENDPOINTS.MASTER.ORGANISATION.UPDATE(id), payload);
}

export async function deleteOrganisationAPI(id: string): Promise<AxiosResponse> {
  return apiClient.delete(API_ENDPOINTS.MASTER.ORGANISATION.DELETE(id));
}

// ---------------------------------------------------------------------------
// Master Data — Specialization
// ---------------------------------------------------------------------------

export async function getSpecializationsAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.MASTER.SPECIALIZATION.GET_ALL);
}

export async function createSpecializationAPI(
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MASTER.SPECIALIZATION.CREATE, payload);
}

export async function updateSpecializationAPI(
  id: string,
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.put(API_ENDPOINTS.MASTER.SPECIALIZATION.UPDATE(id), payload);
}

export async function deleteSpecializationAPI(id: string): Promise<AxiosResponse> {
  return apiClient.delete(API_ENDPOINTS.MASTER.SPECIALIZATION.DELETE(id));
}

// ---------------------------------------------------------------------------
// Master Data — Location
// ---------------------------------------------------------------------------

export async function getLocationsAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.MASTER.LOCATION.GET_ALL);
}

export async function createLocationAPI(
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MASTER.LOCATION.CREATE, payload);
}

export async function updateLocationAPI(
  id: string,
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.put(API_ENDPOINTS.MASTER.LOCATION.UPDATE(id), payload);
}

export async function deleteLocationAPI(id: string): Promise<AxiosResponse> {
  return apiClient.delete(API_ENDPOINTS.MASTER.LOCATION.DELETE(id));
}

// ---------------------------------------------------------------------------
// Master Data — Reason
// ---------------------------------------------------------------------------

export async function getReasonsAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.MASTER.REASON.GET_ALL);
}

export async function createReasonAPI(
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MASTER.REASON.CREATE, payload);
}

export async function updateReasonAPI(
  id: string,
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.put(API_ENDPOINTS.MASTER.REASON.UPDATE(id), payload);
}

export async function deleteReasonAPI(id: string): Promise<AxiosResponse> {
  return apiClient.delete(API_ENDPOINTS.MASTER.REASON.DELETE(id));
}

// ---------------------------------------------------------------------------
// Master Data — Details
// ---------------------------------------------------------------------------

export async function getDetailsAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.MASTER.DETAILS.GET_ALL);
}

export async function createDetailAPI(
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MASTER.DETAILS.CREATE, payload);
}

export async function updateDetailAPI(
  id: string,
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.put(API_ENDPOINTS.MASTER.DETAILS.UPDATE(id), payload);
}

export async function deleteDetailAPI(id: string): Promise<AxiosResponse> {
  return apiClient.delete(API_ENDPOINTS.MASTER.DETAILS.DELETE(id));
}

// ---------------------------------------------------------------------------
// Master Data — Tasks
// ---------------------------------------------------------------------------

export async function getTasksAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.MASTER.TASKS.GET_ALL);
}

export async function createTaskAPI(
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MASTER.TASKS.CREATE, payload);
}

export async function updateTaskAPI(
  id: string,
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.put(API_ENDPOINTS.MASTER.TASKS.UPDATE(id), payload);
}

export async function deleteTaskAPI(id: string): Promise<AxiosResponse> {
  return apiClient.delete(API_ENDPOINTS.MASTER.TASKS.DELETE(id));
}

// ---------------------------------------------------------------------------
// Master Data — Users
// ---------------------------------------------------------------------------

export async function getUsersAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.MASTER.USER.GET_ALL);
}

export async function createUserAPI(
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MASTER.USER.CREATE, payload);
}

export async function updateUserAPI(
  id: string,
  payload: Record<string, unknown>,
): Promise<AxiosResponse> {
  return apiClient.put(API_ENDPOINTS.MASTER.USER.UPDATE(id), payload);
}

// POST /authentication/auths/admin/logout-user
export async function logoutUserAPI(userId: number): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.MASTER.USER.LOGOUT, { userId });
}

// ---------------------------------------------------------------------------
// Breakdown Tickets
// ---------------------------------------------------------------------------

// GET /breakdowndetials/breakdown/tickets
export async function getRaisedTicketsAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.BREAKDOWN.RAISED);
}

// GET /breakdowndetials/breakdown/attended-completed-tickets
export async function getCompletedTicketsAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.BREAKDOWN.COMPLETED);
}

// GET /breakdowndetials/breakdown/pending-tickets
export async function getPendingTicketsAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.BREAKDOWN.PENDING);
}

// GET /breakdowndetials/breakdown/not-attended-tickets
export async function getNotAttendedTicketsAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.BREAKDOWN.NOT_ATTENDED);
}

// GET /breakdowndetials/breakdown/user-device-tokens
export async function getTechniciansAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.BREAKDOWN.TECHNICIANS);
}

// ---------------------------------------------------------------------------
// Ticket Assignment
// ---------------------------------------------------------------------------

// POST /breakdowndetials/breakdown/assign-ticket
export async function assignTicketAPI(
  payload: AssignTicketRequest,
): Promise<AxiosResponse> {
  return apiClient.post(API_ENDPOINTS.BREAKDOWN.ASSIGN_TICKET, payload);
}

// ---------------------------------------------------------------------------
// TPM
// ---------------------------------------------------------------------------

// GET /tpm/tpmhistory/tpm/daily
export async function getDailyTPMAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.TPM.DAILY);
}

// GET /tpm/tpmhistory/tpm/weekly
export async function getWeeklyTPMAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.TPM.WEEKLY);
}

// GET /tpm/tpmhistory/tpm/monthly
export async function getMonthlyTPMAPI(): Promise<AxiosResponse> {
  return apiClient.get(API_ENDPOINTS.TPM.MONTHLY);
}

// ---------------------------------------------------------------------------
// masterApiMap — populated after all individual API functions are defined
// ---------------------------------------------------------------------------

masterApiMap['mc-type'] = {
  getAll: getMachineTypesAPI,
  create: createMachineTypeAPI,
  update: updateMachineTypeAPI,
  remove: deleteMachineTypeAPI,
};

masterApiMap['mc-make'] = {
  getAll: getMachineMakesAPI,
  create: createMachineMakeAPI,
  update: updateMachineMakeAPI,
  remove: deleteMachineMakeAPI,
};

masterApiMap['organisation'] = {
  getAll: getOrganisationsAPI,
  create: createOrganisationAPI,
  update: updateOrganisationAPI,
  remove: deleteOrganisationAPI,
};

masterApiMap['location'] = {
  getAll: getLocationsAPI,
  create: createLocationAPI,
  update: updateLocationAPI,
  remove: deleteLocationAPI,
};

masterApiMap['specialization'] = {
  getAll: getSpecializationsAPI,
  create: createSpecializationAPI,
  update: updateSpecializationAPI,
  remove: deleteSpecializationAPI,
};

masterApiMap['details'] = {
  getAll: getDetailsAPI,
  create: createDetailAPI,
  update: updateDetailAPI,
  remove: deleteDetailAPI,
};

masterApiMap['reason'] = {
  getAll: getReasonsAPI,
  create: createReasonAPI,
  update: updateReasonAPI,
  remove: deleteReasonAPI,
};

masterApiMap['tasks'] = {
  getAll: getTasksAPI,
  create: createTaskAPI,
  update: updateTaskAPI,
  remove: deleteTaskAPI,
};

masterApiMap['users'] = {
  getAll: getUsersAPI,
  create: createUserAPI,
  update: updateUserAPI,
  // No delete for users per existing config
  logout: (userId: number) => logoutUserAPI(userId),
};
