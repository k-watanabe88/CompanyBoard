import type { EmployeeData } from "../types/EmployeeData";
import type { EmployeeRegistData } from "../types/EmployeeRegistData";

const getEmployeeDataList = async (): Promise<EmployeeData[]> => {
    const response = await fetch(
        `http://localhost:7133/api/management/employees`,
        {
            method: "GET",
        }
    );

    if (!response.ok) {
        throw new Error("情報の取得に失敗しました");
    }

    const data: EmployeeData[] = await response.json();

    return data;
};

const registEmployee=async (employeeData: EmployeeRegistData): Promise<void> => {
    const response = await fetch(
        `http://localhost:7133/api/management/regist`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(employeeData),
        }
    );

    if (!response.ok) {
        throw new Error("社員の登録に失敗しました");
    }
};

const updateEmployee=async (employeeData: EmployeeData): Promise<void> => {
    const response = await fetch(
        `http://localhost:7133/api/management/update`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(employeeData),
        }
    );

    if (!response.ok) {
        throw new Error("社員情報の更新に失敗しました");
    }
};

const deactivateEmployee=async (id: number): Promise<void> => {
    const response = await fetch(
        `http://localhost:7133/api/management/${id}/deactivate`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            }
        }
    );

    if (!response.ok) {
        throw new Error("社員情報の削除に失敗しました");
    }
};

export{getEmployeeDataList, registEmployee, updateEmployee, deactivateEmployee}