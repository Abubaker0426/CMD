// Centralized endpoint configuration
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/authentication/auths/login',
    // LOGOUT: '/authentication/auths/refresh',
    REFRESH: '/authentication/auths/refresh',
  },

  // CMD
  CMD: {
    WAREHOUSE: '/machinesdata/data/machineinouthistory',
    VIEW_DATA: '/machinesdata/data/get/historymachines',
  },

  // Machine data API's
  MACHINE_DATA: {
    GET_ALL: '/machinesdata/addmachine/getaddmachine',
    CREATE: '/machinesdata/addmachine/cerate/machine',
    UPDATE: (id: string) => `/machinesdata/addmachine/addmachine/${id}`,
    DELETE: (id: string) => `/machinesdata/addmachine/del/addmachine/${id}`,
    GET_BY_ID: `/machinesdata/addmachine/multipl/emachine`,// post API to get multiple ID's data
  },

  // Master Creation
  MASTER: {
    MACHINE_TYPE: {
      GET_ALL: '/machinesdata/data/machinetypeall',
      CREATE: '/machinesdata/data/machinetype',
      UPDATE: (id: string) => `/machinesdata/data/update/${id}`,
      DELETE: (id: string) => `/machinesdata/data/delete/${id}`,
    },
    MACHINE_MAKE: {
      GET_ALL: '/machinesdata/data/makeall',
      CREATE: '/machinesdata/data/make/cerate',  // Note: typo in "cerate" but using as given
      UPDATE: (id: string) => `/machinesdata/data/make/update/${id}`,
      DELETE: (id: string) => `/machinesdata/data/make/delete/${id}`,
    },
    ORGANISATION: {
      GET_ALL: '/machinesdata/data/organizationall',
      CREATE: '/machinesdata/data/organization',
      UPDATE: (id: string) => `/machinesdata/data/organization/${id}`,
      DELETE: (id: string) => `/machinesdata/data/del/organization/${id}`,
    },
    SPECIALIZATION: {
      GET_ALL: '/machinesdata/data/specializationall',
      CREATE: '/machinesdata/data/specialization',
      UPDATE: (id: string) => `/machinesdata/data/specialization/${id}`,
      DELETE: (id: string) => `/machinesdata/data/del/specialization/${id}`,
    },
    LOCATION: {
      GET_ALL: '/machinesdata/data/locationall',
      CREATE: '/machinesdata/data/location',
      UPDATE: (id: string) => `/machinesdata/data/location/${id}`,
      DELETE: (id: string) => `/machinesdata/data/del/location/${id}`,
    },
    REASON: {
      GET_ALL: '/machinesdata/data/reasons',
      CREATE: '/machinesdata/data/add/reason',
      UPDATE: (id: string) => `/machinesdata/data/upd/reason/${id}`,
      DELETE: (id: string) => `/machinesdata/data/del/reason/${id}`,
    },
    DETAILS: {
      GET_ALL: '/machinesdata/data/details',
      CREATE: '/machinesdata/data/add/detail',
      UPDATE: (id: string) => `/machinesdata/data/upd/detail/${id}`,
      DELETE: (id: string) => `/machinesdata/data/del/detail/${id}`,
    },
    TASKS: {
      GET_ALL: '/machinesdata/data/gettasks',
      CREATE: '/machinesdata/data/addtasks',
      UPDATE: (id: string) => `/machinesdata/data/updatetasks/${id}`,
      DELETE: (id: string) => `/machinesdata/data/deletetasks/${id}`,
    },
    USER: {
      GET_ALL: '/authentication/auths/users',
      CREATE: '/authentication/auths/create',
      UPDATE: (id: string) => `/authentication/auths/users/${id}`,
      // DELETE: (id: string) => `/authentication/auths/users/${id}`,
      LOGOUT: '/authentication/auths/admin/logout-user',
    }
  },

  // Breakdown
  BREAKDOWN: {
    RAISED: '/breakdowndetials/breakdown/tickets',
    COMPLETED: '/breakdowndetials/breakdown/attended-completed-tickets',
    PENDING: '/breakdowndetials/breakdown/pending-tickets',
    NOT_ATTENDED: `/breakdowndetials/breakdown/not-attended-tickets`,
    TECHNICIANS: `/breakdowndetials/breakdown/user-device-tokens`,
    ASSIGN_TICKET: `/breakdowndetials/breakdown/assign-ticket`, 
    APPROVE_REPLACEMENT: '',
  },

  // TPM
  TPM: {
    DAILY: '/tpm/tpmhistory/tpm/daily',
    WEEKLY: '/tpm/tpmhistory/tpm/weekly',
    MONTHLY: '/tpm/tpmhistory/tpm/monthly',
  },
} as const;