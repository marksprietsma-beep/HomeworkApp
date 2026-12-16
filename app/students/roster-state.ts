export type StudentRosterActionState = { error: string | null; success: string | null };

export const initialStudentRosterActionState: StudentRosterActionState = {
  error: null,
  success: null,
};

export type PasswordResetActionState = {
  error: string | null;
  temporaryPassword: string | null;
  studentName: string | null;
};

export const initialPasswordResetActionState: PasswordResetActionState = {
  error: null,
  temporaryPassword: null,
  studentName: null,
};
