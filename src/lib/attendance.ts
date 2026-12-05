// Attendance calculation utilities based on academic contact hours

export interface AttendanceRecord {
  totalHours: number;
  attendedHours: number;
  absenceHours: number;
  requiredAttendancePercent: number; // default 75
}

export interface AttendanceSummary {
  totalCountedHours: number;
  recordedAttendedHours: number;
  recordedAbsenceHours: number;
  remainingHours: number;
  maximumAllowedAbsence: number;
  remainingAbsenceAllowance: number;
  currentConfirmedAttendance: number;
  bestPossibleFinalAttendance: number;
  isAtRisk: boolean;
  exclusionRisk: string;
}

export function calculateAttendance(record: AttendanceRecord): AttendanceSummary {
  const { totalHours, attendedHours, absenceHours, requiredAttendancePercent = 75 } = record;
  
  const maxAbsencePercent = 100 - requiredAttendancePercent;
  const maximumAllowedAbsence = totalHours * (maxAbsencePercent / 100);
  const remainingAbsenceAllowance = Math.max(0, maximumAllowedAbsence - absenceHours);
  const remainingHours = Math.max(0, totalHours - attendedHours - absenceHours);
  
  const currentConfirmedAttendance = totalHours > 0 
    ? (attendedHours / totalHours) * 100 
    : 0;
  
  const bestPossibleFinalAttendance = totalHours > 0
    ? ((totalHours - absenceHours) / totalHours) * 100
    : 0;
  
  const isAtRisk = bestPossibleFinalAttendance < requiredAttendancePercent;
  
  let exclusionRisk = "Safe";
  if (bestPossibleFinalAttendance < requiredAttendancePercent) {
    exclusionRisk = "At risk of exclusion";
  } else if (currentConfirmedAttendance < requiredAttendancePercent && remainingHours > 0) {
    exclusionRisk = "Monitor closely";
  }
  
  return {
    totalCountedHours: totalHours,
    recordedAttendedHours: attendedHours,
    recordedAbsenceHours: absenceHours,
    remainingHours,
    maximumAllowedAbsence: Number(maximumAllowedAbsence.toFixed(1)),
    remainingAbsenceAllowance: Number(remainingAbsenceAllowance.toFixed(1)),
    currentConfirmedAttendance: Number(currentConfirmedAttendance.toFixed(1)),
    bestPossibleFinalAttendance: Number(bestPossibleFinalAttendance.toFixed(1)),
    isAtRisk,
    exclusionRisk,
  };
}

export function exampleAttendance(): AttendanceSummary {
  return calculateAttendance({
    totalHours: 120,
    attendedHours: 108,
    absenceHours: 12,
    requiredAttendancePercent: 75,
  });
}
