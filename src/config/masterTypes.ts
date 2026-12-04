import { type MasterConfig } from '../pages/cmd/types/masterCreation'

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
    // { frontendKey: 'backendKey' }
    fieldMap: { mcType: 'type_name' },
    columns: [{ key: 'mcType', label: 'M/C Type', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', mcType: '' }),
  },

  'mc-make': {
    title: 'M/C Make',
    fieldMap: { mcMake: 'make_name' },
    columns: [{ key: 'mcMake', label: 'M/C Make', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', mcMake: '' }),
  },

  organisation: {
    title: 'Organisation',
    fieldMap: { organisation: 'org_name' },
    columns: [{ key: 'organisation', label: 'Organisation', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', organisation: '' }),
  },

  location: {
    title: 'Location',
    fieldMap: { location: 'location_name' },
    columns: [{ key: 'location', label: 'Location', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', location: '' }),
  },

  specialization: {
    title: 'Specialization',
    fieldMap: { specialization: 'specialization' },
    columns: [{ key: 'specialization', label: 'Specialization', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', specialization: '' }),
  },

  details: {
    title: 'Details',
    fieldMap: { details: 'details' },
    columns: [{ key: 'details', label: 'Details', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', details: '' }),
  },

  reason: {
    title: 'Reason',
    fieldMap: { reason: 'reason' },
    columns: [{ key: 'reason', label: 'Reason', editable: true }],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'delete' }],
    getNewRow: () => ({ id: 'new-' + Date.now(), slNo: '', reason: '' }),
  },

  // Tasks
  tasks: {
    title: 'Tasks',
    // frontend → backend
    fieldMap: {
      maintenanceType: 'maintenance_type',
      taskName: 'task_name',
      estimatedSeconds: 'estimated_seconds',
      status: 'status',
    },

    columns: [
      {
        key: 'maintenanceType',
        label: 'Maintenance Type',
        editable: true,
        type: 'select',
        options: [
          { label: 'DAILY', value: 'DAILY' },
          { label: 'WEEKLY', value: 'WEEKLY' },
          { label: 'MONTHLY', value: 'MONTHLY' },
        ],
      },
      { key: 'taskName', label: 'Task Name', editable: true },
      { key: 'estimatedSeconds', label: 'Estimated Seconds', editable: true },
      {
        key: 'status',
        label: 'Status',
        editable: true,
        type: 'select',
        options: [
          { label: 'ACTIVE', value: 'ACTIVE' },
          { label: 'INACTIVE', value: 'INACTIVE' },
        ],
      },
    ],

    initialData: [],

    actions: [{ type: 'edit' }, { type: 'delete' }],

    transforms: {
      maintenanceType: (v: string) => v.toUpperCase(),
      status: (v: string) => v.toUpperCase(),
    },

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
      {
        key: 'designation',
        label: 'Designation',
        editable: true,
        type: 'select',
        options: [
          { label: 'Factory Technician', value: 'Factory Technician' },
          { label: 'Outside Technician', value: 'Outside Technician' },
          { label: 'Factory Technician Head', value: 'Factory Technician Head' },
          { label: 'Maintenance Person', value: 'Maintenance Person' },
          { label: 'CMD Head', value: 'CMD Head' },
        ],
      },
      { key: 'location', label: 'Location', editable: true, type: 'select' },
      {
        key: 'userType',
        label: 'User Type',
        editable: true,
        type: 'select',
        // dymmy data
        options: [
          { label: 'ADMIN', value: 'ADMIN' },
          { label: 'MANAGER', value: 'MANAGER' },
          { label: 'USER', value: 'USER' },
        ],
      },
    ],
    initialData: [],
    actions: [{ type: 'edit' }, { type: 'logout' }],
    getNewRow: () => ({
      id: 'new-' + Date.now(),
      slNo: '',
      user: '',
      username: '',
      password: '',
      contact: '',
      designation: '',
      location: '',
      userType: '',
    }),
  },
}
