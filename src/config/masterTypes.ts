import { MasterConfig } from '../types/masterCreation'
import { API_ENDPOINTS } from '../api/endpoints'

export type MasterType =
  | 'mc-type'
  | 'mc-make'
  | 'organisation'
  | 'location'
  | 'details'
  | 'users'
  | 'specialization'
  | 'reason'
  | 'tasks'

export const masterConfigs: Record<MasterType, MasterConfig> = {

  'mc-type': {
    title: 'M/C Type',
    apiConfig: API_ENDPOINTS.MASTER.MACHINE_TYPE,
    // { frontendKey: 'backendKey' }
    fieldMap: { mcType: 'type_name' },
    columns: [{ key: 'mcType', label: 'M/C Type', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', mcType: '' }),
  },

  'mc-make': {
    title: 'M/C Make',
    apiConfig: API_ENDPOINTS.MASTER.MACHINE_MAKE,
    fieldMap: { mcMake: 'make_name' },
    columns: [{ key: 'mcMake', label: 'M/C Make', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', mcMake: '' }),
  },

  organisation: {
    title: 'Organisation',
    apiConfig: API_ENDPOINTS.MASTER.ORGANISATION,
    fieldMap: { organisation: 'org_name' },
    columns: [{ key: 'organisation', label: 'Organisation', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', organisation: '' }),
  },

  location: {
    title: 'Location',
    apiConfig: API_ENDPOINTS.MASTER.LOCATION,
    fieldMap: { location: 'location_name' },
    columns: [{ key: 'location', label: 'Location', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', location: '' }),
  },

  specialization: {
    title: 'Specialization',
    apiConfig: API_ENDPOINTS.MASTER.SPECIALIZATION,
    fieldMap: { specialization: 'specialization' },
    columns: [{ key: 'specialization', label: 'Specialization', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', specialization: '' }),
  },

  details: {
    title: 'Details',
    apiConfig: API_ENDPOINTS.MASTER.DETAILS,
    fieldMap: { details: 'details' },
    columns: [{ key: 'details', label: 'Details', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', details: '' }),
  },

  reason: {
    title: 'Reason',
    apiConfig: API_ENDPOINTS.MASTER.REASON,
    fieldMap: { reason: 'reason' },
    columns: [{ key: 'reason', label: 'Reason', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', reason: '' }),
  },

  // Tasks 
  tasks: {
    title: 'Tasks',
    apiConfig: API_ENDPOINTS.MASTER.TASKS,

    // frontend → backend
    fieldMap: {
      maintenanceType: 'maintenance_type',
      taskName: 'task_name',
      estimatedSeconds: 'estimated_seconds',
      status: 'status',
    },

    columns: [
      { key: 'maintenanceType', label: 'Maintenance Type', editable: true },
      { key: 'taskName', label: 'Task Name', editable: true },
      { key: 'estimatedSeconds', label: 'Estimated Seconds', editable: true },
      { key: 'status', label: 'Status', editable: true },
    ],

    initialData: [],

    actions: [
      { type: 'edit' },
      { type: 'delete' }
    ],

    getNewRow: () => ({
      id: 'new-' + Date.now(),
      slNo: '',
      maintenanceType: '',
      taskName: '',
      estimatedSeconds: '',
      status: '',
    }),
  },

  // user --- details 

  users: {
    title: 'Users',
    apiConfig: {
      GET_ALL: API_ENDPOINTS.MASTER.USER.GET_ALL,
      CREATE: API_ENDPOINTS.MASTER.USER.CREATE,
      UPDATE: API_ENDPOINTS.MASTER.USER.UPDATE,
      // DELETE: API_ENDPOINTS.MASTER.USER.DELETE,
      LOGOUT: API_ENDPOINTS.MASTER.USER.LOGOUT,
    },
    // GET: frontend ← backend (password_hash is what backend returns)
    fieldMap: {
      user: 'name',
      username: 'username',
      password: 'password_hash',
      contact: 'contact',
      designation: 'designation',
      location: 'location_name',
      userType: 'user_type',
    },
    // POST: frontend → backend (password plain text)
    createMap: {
      user: 'name',
      username: 'username',
      password: 'password',
      contact: 'contact',
      designation: 'designation',
      location: 'location_name',
      userType: 'user_type',
    },
    // PUT: frontend → backend (no password/username)
    updateMap: {
      user: 'name',
      contact: 'contact',
      designation: 'designation',
      location: 'location_name',
      userType: 'user_type',
    },
    columns: [
      { key: 'user', label: 'Name', editable: true },
      { key: 'username', label: 'Username', editable: true },
      { key: 'password', label: 'Password', editable: true },
      { key: 'contact', label: 'Contact', editable: true },
      { key: 'designation', label: 'Designation', editable: true },
      { key: 'location', label: 'Location', editable: true },
      { key: 'userType', label: 'User Type', editable: true },
    ],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'logout' }],
    getNewRow: () => ({
      id: 'new-' + Date.now(),
      slNo: '',
      user: '', username: '', password: '', contact: '', designation: '', location: '', userType: '',
    }),
  },

}
