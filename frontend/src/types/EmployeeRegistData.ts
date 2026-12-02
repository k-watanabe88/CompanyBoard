/**
 * 新規登録時社員情報のデータ型
 */
type EmployeeRegistData = {
    EmployeeId: string;
    Name: string;
    Department: string;
    Role: string;
    Password: string;
};

export type {EmployeeRegistData}