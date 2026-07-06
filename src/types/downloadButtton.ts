// the normK one
export interface  Column {
  header: string
  key: string
}

export interface DownloadPDFProps<T>  {
  title: string
  fileName: string
  columns: Column[]
  data: T[]
}



// the TPM 
export interface TrackLog {
  taskName: string;
  actualDateTime: string;
  actualTime: number;
  efficiency: number;
  status: string;
    tasks_completed?: number; 
}

export interface DownloadTPMReportProps {
  machineId: string;
  machineName: string;
  location: string;
  batch: string | undefined;
  lastScanTime: string;
  status: string;
  remark: any;
  totalMaintenanceTime: number;
  estimatedDuration: number;
  trackLogs: TrackLog[];
   performed_by?: number;  
}